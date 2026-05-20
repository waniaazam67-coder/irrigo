// d:\Smart_Irrigation_system\App\src\screens\Notifications.tsx
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Svg, Path, Rect } from "react-native-svg";
import { useRoute } from "@react-navigation/native";

export default function NotificationsScreen({ navigation }: any) {
  const route = useRoute();
  const order = ["Home","Weather","Chatbot","Plants"];
  function navTo(name: string) {
    const fromIdx = order.indexOf(route.name as any);
    const toIdx = order.indexOf(name);
    if (toIdx === -1 || fromIdx === -1) { navigation.navigate(name); return; }
    if (toIdx > fromIdx) navigation.push(name); else if (toIdx < fromIdx) navigation.replace(name);
  }

  const notifications = [
    { message: "Rain expected tomorrow. Consider pausing irrigation.", time: "Today • 4:10 PM" },
    { message: "Your plant was watered successfully.", time: "Today • 8:30 AM" },
    { message: "Alert: Soil moisture high. Risk of overwatering.", time: "Yesterday • 6:45 PM" },
    { message: "Next prediction scheduled for 9:30 PM.", time: "Yesterday • 9:00 AM" }
  ];

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.appbar}>
        <Pressable style={styles.backBtn} onPress={() => navigation.replace('Home')} accessibilityLabel="Back to Home">
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title}>Notifications</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Recent Notifications</Text>
          {notifications.map((n, i) => (
            <View key={i} style={styles.noteRow}>
              <Text style={styles.noteText}>{n.message}</Text>
              <Text style={styles.noteTime}>{n.time}</Text>
            </View>
          ))}
        </View>
      </View>


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F7FA" },
  appbar: { height: 56, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#F0F0F0" },
  backBtn: { width: 32, height: 32, alignItems: "center", justifyContent: "center" },
  backText: { fontSize: 20, color: "#232B43" },
  title: { fontSize: 20, fontWeight: "800", color: "#232B43" },
  content: { flex: 1, padding: 16 },
  infoCard: { borderRadius: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E5E7EB", padding: 14 },
  cardTitle: { fontSize: 16, fontWeight: "800", color: "#232B43", marginBottom: 8 },
  noteRow: { paddingVertical: 8, borderTopWidth: 1, borderTopColor: "#F2F3F5" },
  noteText: { fontSize: 14, color: "#232B43", fontWeight: "700" },
  noteTime: { fontSize: 12, color: "#636C76", marginTop: 2 },

});