// d:\Smart_Irrigation_system\App\src\screens/WeatherScreen.tsx
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute } from "@react-navigation/native";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import SunIcon from "../assets/images/sun.svg";
import { Svg, Path, Circle, Rect } from "react-native-svg";
import { rtdb } from "../firebase";
import { onValue, ref, query, orderByKey, limitToLast } from "firebase/database";

export default function WeatherScreen({ navigation }: any) {
  const route = useRoute();
  const order = ["Home","Weather","Chatbot","Plants"];
  function navTo(name: string) {
    const fromIdx = order.indexOf(route.name as any);
    const toIdx = order.indexOf(name);
    if (toIdx === -1 || fromIdx === -1) { navigation.navigate(name); return; }
    if (toIdx > fromIdx) navigation.push(name); else if (toIdx < fromIdx) navigation.replace(name);
  }
  const [temp, setTemp] = React.useState<number | null>(null);
  const [humidity, setHumidity] = React.useState<number | null>(null);
  const [wind, setWind] = React.useState<number | null>(null);
  const [gust, setGust] = React.useState<number | null>(null);
  const [pressure, setPressure] = React.useState<number | null>(null);
  React.useEffect(() => {
    const q = query(ref(rtdb, "logs"), orderByKey(), limitToLast(1));
    const unsub = onValue(q, snap => {
      const obj: any = snap.val() || {};
      const latest: any = Object.values(obj)[0] || null;
      if (!latest) return;
      const toNum = (x: any) => (typeof x === "number" ? x : (x != null ? Number(x) : null));
      setTemp(toNum(latest.weather_temp));
      setHumidity(toNum(latest.weather_humidity));
      const windVal = latest.wind_speed ?? latest.wind ?? (latest.wind_gust != null ? latest.wind_gust * 0.7 : null);
      setWind(toNum(windVal));
      setGust(toNum(latest.wind_gust));
      setPressure(toNum(latest.pressure));
    });
    return () => unsub();
  }, []);
  function scale(val: number | null, min: number, max: number) {
    if (val == null || isNaN(val)) return 20;
    const pct = 20 + ((val - min) * 100) / (max - min);
    return Math.max(20, Math.min(120, Math.round(pct)));
  }
  const tempPct = scale(temp, -10, 50);
  const humPct = scale(humidity, 0, 100);
  const windPct = scale(wind, 0, 50);
  const gustPct = scale(gust, 0, 80);
  const pressPct = scale(pressure, 950, 1050);
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.appbar}>
        <Text style={styles.title}>Weather forecast</Text>
      </View>

      <View style={styles.content}>
        <LinearGradient colors={["#87D8FF", "#77CBFA", "#66BFF4"]} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={styles.hero}>
          <Text style={styles.heroText}>Save Water,{'\n'}Secure Our Future.</Text>
          <SunIcon width={72} height={72} />
        </LinearGradient>


        <View style={styles.barsCard}>
          <View style={styles.barsHeader}>
            <Text style={styles.barsTitle}>Weather Forecast</Text>
          </View>
          <View style={styles.barsDivider} />
          <View style={styles.barsGrid}>
            {renderBarCol("Temperature", tempPct, Math.max(0, 120 - tempPct))}
            {renderBarCol("Humidity", humPct, Math.max(0, 120 - humPct))}
            {renderBarCol("Wind speed", windPct, Math.max(0, 120 - windPct))}
            {renderBarCol("Wind gust", gustPct, Math.max(0, 120 - gustPct))}
            {renderBarCol("Pressure", pressPct, Math.max(0, 120 - pressPct))}
          </View>
        </View>
      </View>

      <View style={styles.bottomNav}>
        <Pressable style={styles.navBtn} accessibilityLabel="Home" onPress={() => navTo('Home')}>
          <Svg width={22} height={22} viewBox="0 0 24 24"><Path d="M4 10l8-6 8 6v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z" stroke="#232B43" strokeWidth={1.6}/></Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Weather">
          <Svg width={28} height={28} viewBox="0 0 24 24">
            <Path d="M8 14c0-2.5 2-4.5 4.5-4.5 1.3 0 2.5.6 3.3 1.4 2.3-.3 4.2 1.4 4.2 3.7 0 2-1.7 3.4-3.6 3.4H9.8C8.3 18 7 16.8 7 15.3c0-.8.4-1.4 1-1.7Z" stroke="#3D7F2B" strokeWidth={2.4} fill="none" />
          </Svg>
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

function renderBarCol(label: string, topPct: number, bottomPct: number) {
  const tp = Math.max(20, Math.min(120, topPct));
  const bp = Math.max(0, Math.min(120, bottomPct));
  return (
    <View style={styles.barCol} key={label}>
      <View style={styles.barTrack}>
        <View style={[styles.barTop, { height: `${tp}%` }]} />
        <View style={[styles.barBottom, { height: `${bp}%` }]} />
      </View>
      <Text style={styles.barLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F7FA" },
  appbar: { height: 56, alignItems: "center", justifyContent: "center", backgroundColor: "#FFFFFF" },
  title: { fontSize: 20, fontWeight: "800", color: "#232B43" },
  content: { flex: 1, padding: 16 },
  hero: { height: 120, borderRadius: 16, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  heroText: { color: "#FFFFFF", fontSize: 18, fontWeight: "800" },
  sectionTitle: { marginTop: 12, fontSize: 22, fontWeight: "700", color: "#232B43" },

  rainfallCard: { marginTop: 8, borderRadius: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "rgba(0,0,0,0.05)", padding: 12 },
  rfHeader: { fontSize: 18, fontWeight: "700", color: "#232B43" },
  rfSubheads: { flexDirection: "row", justifyContent: "space-between", marginTop: 4 },
  subhead: { fontSize: 12, color: "#636C76", fontWeight: "600" },
  rfChips: { flexDirection: "row", gap: 8, marginTop: 8, flexWrap: "wrap" },
  chip: { width: 80, borderRadius: 12, borderWidth: 1, borderColor: "#EFEDED", backgroundColor: "#FFFFFF", padding: 8, alignItems: "center" },
  chipActive: { borderColor: "#88EA5C", backgroundColor: "#81B433" },
  chipTop: { fontSize: 12, fontWeight: "700", color: "#232B43" },
  chipIcon: { marginVertical: 6 },
  chipBottom: { flexDirection: "row", gap: 6 },
  temp: { fontSize: 12, fontWeight: "700", color: "#232B43" },
  pct: { fontSize: 12, fontWeight: "700", color: "#437D29" },

  barsCard: { marginTop: 12, borderRadius: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "rgba(0,0,0,0.05)", padding: 12 },
  barsHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  barsTitle: { fontSize: 14, fontWeight: "700", color: "#232B43" },
  filterBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, borderWidth: 1, borderColor: "#E5E7EB", backgroundColor: "#FFFFFF" },
  filterText: { fontWeight: "600", color: "#232B43" },
  barsDivider: { height: 1, backgroundColor: "#E5E7EB", marginVertical: 8 },
  barsGrid: { flexDirection: "row", justifyContent: "space-between" },
  barCol: { alignItems: "center", width: 64 },
  barTrack: { width: 36, height: 120, borderRadius: 8, borderWidth: 1, borderColor: "#E5E7EB", overflow: "hidden" },
  barTop: { backgroundColor: "#3D7F2B" },
  barBottom: { backgroundColor: "#C9F7C5" },
  barLabel: { marginTop: 6, fontSize: 10, color: "#232B43" },

  bottomNav: { height: 56, flexDirection: "row", justifyContent: "space-around", alignItems: "center", backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#E5E7EB" },
  navBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center" }
});