import * as React from "react";
import { useState, useEffect } from "react";
import { View, Text, StyleSheet, Pressable, FlatList, Alert, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { Svg, Path, Circle, Rect } from "react-native-svg";
import SunIcon from "../assets/images/sun.svg";
import TempIcon from "../assets/images/temp.svg";
import MoistureIcon from "../assets/images/moisture.svg";
import HumidityIcon from "../assets/images/humidity.svg";
import ManualWateringArt from "../assets/images/manual-watering.svg";
import WaterPredictionArt from "../assets/images/water-prediction.svg";
import { rtdb, auth } from "../firebase";
import { onValue, ref, query, orderByChild, limitToLast, set } from "firebase/database"

import PlantIcon from "../assets/images/plant.svg";

export default function HomeScreen({ navigation }: any) {
  const route = useRoute();
  const order = ["Home","Weather","Chatbot","Plants"];
  function navTo(name: string) {
    const fromIdx = order.indexOf(route.name as any);
    const toIdx = order.indexOf(name);
    if (toIdx === -1 || fromIdx === -1) { navigation.navigate(name); return; }
    if (toIdx > fromIdx) navigation.push(name); else if (toIdx < fromIdx) navigation.replace(name);
  }
  const [profile, setProfile] = useState<{ name?: string; avatar?: string; email?: string } | null>(null);
  useEffect(() => {
    (async () => {
      try {
        const v = await AsyncStorage.getItem("userProfile");
        if (v) setProfile(JSON.parse(v));
      } catch {}
    })();
  }, []);
  const [pumpOn, setPumpOn] = useState(false);
  function onWaterNow() {
    setPumpOn(true);
    try { set(ref(rtdb, "config/esp32-device-123/water_now"), true); } catch {}
    setTimeout(() => setPumpOn(false), 2500);
  }
  const [temp, setTemp] = useState<number | null>(null);
  const [moisture, setMoisture] = useState<number | null>(null);
  const [humidity, setHumidity] = useState<number | null>(null);
  const [activePath, setActivePath] = useState<string | null>(null);
  const [raw, setRaw] = useState<any>(null);
  const [city, setCity] = useState<string | null>(null);
  const [wTemp, setWTemp] = useState<number | null>(null);
  const [condition, setCondition] = useState<string | null>(null);
  const [wHumidity, setWHumidity] = useState<number | null>(null);
  const [plantType, setPlantType] = useState<string | null>(null);
  const [showPlantModal, setShowPlantModal] = useState(false);
  const [draftPlantType, setDraftPlantType] = useState<string | null>(null);
  useEffect(() => {
    const q = query(ref(rtdb, "logs"), orderByChild("timestamp"), limitToLast(1));
    const unsub = onValue(q, snap => {
      const obj: any = snap.val() || {};
      const latest: any = Object.values(obj)[0] || null;
      if (!latest) return;
      setActivePath("logs/latest");
      setRaw(latest);
      const toNum = (x: any) => (typeof x === "number" ? x : (x != null ? Number(x) : null));
      const t = latest.sensor_temp ?? latest.temp ?? latest.temperature ?? latest.sensors?.temperature ?? null;
      const m = latest.soil_moisture ?? latest.moisture ?? latest.sensors?.moisture ?? null;
      const h = latest.sensor_humidity ?? latest.humidity ?? latest.sensors?.humidity ?? null;
      const wt = latest.weather_temp ?? latest.main?.temp ?? null;
      const wh = latest.weather_humidity ?? latest.main?.humidity ?? null;
      setTemp(toNum(t));
      setMoisture(toNum(m));
      setHumidity(toNum(h));
      setWTemp(toNum(wt));
      setWHumidity(toNum(wh));
      setCondition(typeof latest.ai_prediction_label === "string" ? latest.ai_prediction_label : null);
    });
    return () => unsub();
  }, []);
  useEffect(() => {
    const uid = auth.currentUser?.uid || "guest";
    const candidates = [
      "weather/current",
      "weather",
      "logs/weather/latest",
      `users/${uid}/weather`
    ];
    const unsubs: Array<() => void> = [];
    const handler = (snap: any) => {
      const v = snap.val();
      if (!v) return;
      const loc = v.city ?? v.location?.name ?? v.name ?? null;
      const tempVal = v.temp ?? v.temperature ?? v.main?.temp ?? null;
      const cond = v.condition ?? v.weather?.description ?? v.weather?.main ?? null;
      const toNum = (x: any) => (typeof x === "number" ? x : (x != null ? Number(x) : null));
      setCity(typeof loc === "string" ? loc : (loc != null ? String(loc) : null));
      setWTemp(toNum(tempVal));
      setCondition(typeof cond === "string" ? cond : (cond != null ? String(cond) : null));
    };
    candidates.forEach(p => {
      const r = ref(rtdb, p);
      const u = onValue(r, handler);
      unsubs.push(u);
    });
    return () => { unsubs.forEach(u => u()); };
  }, []);

  // removed root-wide scan; using logs ordered by timestamp
  useEffect(() => {
    const r = ref(rtdb, "config/esp32-device-123/plant_type");
    const u = onValue(r, snap => {
      const v = snap.val();
      if (typeof v === 'string') {
        const s = v.toUpperCase();
        setPlantType(s === 'HIGH' || s === 'LOW' ? s : null);
      }
    });
    return () => u();
  }, []);
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const weekDays = ["S","M","T","W","T","F","S"];
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(firstDay).fill(null).concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (number | null)[][] = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
  const todayDate = today.getDate();
  const todayWk = today.getDay();
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.appbar}>
        <View style={styles.avatar} />
        <Text style={styles.greeting}>{profile?.name ? `Hello ${profile.name.replace(/[0-9]/g, "")}` : "Hello!"}</Text>
        <Pressable style={styles.bell} accessibilityRole="button" accessibilityLabel="Notifications" onPress={() => navigation.push('Notifications')}>
          <Svg width={22} height={22} viewBox="0 0 24 24">
            <Path d="M12 4 a5 5 0 0 0 -5 5 v3 h-1 l-2 3 h18 l-2 -3 h-1 V9 a5 5 0 0 0 -5 -5 Z" stroke="#232B43" strokeWidth={1.6} fill="none" />
            <Path d="M10 18 c0 1.1 1 2 2 2 s2 -.9 2 -2" stroke="#232B43" strokeWidth={1.6} strokeLinecap="round" fill="none" />
          </Svg>
        </Pressable>
      </View>

      <View style={styles.content}>
        {pumpOn && (
          <View style={styles.toastFloat} pointerEvents="none">
            <Text style={styles.toastText}>Pump is ON</Text>
          </View>
        )}
        <LinearGradient colors={["#3D7F2B", "#2E7C26"]} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={styles.weatherCard}>
          <View>
            <Text style={styles.cityText}>Islamabad</Text>
            <Text style={styles.conditionsText}>
              {wTemp !== null ? `${Math.round(wTemp)}°C` : "--°C"},
              <Text style={styles.boldText}>{condition ?? (wHumidity !== null ? `${Math.round(wHumidity)}%` : "--")}</Text>
            </Text>
          </View>
          <View>
            <SunIcon width={40} height={40} />
          </View>
        </LinearGradient>

        <View style={styles.statusPill}><Text style={styles.statusText}>Happy Plant 🌱 = Soil Ok</Text></View>

        <View style={styles.metricsRow}>
          <View style={styles.metric}><Text style={styles.metricTitle}>Temperature</Text><Text style={styles.metricValue}>{temp !== null ? `${Math.round(temp)} C` : "--"}</Text><TempIcon width={24} height={24} /></View>
          <View style={styles.metric}><Text style={styles.metricTitle}>Moisture</Text><Text style={styles.metricValue}>{moisture !== null ? `${Math.round(moisture)}%` : "--"}</Text><MoistureIcon width={24} height={24} /></View>
          <View style={styles.metric}><Text style={styles.metricTitle}>Humidity</Text><Text style={styles.metricValue}>{humidity !== null ? `${Math.round(humidity)}%` : "--"}</Text><HumidityIcon width={24} height={24} /></View>
        </View>

        <View style={{ marginTop: 8 }}>
          <Text style={{ fontSize: 12, color: "#636C76" }}>{activePath ? `Live from ${activePath}` : "Waiting for sensor data"}</Text>
        </View>

        <View style={styles.actionsRow}>
          <Pressable style={styles.actionCard} onPress={() => { setDraftPlantType(plantType); setShowPlantModal(true); }} accessibilityRole="button" accessibilityLabel="Plant Types">
            <Text style={styles.actionTitle}>Plant{"\n"}Types</Text>
            <Text style={styles.plantHint}>{plantType ?? "Select plant type"}</Text>
          </Pressable>
          <Pressable style={styles.actionCard} onPress={() => navigation.push('WaterPrediction')} accessibilityRole="button" accessibilityLabel="Water Prediction">
            <Text style={styles.actionTitle}>Water{"\n"}Prediction</Text>
            <WaterPredictionArt width={64} height={64} />
          </Pressable>
        </View>

        <Modal visible={showPlantModal} transparent animationType="fade">
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>Choose plant type</Text>
              <View style={{ marginTop: 10 }}>
              
                <Pressable style={[styles.modalOption, draftPlantType === 'LOW' && styles.modalOptionSelected]} onPress={() => setDraftPlantType('LOW')}><Text>Low-water</Text></Pressable>
                <Pressable style={[styles.modalOption, draftPlantType === 'HIGH' && styles.modalOptionSelected]} onPress={() => setDraftPlantType('HIGH')}><Text>High-water</Text></Pressable>
              </View>
              <View style={styles.modalActions}>
                <Pressable style={styles.modalDone} onPress={() => { if (draftPlantType) { setPlantType(draftPlantType); try { set(ref(rtdb, 'config/esp32-device-123/plant_type'), draftPlantType); } catch {} } setShowPlantModal(false); }}>
                  <Text style={styles.modalDoneText}>Done</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>

        <View style={styles.calendarCard}>
          <Text style={styles.calHeader}>{monthNames[month].toUpperCase()} {year}</Text>

          <View style={styles.calGrid}>
            {weekDays.map((d, i) => (
              <Text key={`${d}-${i}`} style={[styles.wk, i === todayWk ? styles.wkActive : undefined]}>{d}</Text>
            ))}
          </View>

          <FlatList
            data={cells}
            keyExtractor={(item, index) => `c-${index}`}
            numColumns={7}
            renderItem={({ item }) => (
              <View style={styles.calCell}>
                <Text style={[styles.dy, item === todayDate ? styles.dyActive : undefined]}>{item ?? ""}</Text>
              </View>
            )}
          />
        </View>

        <View style={styles.scheduleCard}>
          <View style={styles.scheduleLeft}>
            <View style={styles.scheduleText}>
              <View style={styles.scheduleRow}><Text style={styles.label}>Last Watered:</Text><Text style={styles.value}>Today 8:30 AM</Text></View>
              <View style={styles.scheduleRow}><Text style={styles.label}>Next Prediction:</Text><Text style={styles.value}>Today 9:30 PM</Text></View>
            </View>
            <Pressable style={styles.waterBar} onPress={plantType ? onWaterNow : () => Alert.alert('Plant Type','Select a plant type first to water your plant')} accessibilityLabel="Water now"><Text style={styles.waterText}>Water now</Text></Pressable>
          </View>
          <PlantIcon width={60} height={100} style={styles.plantIcon} />
        </View>
      </View>

      <View style={styles.bottomNav}>
        <Pressable style={styles.navBtn} accessibilityLabel="Home" onPress={() => navTo('Home')}>
          <Svg width={22} height={22} viewBox="0 0 24 24">
            <Path d="M4 10l8-6 8 6v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z" stroke="#3D7F2B" strokeWidth={2} fill="none" />
          </Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Weather" onPress={() => navTo('Weather')}>
          <Svg width={22} height={22} viewBox="0 0 24 24">
            <Path d="M8 14c0-2.5 2-4.5 4.5-4.5 1.3 0 2.5.6 3.3 1.4 2.3-.3 4.2 1.4 4.2 3.7 0 2-1.7 3.4-3.6 3.4H9.8C8.3 18 7 16.8 7 15.3c0-.8.4-1.4 1-1.7Z" stroke="#232B43" strokeWidth={1.6} />
          </Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Irrigation Assistant" onPress={() => navTo('Chatbot')}>
          <Svg width={22} height={22} viewBox="0 0 24 24">
            <Path d="M4 5h16v10H8l-4 4V5Z" stroke="#232B43" strokeWidth={1.6} />
          </Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Plants" onPress={() => navTo('Plants')}>
          <Svg width={22} height={22} viewBox="0 0 24 24">
            <Rect x={4} y={4} width={7} height={7} rx={1.5} stroke="#232B43" strokeWidth={1.6} />
            <Rect x={13} y={4} width={7} height={7} rx={1.5} stroke="#232B43" strokeWidth={1.6} />
            <Rect x={4} y={13} width={7} height={7} rx={1.5} stroke="#232B43" strokeWidth={1.6} />
            <Rect x={13} y={13} width={7} height={7} rx={1.5} stroke="#232B43" strokeWidth={1.6} />
          </Svg>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F7FA" },
  appbar: { height: 56, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, backgroundColor: "#FFFFFF" },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#E5E7EB" },
  greeting: { fontSize: 18, fontWeight: "700", color: "#232B43" },
  bell: { width: 32, height: 32, alignItems: "center", justifyContent: "center" },
  content: { flex: 1, padding: 16 },
  weatherCard: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", height: 96, borderRadius: 16, paddingHorizontal: 16 },
  cityText: { fontSize: 20, fontWeight: "700", color: "#FFFFFF" },
  conditionsText: { fontSize: 14, color: "#FFFFFF" },
  boldText: { fontWeight: "700" },
  statusPill: { marginTop: 12, height: 36, borderRadius: 18, backgroundColor: "#939191ff", borderWidth: 1, borderColor: "#E5E7EB", alignItems: "center", justifyContent: "center" },
  statusText: { color: "#232B43", fontWeight: "600" },
  metricsRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 12 },
  metric: { flex: 1, marginRight: 8, height: 84, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB", backgroundColor: "#FFFFFF", padding: 12 },
  metricTitle: { fontSize: 12, color: "#232B43" },
  metricValue: { fontSize: 16, fontWeight: "700", color: "#232B43", marginTop: 4 },
  actionsRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 12 },
  actionCard: { flex: 1, marginRight: 8, height: 120, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB", backgroundColor: "#FFFFFF", padding: 12, alignItems: "center", justifyContent: "space-between" },
  actionTitle: { fontSize: 16, fontWeight: "700", color: "#232B43" },
  calendarCard: { marginTop: 12, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB", backgroundColor: "#FFFFFF", padding: 12, height: 110 },
  calHeader: { fontSize: 14, fontWeight: "700", color: "#232B43", marginBottom: 8 },
  calGrid: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "nowrap", width: "100%" },
  wk: { fontSize: 16, color: "#232B43", fontWeight: "800", flex: 1, textAlign: "center" },
  wkActive: { color: "#3D7F2B", fontWeight: "800" },
  dy: { fontSize: 14, color: "#232B43", flex: 1, textAlign: "center" },
  dyActive: { color: "#3D7F2B", fontWeight: "800" },
  calCell: { flex: 1, alignItems: "center" },
  scheduleCard: { marginTop: 12,minHeight: 130, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB", backgroundColor: "#FFFFFF", padding: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  scheduleLeft: { flex: 1 },
  scheduleText: { width: "100%" },
  scheduleRow: { flexDirection: "row", alignItems: "center" },
  label: { fontSize: 16, color: "#232B43" },
  value: { fontSize: 14, fontWeight: "700", color: "#232B43", marginLeft: 8 },
  plantIcon: { alignSelf: "center", minHeight: 100 },
  waterBar: { height: 28, borderRadius: 14, backgroundColor:'#2E7C26', alignItems: "center", justifyContent: "center", paddingHorizontal: 10, alignSelf: "center", marginTop: 10 },
  waterText: { color: "#232B43", fontWeight: "700" },
  toast: { height: 36, borderRadius: 18, backgroundColor: "#3D7F2B", alignItems: "center", justifyContent: "center", marginBottom: 8 },
  toastText: { color: "#FFFFFF", fontWeight: "700" },
  toastFloat: { position: "absolute", top: 8, left: 16, right: 16, height: 36, borderRadius: 18, backgroundColor: "#111111CC", alignItems: "center", justifyContent: "center", zIndex: 10, elevation: 6 },
  bottomNav: { height: 56, flexDirection: "row", justifyContent: "space-around", alignItems: "center", backgroundColor: "#FFFFFF" },
  navBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },

  homeIndicator: { height: 24, alignItems: "center", justifyContent: "center" },
  indicator: { width: 120, height: 5, borderRadius: 2.5, backgroundColor: "#E5E7EB" },

  plantHint: { fontSize: 12, color: "#636C76", marginTop: 8 },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.25)", alignItems: "center", justifyContent: "center" },
  modalCard: { width: 300, borderRadius: 16, backgroundColor: "#FFFFFF", padding: 16 },
  modalTitle: { fontSize: 18, fontWeight: "800", color: "#232B43" },
  modalOption: { paddingVertical: 10, paddingHorizontal: 12, borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 10, marginTop: 8 },
  modalOptionSelected: { borderColor: "#88EA5C", backgroundColor: "#EFFFF2" },
  modalActions: { flexDirection: "row", justifyContent: "flex-end", marginTop: 12 },
  modalDone: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: "#437D29" },
  modalDoneText: { color: "#FFFFFF", fontWeight: "700" }
});