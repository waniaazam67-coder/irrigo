// d:\Smart_Irrigation_system\App\src\screens/ZZPlant.tsx
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute } from "@react-navigation/native";
import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import { Svg, Path, Rect } from "react-native-svg";

export default function ZZPlantScreen({ navigation }: any) {
  const route = useRoute();
  const order = ["Home","Weather","Chatbot","Plants"];
  function navTo(name: string) {
    const fromIdx = order.indexOf(route.name as any);
    const toIdx = order.indexOf(name);
    if (toIdx === -1 || fromIdx === -1) { navigation.navigate(name); return; }
    if (toIdx > fromIdx) navigation.push(name); else if (toIdx < fromIdx) navigation.replace(name);
  }
  return (
    <SafeAreaView style={styles.root}>
      <View style={{ height: 56, flexDirection: "row", alignItems: "center", paddingHorizontal: 16 }}>
        <Pressable onPress={() => navigation.goBack()} accessibilityLabel="Back">
          <Text style={{ fontSize: 20, color: "#232B43" }}>←</Text>
        </Pressable>
      </View>
      <View style={styles.content}>
        <View style={styles.heroWrap}>
          <Image source={require("../assets/images/zz-plant.png")} style={styles.heroImg} resizeMode="cover" />
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailTitle}>ZZ Plant</Text>
          <Text style={styles.detailDesc}>
            The ZZ Plant (Zamioculcas zamiifolia), also known as the Zanzibar Gem, is an extremely drought-tolerant houseplant famous for its resilience and glossy, dark-green foliage. It grows slowly from thick, water-storing rhizomes (underground tubers), featuring upright, fleshy stems lined with smooth, waxy leaflets.
          </Text>

          <View style={styles.careList}>
            <View style={styles.careItem}>
              <Image source={require("../assets/images/care-icon-3.png")} style={styles.careIcon} />
              <View style={styles.careCol}>
                <Text style={styles.careHeading}>Water</Text>
                <Text style={styles.careText}>Soil must dry completely; overwatering causes rot</Text>
              </View>
            </View>
            <View style={styles.careItem}>
              <Image source={require("../assets/images/care-icon-4.png")} style={styles.careIcon} />
              <View style={styles.careCol}>
                <Text style={styles.careHeading}>Soil</Text>
                <Text style={styles.careText}>Well-draining succulent or cactus mix preferred.</Text>
              </View>
            </View>
            <View style={styles.careItem}>
              <Image source={require("../assets/images/care-icon-2.png")} style={styles.careIcon} />
              <View style={styles.careCol}>
                <Text style={styles.careHeading}>Light</Text>
                <Text style={styles.careText}>Bright indirect is best; tolerates low light.</Text>
              </View>
            </View>
            <View style={styles.careItem}>
              <Image source={require("../assets/images/care-icon-1.png")} style={styles.careIcon} />
              <View style={styles.careCol}>
                <Text style={styles.careHeading}>Fertilizer</Text>
                <Text style={styles.careText}>Feed lightly, sparingly; only in summer/spring.</Text>
              </View>
            </View>
            <View style={styles.careItem}>
              <Image source={require("../assets/images/care-icon-3.png")} style={styles.careIcon} />
              <View style={styles.careCol}>
                <Text style={styles.careHeading}>Water Requirement</Text>
                <Text style={styles.careText}>Approx. 180 ml per pump cycle.</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.bottomNav}>
        <Pressable style={styles.navBtn} accessibilityLabel="Home" onPress={() => navTo('Home')}>
          <Svg width={22} height={22} viewBox="0 0 24 24"><Path d="M4 10l8-6 8 6v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z" stroke="#232B43" strokeWidth={1.6} /></Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Weather" onPress={() => navTo('Weather')}>
          <Svg width={22} height={22} viewBox="0 0 24 24"><Path d="M8 14c0-2.5 2-4.5 4.5-4.5 1.3 0 2.5.6 3.3 1.4 2.3-.3 4.2 1.4 4.2 3.7 0 2-1.7 3.4-3.6 3.4H9.8C8.3 18 7 16.8 7 15.3c0-.8.4-1.4 1-1.7Z" stroke="#232B43" strokeWidth={2} fill="none"/></Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Irrigation Assistant" onPress={() => navTo('Chatbot')}>
          <Svg width={22} height={22} viewBox="0 0 24 24"><Path d="M4 5h16v10H8l-4 4V5Z" stroke="#232B43" strokeWidth={1.6}/></Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Plants" onPress={() => navTo('Plants')}>
          <Svg width={22} height={22} viewBox="0 0 24 24">
            <Rect x={4} y={4} width={7} height={7} rx={1.5} stroke="#3D7F2B" strokeWidth={1.6}/>
            <Rect x={13} y={4} width={7} height={7} rx={1.5} stroke="#3D7F2B" strokeWidth={1.6}/>
            <Rect x={4} y={13} width={7} height={7} rx={1.5} stroke="#3D7F2B" strokeWidth={1.6}/>
            <Rect x={13} y={13} width={7} height={7} rx={1.5} stroke="#3D7F2B" strokeWidth={1.6}/>
          </Svg>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F7FA" },
  content: { flex: 1, padding: 16 },
  heroWrap: { height: 300, borderRadius: 18, overflow: "hidden", backgroundColor: "#f5f6f8", borderWidth: 1, borderColor: "#ECECEC", alignItems: "center", justifyContent: "center" },
  heroImg: { width: "100%", height: "100%" },
  detailCard: { marginTop: 12, borderRadius: 18, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#ECECEC", padding: 16, overflow: "hidden" },
  detailTitle: { fontSize: 22, fontWeight: "800", color: "#232B43" },
  detailDesc: { marginTop: 8, fontSize: 14, color: "#232B43", lineHeight: 20 },
  careList: { marginTop: 12, gap: 10 },
  careItem: { flexDirection: "row", alignItems: "center", gap: 10 },
  careIcon: { width: 32, height: 32 },
  careHeading: { fontSize: 14, fontWeight: "700", color: "#232B43" },
  careText: { fontSize: 12, color: "#636C76" },
  careCol: { flex: 1 },
  bottomNav: { height: 56, flexDirection: "row", justifyContent: "space-around", alignItems: "center", backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#E5E7EB" },
  navBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center" }
});