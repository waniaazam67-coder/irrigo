import React, { useEffect, useRef, useState } from "react";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useRoute } from "@react-navigation/native";
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView, ActivityIndicator, Linking, KeyboardAvoidingView, Platform } from "react-native";
import { Svg, Path, Rect } from "react-native-svg";
import { rtdb, auth } from "../firebase";
import { onValue, ref, push, serverTimestamp } from "firebase/database";

// --- GEMINI API CONFIGURATION ---
const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.EXPO_PUBLIC_GEMINI_MODEL || "gemini-2.5-flash-preview-09-2025";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
const SYSTEM_PROMPT = "You are IrrigoBot, a friendly and concise smart irrigation and farming assistant specializing in plant care and water management. Answer questions about current weather, specific crops, soil health, and best watering practices. Use Google Search grounding for up-to-date information.";
// --- END API CONFIGURATION ---

type Msg = { id: string; text: string; role: "bot" | "user"; sources?: { title: string; uri: string }[] };

export default function ChatbotScreen({ navigation }: any) {
  const route = useRoute();
  const order = ["Home", "Weather", "Chatbot", "Plants"];
  const insets = useSafeAreaInsets();
  
  function navTo(name: string) {
    const fromIdx = order.indexOf(route.name as any);
    const toIdx = order.indexOf(name);
    if (toIdx === -1 || fromIdx === -1) { navigation.navigate(name); return; }
    if (toIdx > fromIdx) navigation.push(name); else if (toIdx < fromIdx) navigation.replace(name);
  }

  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false); // New state for loading indicator
  const scrollRef = useRef<ScrollView>(null);

  // --- RTDB LISTENER: Fetch messages and keep UI synchronized ---
  useEffect(() => {
    const uid = auth.currentUser?.uid || "guest";
    const path = `chats/${uid}`;
    const r = ref(rtdb, path);
    const unsub = onValue(r, snap => {
      const data = snap.val() || {};
      const list: Msg[] = Object.keys(data)
        .map(k => ({ id: data[k].id || k, text: data[k].text, role: data[k].role as any, sources: data[k].sources || [] }))
        .filter(m => typeof m.text === "string" && (m.role === "bot" || m.role === "user"));
      list.sort((a,b) => Number(a.id) - Number(b.id));
      setMessages(list);
    });
    return () => unsub();
  }, []);

  // --- Auto-scroll to bottom on new message ---
  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  // --- Helper to add message to RTDB ---
  function addMsg(text: string, role: "bot" | "user", sources?: { title: string; uri: string }[]) {
    const uid = auth.currentUser?.uid || "guest";
    const path = `chats/${uid}`;
    const r = ref(rtdb, path);
    const id = `${Date.now()}`;
    const msg = { text, role, id, timestamp: serverTimestamp(), sources: sources || null };
    setMessages(prev => [...prev, { ...msg, sources: msg.sources || undefined }]);
    push(r, msg).catch(() => {});
  }

  // --- FUNCTION: Send user query to Gemini API and handle response ---
  async function onSend() {
    const userQuery = input.trim();
    if (!userQuery || isLoading) return;
    if (!GEMINI_API_KEY) {
      addMsg("Gemini API key is missing. Add EXPO_PUBLIC_GEMINI_API_KEY to your local .env file.", "bot");
      return;
    }

    // 1. Log the user's message immediately
    addMsg(userQuery, "user");
    setInput("");
    setIsLoading(true);

    const payload = {
      contents: [{ parts: [{ text: userQuery }] }],
      tools: [{ "google_search": {} }], // Enable Search Grounding
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
    };

    try {
      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        // Log API failure to user
        const errText = `Gemini API Error: ${response.status} ${response.statusText}`;
        addMsg(errText, "bot");
        return;
      }

      const result = await response.json();
      const candidate = result.candidates?.[0];

      let botText = "Sorry, I couldn't generate a response.";
      let sources: { title: string; uri: string }[] = [];

      if (candidate && candidate.content?.parts?.[0]?.text) {
        botText = candidate.content.parts[0].text;
        
        // Extract Grounding Sources
        const groundingMetadata = candidate.groundingMetadata;
        if (groundingMetadata && groundingMetadata.groundingAttributions) {
            sources = groundingMetadata.groundingAttributions
                .map((attribution: any) => ({
                    title: attribution.web?.title || 'Source',
                    uri: attribution.web?.uri,
                }))
                .filter((source: { uri?: string }) => source.uri); // Only keep valid sources
        }
      }

      // 2. Log the bot's response to RTDB (UI updates automatically via listener)
      addMsg(botText, "bot", sources);

    } catch (error) {
      console.error("Network or Fetch Error:", error);
      addMsg("Connection failed. Please check your network.", "bot");
    } finally {
      setIsLoading(false);
    }
  }

  // --- Component Rendering ---
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}><Text style={styles.headerText}>Irrigation Assistant</Text></View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'position'} keyboardVerticalOffset={0} style={{ flex: 1 }}>
        <View style={styles.container}>
          <ScrollView ref={scrollRef} style={styles.messagesScroll} contentContainerStyle={styles.messages} keyboardShouldPersistTaps="handled">
          {messages.map(m => (
            <View key={m.id} style={[styles.msgBase, m.role === "bot" ? styles.msgBot : styles.msgUser]}>
              <Text style={m.role === "bot" ? styles.msgBotText : styles.msgUserText}>{m.text}</Text>
              
              {/* Display Sources (Only for Bot messages that have sources) */}
              {m.role === "bot" && m.sources && m.sources.length > 0 && (
                <View style={styles.sourcesContainer}>
                  <Text style={styles.sourceHeader}>Sources:</Text>
                  {m.sources.map((s, index) => (
                    <Text 
                      key={index} 
                      style={styles.sourceText}
                      onPress={() => s.uri && Linking.openURL(s.uri)}
                      accessibilityLabel={`Source: ${s.title}`}
                    >
                      • {s.title}
                    </Text>
                  ))}
                </View>
              )}
            </View>
          ))}
          {/* Loading Indicator */}
          {isLoading && (
            <View style={[styles.msgBase, styles.msgBot, {minHeight: 40, justifyContent: 'center'}]}>
                <ActivityIndicator size="small" color="#FFFFFF" />
            </View>
          )}
        </ScrollView>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder={isLoading ? "Bot is typing..." : "Type a message"}
              value={input}
              onChangeText={setInput}
              onSubmitEditing={onSend}
              editable={!isLoading}
              onFocus={() => scrollRef.current?.scrollToEnd({ animated: true })}
            />
            <Pressable 
              style={[styles.send, isLoading && styles.sendDisabled]} 
              onPress={onSend} 
              disabled={isLoading || !input.trim()}
              accessibilityRole="button" 
              accessibilityLabel={isLoading ? "Sending" : "Send"}
            >
              <Text style={styles.sendText}>Send</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>

      {/* Bottom Navigation (Kept as provided) */}
      <View style={styles.bottomNav}>
        <Pressable style={styles.navBtn} accessibilityLabel="Home" onPress={() => navTo('Home')}>
          <Svg width={22} height={22} viewBox="0 0 24 24"><Path d="M4 10l8-6 8 6v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z" stroke="#232B43" strokeWidth={2} fill="none"/></Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Weather" onPress={() => navTo('Weather')}>
          <Svg width={22} height={22} viewBox="0 0 24 24"><Path d="M8 14c0-2.5 2-4.5 4.5-4.5 1.3 0 2.5.6 3.3 1.4 2.3-.3 4.2 1.4 4.2 3.7 0 2-1.7 3.4-3.6 3.4H9.8C8.3 18 7 16.8 7 15.3c0-.8.4-1.4 1-1.7Z" stroke="#232B43" strokeWidth={2} fill="none"/></Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Irrigation Assistant">
          <Svg width={22} height={22} viewBox="0 0 24 24"><Path d="M4 5h16v10H8l-4 4V5Z" stroke="#3D7F2B" strokeWidth={2} fill="none"/></Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Plants" onPress={() => navTo('Plants')}>
          <Svg width={22} height={22} viewBox="0 0 24 24"><Rect x={4} y={4} width={7} height={7} rx={1.5} stroke="#232B43" strokeWidth={1.6}/><Rect x={13} y={4} width={7} height={7} rx={1.5} stroke="#232B43" strokeWidth={1.6}/><Rect x={4} y={13} width={7} height={7} rx={1.5} stroke="#232B43" strokeWidth={1.6}/><Rect x={13} y={13} width={7} height={7} rx={1.5} stroke="#232B43" strokeWidth={1.6}/></Svg>
        </Pressable>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F7FA" },
  header: { height: 100, alignItems: "center", justifyContent: "center", paddingHorizontal: 16, backgroundColor: "#437D29", borderBottomLeftRadius: 10, borderBottomRightRadius: 10 },
  headerText: { fontSize: 32, fontWeight: "800", color: "#FFFFFF" },
  container: { flex: 1, marginHorizontal: 10, marginBottom: 0, backgroundColor: "#FFFFFF", borderRadius: 16, padding: 10 },
  messagesScroll: { flex: 1 },
  messages: { padding: 10, backgroundColor: "#F9FAFB", borderRadius: 12, minHeight: 240 },
  inputRow: { flexDirection: "row", alignItems: "center", marginTop: 8, gap: 8 },
  input: { flex: 1, height: 40, borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 10, paddingHorizontal: 10, fontSize: 14 },
  send: { height: 40, paddingHorizontal: 16, borderRadius: 10, backgroundColor: "#81B433", alignItems: "center", justifyContent: "center" },
  sendDisabled: { opacity: 0.6 }, // Style for disabled button
  sendText: { color: "#FFFFFF", fontWeight: "700" },
  msgBase: { maxWidth: "70%", paddingVertical: 10, paddingHorizontal: 12, borderRadius: 18, marginBottom: 8, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 6 },
  msgBot: { alignSelf: "flex-start", backgroundColor: "#437D29", borderTopLeftRadius: 18, borderTopRightRadius: 18, borderBottomRightRadius: 18, borderBottomLeftRadius: 6 },
  msgBotText: { color: "#FFFFFF", fontSize: 14, lineHeight: 18 },
  msgUser: { alignSelf: "flex-end", backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E5E7EB", borderTopLeftRadius: 18, borderTopRightRadius: 18, borderBottomRightRadius: 6, borderBottomLeftRadius: 18 },
  msgUserText: { color: "#232B43", fontSize: 14, lineHeight: 18 },
  
  // New Styles for Sources
  sourcesContainer: { marginTop: 8, paddingTop: 6, borderTopWidth: 1, borderTopColor: 'rgba(255, 255, 255, 0.3)' },
  sourceHeader: { fontSize: 10, color: 'rgba(255, 255, 255, 0.7)', marginBottom: 2, fontWeight: 'bold' },
  sourceText: { fontSize: 10, color: 'rgba(255, 255, 255, 0.9)', textDecorationLine: 'underline' },


  bottomNav: { height: 56, flexDirection: "row", justifyContent: "space-around", alignItems: "center", backgroundColor: "#FFFFFF" },
  
  navBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center" }
});
