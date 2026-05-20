// d:\Smart_Irrigation_system\App\src\screens\WaterPrediction.tsx
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Svg, Path, Rect } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";
import { useRoute } from "@react-navigation/native";

export default function WaterPredictionScreen({ navigation }: any) {
  const route = useRoute();
  const order = ["Home","Weather","Chatbot","Plants"];
  function navTo(name: string) {
    const fromIdx = order.indexOf(route.name as any);
    const toIdx = order.indexOf(name);
    if (toIdx === -1 || fromIdx === -1) { navigation.navigate(name); return; }
    if (toIdx > fromIdx) navigation.push(name); else if (toIdx < fromIdx) navigation.replace(name);
  }

  const yesPoints = [
    { icon: "🧪", text: "Top 1–2 inches of soil feel dry" },
    { icon: "🌤️", text: "Water in the morning for best absorption" },
    { icon: "🌿", text: "Leaves show slight droop" },
    { icon: "🔥", text: "After a hot, dry day" },
    { icon: "💧", text: "Use moderate amount; avoid pooling" }
  ];

  const noPoints = [
    { icon: "☔", text: "Rain forecast within 24 hours" },
    { icon: "🪴", text: "Soil feels moist or pot feels heavy" },
    { icon: "🌙", text: "Avoid late-night watering to reduce fungus risk" },
    { icon: "🧫", text: "Signs of fungal issues or waterlogging" },
    { icon: "🚫", text: "If tray has standing water" }
  ];

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.appbar}>
        <Pressable style={styles.backBtn} onPress={() => navigation.replace('Home')} accessibilityLabel="Back to Home">
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title}>Water Prediction</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <LinearGradient colors={["#2F6E24","#3D7F2B"]} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={styles.badgeWrap}>
            <Text style={styles.badgeText}>YES</Text>
          </LinearGradient>
          {yesPoints.map((p, i) => (
            <View key={i} style={styles.listRow}>
              <Text style={styles.symbol}>{p.icon}</Text>
              <Text style={styles.listText}>{p.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.infoCard}>
          <LinearGradient colors={["#B22525","#D32F2F"]} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={styles.badgeWrap}>
            <Text style={styles.badgeText}>NO</Text>
          </LinearGradient>
          {noPoints.map((p, i) => (
            <View key={i} style={styles.listRow}>
              <Text style={styles.symbol}>{p.icon}</Text>
              <Text style={styles.listText}>{p.text}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.bottomNav}>
        <Pressable style={styles.navBtn} accessibilityLabel="Home">
          <Svg width={28} height={28} viewBox="0 0 24 24"><Path d="M4 10l8-6 8 6v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z" stroke="#3D7F2B" strokeWidth={2.4} fill="none"/></Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Weather" onPress={() => navTo('Weather')}>
          <Svg width={22} height={22} viewBox="0 0 24 24"><Path d="M8 14c0-2.5 2-4.5 4.5-4.5 1.3 0 2.5.6 3.3 1.4 2.3-.3 4.2 1.4 4.2 3.7 0 2-1.7 3.4-3.6 3.4H9.8C8.3 18 7 16.8 7 15.3c0-.8.4-1.4 1-1.7Z" stroke="#232B43" strokeWidth={1.6}/></Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Irrigation Assistant" onPress={() => navTo('Chatbot')}>
          <Svg width={22} height={22} viewBox="0 0 24 24"><Path d="M4 5h16v10H8l-4 4V5Z" stroke="#232B43" strokeWidth={1.6}/></Svg>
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
  appbar: { height: 56, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#F0F0F0" },
  title: { fontSize: 20, fontWeight: "800", color: "#232B43" },
  backBtn: { width: 32, height: 32, alignItems: "center", justifyContent: "center" },
  backText: { fontSize: 20, color: "#232B43" },
  content: { flex: 1, padding: 16, gap: 12 },
  infoCard: { borderRadius: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E5E7EB", padding: 14 },
  infoHeading: { fontSize: 18, fontWeight: "800", color: "#3D7F2B", marginBottom: 6 },
  noHeading: { color: "#D32F2F" },
  infoText: { fontSize: 14, color: "#232B43", lineHeight: 20 },
  listRow: { flexDirection: "row", alignItems: "center", paddingVertical: 6 },
  symbol: { width: 24, fontSize: 16 },
  listText: { flex: 1, fontSize: 14, color: "#232B43", lineHeight: 20 },
  badgeWrap: { alignSelf: "flex-start", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, marginBottom: 8, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 1 },
  badgeText: { color: "#FFFFFF", fontSize: 14, fontWeight: "800" },
  bottomNav: { height: 56, flexDirection: "row", justifyContent: "space-around", alignItems: "center", backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#E5E7EB" },
  navBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center" }
});