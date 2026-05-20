#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <DHT.h>
#include "secrets.h"


// ===== WiFi Credentials =====
const char* ssid = WIFI_SSID;
const char* password = WIFI_PASSWORD;

// ===== External APIs & Hardware =====
const char* weatherApiKey = WEATHER_API_KEY;
const char* location = WEATHER_LOCATION;
String weatherURL = "http://api.weatherapi.com/v1/current.json?key=" + String(weatherApiKey) + "&q=" + String(location);

// ===== ML Model URL (Prediction Endpoint) =====
const char* modelURL = "https://smart-irrigation-sytem.onrender.com/predict";

// ===== Hardware Configuration =====
#define SOIL_MOISTURE_PIN 34
#define DHTPIN 21
#define DHTTYPE DHT11
#define RELAY_PIN 5

DHT dht(DHTPIN, DHTTYPE);

// =======================================================
// ===== 2. MIN MAX SCALING CONSTANTS (CLEANED AND FIXED) =====
// =======================================================
// Feature Order: [Soil, S-Temp, S-Hum, W-Temp, W-Speed, W-Hum, W-Gust, Pressure, Rainfall]
const float MIN_VALUES[9] = {
    1.00, 
    0.00, 
    20.00, 
    11.22, 
    0.00, 
    0.59, 
    0.00, 
    100.50,
    0.00
};

const float MAX_VALUES[9] = {
    90.00, 
    45.00, 
    70.00, 
    45.56, 
    31.36, 
    96.00, 
    133.33, 
    101.86, 
    298.56
};

// =======================================================

// ===== Global Variables =====
float weatherTemp = 0.0;
float weatherHumidity = 0.0;
float windSpeed = 0.0;
float windGust = 0.0;
float pressure = 0.0;
float rainfall = 0.0;
int soilPercent = 0;
float sensorTemp = 0.0;
float sensorHumidity = 0.0;
bool aiDecision = false;
String currentPlantType = "LOW"; 
bool manualWateringActive = false; 
long aiPulseDurationMs = 2000; 

// Function to perform MinMax scaling to the required range [0, 1]
float minMaxScaleFeature(float value, float min_val, float max_val) {
    if (max_val == min_val) return 0.0;
    
    // Formula: (X - X_min) / (X_max - X_min)
    float scaled_value = (value - min_val) / (max_val - min_val);

    // Clip the value to ensure it stays within [0, 1] range
    if (scaled_value < 0.0) return 0.0;
    if (scaled_value > 1.0) return 1.0;
    
    return scaled_value;
}


void setup() {
    Serial.begin(115200);
    pinMode(RELAY_PIN, OUTPUT);
    digitalWrite(RELAY_PIN, HIGH); // Start with pump OFF
    dht.begin();

    // Connect to WiFi
    WiFi.begin(ssid, password);
    Serial.print("Connecting to WiFi");
    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
    }
    Serial.println("\n[SUCCESS] WiFi Connected!");
}

// Function to fetch external weather data from API
void fetchWeatherData() {
    if (WiFi.status() == WL_CONNECTED) {
        HTTPClient http;
        http.begin(weatherURL);
        int httpCode = http.GET();

        if (httpCode > 0) {
            String payload = http.getString();
            
            // Print raw weather API payload
            Serial.println("[API RAW] Weather Response:");
            Serial.println(payload);
            
            DynamicJsonDocument doc(2048);
            DeserializationError error = deserializeJson(doc, payload);

            if (!error) {
                weatherTemp = doc["current"]["temp_c"].as<float>();
                weatherHumidity = doc["current"]["humidity"].as<float>();
                windSpeed = doc["current"]["wind_kph"].as<float>();
                windGust = doc["current"]["gust_kph"].as<float>();
                pressure = doc["current"]["pressure_mb"].as<float>() / 10.0; 
                rainfall = doc["current"]["precip_mm"] | 0.0; 
            } else {
                Serial.print("[ERROR] Weather JSON Parse Error: ");
                Serial.println(error.c_str());
            }
        } else {
            Serial.printf("[ERROR] Weather API Failed, Code: %d\n", httpCode);
        }
        http.end();
    }
}

// Function to fetch plant type configuration from RTDB via HTTP GET
void getPlantSetting() {
    if (WiFi.status() != WL_CONNECTED) return;
    
    HTTPClient http;
    String getUrl = String(RTDB_URL) + String(PLANT_TYPE_PATH) + ".json?auth=" + String(RTDB_API_KEY);
    http.begin(getUrl);
    int httpCode = http.GET();
    
    if (httpCode == 200) {
        String payload = http.getString();
        if (payload.length() > 2 && payload.startsWith("\"") && payload.endsWith("\"")) {
            currentPlantType = payload.substring(1, payload.length() - 1);
        } else {
            currentPlantType = payload;
        }
        
        if (currentPlantType != "HIGH" && currentPlantType != "LOW") {
            currentPlantType = "LOW"; 
        }
    } else {
        Serial.printf("[ERROR] Plant Settings RTDB read failed, Code: %d\n", httpCode);
        currentPlantType = "LOW"; 
    }
    http.end();
}

// Function to check and reset the 'water_now' manual override flag
void checkManualOverride() {
    if (WiFi.status() != WL_CONNECTED) return;
    
    HTTPClient http;
    String getUrl = String(RTDB_URL) + String(WATER_NOW_PATH) + ".json?auth=" + String(RTDB_API_KEY);
    
    // 1. GET current status of water_now
    http.begin(getUrl);
    int httpCode = http.GET();
    
    if (httpCode == 200) {
        String payload = http.getString();
        if (payload.equalsIgnoreCase("true")) {
            manualWateringActive = true;
        } else {
            manualWateringActive = false;
        }
        
        // 2. If active, reset the flag to 'false' via PUT request
        if (manualWateringActive) {
            http.end();
            
            HTTPClient httpPut;
            httpPut.begin(getUrl);
            httpPut.addHeader("Content-Type", "application/json");
            int putCode = httpPut.PUT("false"); // Resetting flag
            
            if (putCode != 200) {
                Serial.printf("[ERROR] RTDB Flag reset failed, Code: %d\n", putCode);
            }
            httpPut.end();
        }
    } else {
        Serial.printf("[ERROR] Manual Control RTDB read failed, Code: %d\n", httpCode);
    }
    http.end();
}

// Function to log final status to RTDB
void postFinalStatus(bool pumpState) {
    if (WiFi.status() != WL_CONNECTED) return;
    
    HTTPClient http;
    // Target the single status node for the mobile dashboard
    String putUrl = String(RTDB_URL) + String(STATUS_PATH) + ".json?auth=" + String(RTDB_API_KEY);

    // Build the JSON payload for RTDB PUT request
    String statusPayload = "{";
    // START: ADD ALL 9 FEATURES TO STATUS NODE (3 sensor + 6 weather)
    statusPayload += "\"soil_moisture\":" + String(soilPercent) + ",";
    statusPayload += "\"sensor_temp\":" + String(sensorTemp) + ",";
    statusPayload += "\"sensor_humidity\":" + String(sensorHumidity) + ",";
    statusPayload += "\"weather_temp\":" + String(weatherTemp) + ",";
    statusPayload += "\"weather_humidity\":" + String(weatherHumidity) + ",";
    statusPayload += "\"wind_speed\":" + String(windSpeed) + ",";
    statusPayload += "\"wind_gust\":" + String(windGust) + ",";
    statusPayload += "\"pressure\":" + String(pressure) + ",";
    statusPayload += "\"rainfall\":" + String(rainfall) + ",";
    // END: ADD ALL 9 FEATURES
    
    statusPayload += "\"ai_prediction\":\"" + String(aiDecision ? "WATER_ON" : "WATER_OFF") + "\",";
    statusPayload += "\"pump_status\":" + String(pumpState ? "true" : "false") + ",";
    statusPayload += "\"pulse_duration_ms\":" + String(aiPulseDurationMs) + ",";
    statusPayload += "\"timestamp\":" + String(millis()); 
    statusPayload += "}";

    http.begin(putUrl);
    http.addHeader("Content-Type", "application/json");

    int code = http.PUT(statusPayload); 
    if (code != 200) {
        Serial.printf("[ERROR] Status RTDB PUT failed, Code: %d\n", code);
    }
    http.end();
}


void loop() {
    // --- 0. PRIORITY READS (Setup state for this cycle) ---
    getPlantSetting(); 
    checkManualOverride(); 
    fetchWeatherData(); 

    // Read sensor data
    int soilRaw = analogRead(SOIL_MOISTURE_PIN);
    // 1. Map the value (4095 dry -> 0, 0 wet -> 100)
    soilPercent = map(soilRaw, 4095, 0, 0, 100); 
    // 2. Clamp values to 0-100 range
    soilPercent = constrain(soilPercent, 0, 100); 
    
    // Read DHT sensor data
    sensorTemp = dht.readTemperature();
    sensorHumidity = dht.readHumidity();

    // Calculate pulse duration based on user setting
    if (currentPlantType == "HIGH") {
        aiPulseDurationMs = 5000; // 5 seconds for High Water Need (AI-triggered)
    } else {
        aiPulseDurationMs = 2000; // 2 seconds for Low Water Need (AI-triggered)
    }

    // --- ACTUATION TRACKER ---
    bool pumpRunThisCycle = false; 

    // ----------------------------------------------------
    // --- PRIORITY 1: MANUAL OVERRIDE (FIXED 2s PULSE) ---
    // ----------------------------------------------------
    if (manualWateringActive) {
        Serial.println("[ACTION] MANUAL WATERING STARTED (Priority Command)");
        
        digitalWrite(RELAY_PIN, LOW); 
        delay(2000); 
        digitalWrite(RELAY_PIN, HIGH); 
        Serial.println("[ACTION] MANUAL PULSE complete.");
        pumpRunThisCycle = true;
        
    } else {
        // --- PRIORITY 2: AI PREDICTION & DECISION LOGIC ---
        
        if (WiFi.status() == WL_CONNECTED) {
            HTTPClient http;
            http.begin(modelURL);
            http.addHeader("Content-Type", "application/json");

            // --- COLLECT AND SCALE FEATURES ---
            float rawFeatures[9];
            rawFeatures[0] = (float)soilPercent;
            rawFeatures[1] = sensorTemp;
            rawFeatures[2] = sensorHumidity;
            rawFeatures[3] = weatherTemp;
            rawFeatures[4] = windSpeed;
            rawFeatures[5] = weatherHumidity;
            rawFeatures[6] = windGust;
            rawFeatures[7] = pressure;
            rawFeatures[8] = rainfall;

            String jsonPayload = "{ \"features\": [";
            for (int i = 0; i < 9; i++) {
                // Scale the feature to the expected [0, 1] range for the ML model
                float scaled_value = minMaxScaleFeature(rawFeatures[i], MIN_VALUES[i], MAX_VALUES[i]);
                jsonPayload += String(scaled_value, 4); 
                if (i < 8) jsonPayload += ", ";
            }
            jsonPayload += "] }";

            // Print JSON Payload sent to model
            Serial.println("[ML PAYLOAD] Sent to Render:");
            Serial.println(jsonPayload);
            
            int code = http.POST(jsonPayload);

            if (code > 0) {
                String response = http.getString();
                
                // Print raw model response
                Serial.println("[ML RESPONSE] Received from Render:");
                Serial.println(response);
                
                // --- SIMPLIFIED BINARY CHECK (Relies on Render returning "prediction":1) ---
                if (response.indexOf("\"prediction\":1") != -1) {
                    aiDecision = true;
                } else {
                    aiDecision = false;
                }
                
                // 2. ACTUATION LOGIC: AI (Only acts if AI says YES)
                if (aiDecision) { 
                    Serial.printf("[ACTION] AI: Water needed --> PUMP ON (Duration: %lu ms)\n", aiPulseDurationMs);
                    
                    digitalWrite(RELAY_PIN, LOW); 
                    delay(aiPulseDurationMs); 
                    digitalWrite(RELAY_PIN, HIGH); 
                    
                    Serial.println("[ACTION] AI PULSE complete.");
                    pumpRunThisCycle = true;
                } else {
                    Serial.println("[ACTION] AI: No watering needed --> Pump OFF.");
                    digitalWrite(RELAY_PIN, HIGH); 
                }
                
            } else {
                Serial.printf("[ERROR] Model POST failed, Code: %d\n", code);
                digitalWrite(RELAY_PIN, HIGH); 
            }
            http.end();
        }
    }

    // --- FINAL CONSOLIDATED SERIAL OUTPUT ---
    Serial.println("\n=======================================================");
    Serial.println("IRRIGO CYCLE DATA & DECISION");
    Serial.println("=======================================================");
    
    Serial.printf("[User Config] Plant Type: %s water need (AI Pulse: %lu ms)\n", currentPlantType.c_str(), aiPulseDurationMs);
    Serial.printf("[Manual Check] Override Active: %s\n", manualWateringActive ? "TRUE (Pulsing 2s)" : "FALSE");
    
    Serial.println("-------------------------");
    Serial.print("  Soil Moisture: "); Serial.print(soilPercent); Serial.println("%");
    Serial.print("  Sensor Temp: "); Serial.print(sensorTemp); Serial.println(" C");
    Serial.print("  Sensor Humidity: "); Serial.print(weatherHumidity); Serial.println(" %");
    Serial.print("  External Temp: "); Serial.print(weatherTemp); Serial.println(" C");
    Serial.print("  External Humidity: "); Serial.print(weatherHumidity); Serial.println(" %"); 
    Serial.print("  Wind Speed: "); Serial.print(windSpeed); Serial.println(" kph"); 
    Serial.print("  Wind Gust: "); Serial.print(windGust); Serial.println(" kph"); 
    Serial.print("  Pressure: "); Serial.print(pressure); Serial.println(" hPa"); 
    Serial.print("  Rainfall: "); Serial.print(rainfall); Serial.println(" mm"); 
    Serial.println("-------------------------");
    
    // --- FINAL STEP: LOG THE LATEST STATE FOR DASHBOARD ---
    // Logs the final result of the cycle (pump ran or not, and duration).
    postFinalStatus(pumpRunThisCycle);

    Serial.println("=======================================================");
    Serial.println("Waiting 60 seconds for next prediction cycle...\n");
    delay(60000); 
}
