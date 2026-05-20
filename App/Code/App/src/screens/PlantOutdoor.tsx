import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute } from "@react-navigation/native";
import { View, Text, StyleSheet, TextInput, Pressable, Image, ScrollView } from "react-native";
import { Svg, Path, Rect, Circle } from "react-native-svg";

export default function PlantOutdoorScreen({ navigation }: any) {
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
      <View style={styles.appbar}>
        <Text style={styles.title}>Discover Plants</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Svg width={18} height={18} viewBox="0 0 24 24">
              <Circle cx={11} cy={11} r={7} stroke="#000" strokeWidth={1.6} fill="none" />
              <Path d="M20 20l-3.5-3.5" stroke="#000" strokeWidth={1.6} strokeLinecap="round" />
            </Svg>
            <TextInput
              style={styles.searchInput}
              placeholder="Search plants, recommendations ..."
              placeholderTextColor="#858B83"
            />
          </View>

        </View>

        <View style={styles.chipsRow}>
          <Pressable style={({ pressed }) => [styles.chip, styles.chipInactive, { transform: [{ scale: pressed ? 0.98 : 1 }] }]} onPress={() => navigation.navigate('Plants')} accessibilityLabel="Indoor plants">
            <Text style={styles.chipText}>Indoor</Text>
          </Pressable>
          <Pressable style={({ pressed }) => [styles.chip, styles.chipActive, { transform: [{ scale: pressed ? 0.98 : 1 }] }]} accessibilityLabel="Outdoor plants">
            <Text style={styles.chipTextActive}>Outdoor</Text>
          </Pressable>
          <Pressable style={({ pressed }) => [styles.chip, styles.chipInactive, { transform: [{ scale: pressed ? 0.98 : 1 }] }]} onPress={() => navigation.navigate('Both')} accessibilityLabel="Both">
            <Text style={styles.chipText}>Both</Text>
          </Pressable>
        </View>

        <View style={styles.grid}>
          <Pressable style={({ pressed }) => [styles.item, { transform: [{ scale: pressed ? 0.98 : 1 }], opacity: pressed ? 0.95 : 1 }]} onPress={() => navigation.navigate('FiddleLeafFig')} accessibilityLabel="Fiddle Leaf Fig">
            <View style={styles.cardThumb}>
              <Image source={require("../assets/images/fiddle leaf.png")} style={styles.thumbImage} resizeMode="contain" />
            </View>
            <Text style={styles.caption}>Fiddle Leaf Fig</Text>
          </Pressable>

          <Pressable style={({ pressed }) => [styles.item, { transform: [{ scale: pressed ? 0.98 : 1 }], opacity: pressed ? 0.95 : 1 }]} onPress={() => navigation.navigate('Lavender')} accessibilityLabel="Lavender">
            <View style={styles.cardThumb}>
              <Image source={require("../assets/images/lavender.png")} style={styles.thumbImage} resizeMode="contain" />
            </View>
            <Text style={styles.caption}>Lavender</Text>
          </Pressable>

          <Pressable style={({ pressed }) => [styles.item, { transform: [{ scale: pressed ? 0.98 : 1 }], opacity: pressed ? 0.95 : 1 }]} onPress={() => navigation.navigate('Hostas')} accessibilityLabel="Hostas">
            <View style={styles.cardThumb}>
              <Image source={require("../assets/images/Hostas.png")} style={styles.thumbImage} resizeMode="contain" />
            </View>
            <Text style={styles.caption}>Hostas</Text>
          </Pressable>

          <Pressable style={({ pressed }) => [styles.item, { transform: [{ scale: pressed ? 0.98 : 1 }], opacity: pressed ? 0.95 : 1 }]} onPress={() => navigation.navigate('Marigold')} accessibilityLabel="Marigold">
            <View style={styles.cardThumb}>
              <Image source={require("../assets/images/marigold.png")} style={styles.thumbImage} resizeMode="contain" />
            </View>
            <Text style={styles.caption}>Marigold</Text>
          </Pressable>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <Pressable style={({ pressed }) => [styles.navBtn, { transform: [{ scale: pressed ? 0.94 : 1 }], opacity: pressed ? 0.85 : 1 }]} accessibilityLabel="Home" onPress={() => navTo('Home')}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M4 10l8-6 8 6v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z" stroke="#232B43" strokeWidth={2} />
          </Svg>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.navBtn, { transform: [{ scale: pressed ? 0.94 : 1 }], opacity: pressed ? 0.85 : 1 }]} accessibilityLabel="Weather" onPress={() => navTo('Weather')}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M8 14c0-2.5 2-4.5 4.5-4.5 1.3 0 2.5.6 3.3 1.4 2.3-.3 4.2 1.4 4.2 3.7 0 2-1.7 3.4-3.6 3.4H9.8C8.3 18 7 16.8 7 15.3c0-.8.4-1.4 1-1.7Z" stroke="#232B43" strokeWidth={2} />
          </Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Chat" onPress={() => navTo('Chatbot')}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M4 5h16v10H8l-4 4V5Z" stroke="#232B43" strokeWidth={2} />
          </Svg>
        </Pressable>
        <Pressable style={styles.navBtn} accessibilityLabel="Plants" onPress={() => navTo('Plants')}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Rect x={4} y={4} width={7} height={7} rx={1.5} stroke="#3D7F2B" strokeWidth={2} />
            <Rect x={13} y={4} width={7} height={7} rx={1.5} stroke="#3D7F2B" strokeWidth={2} />
            <Rect x={4} y={13} width={7} height={7} rx={1.5} stroke="#3D7F2B" strokeWidth={2} />
            <Rect x={13} y={13} width={7} height={7} rx={1.5} stroke="#3D7F2B" strokeWidth={2} />
          </Svg>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F7FA" },
  appbar: { height: 56, alignItems: "center", justifyContent: "center", backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#F0F0F0" },
  title: { fontSize: 20, fontWeight: "800", color: "#232B43" },
  content: { flex: 1, padding: 16 },

  searchRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 6, marginBottom: 12 },
  searchBar: {
    flex: 1, height: 48, borderRadius: 24, borderWidth: 1, borderColor: "#E8F3F1", backgroundColor: "#FFFFFF",
    shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 3,
    flexDirection: "row", alignItems: "center", paddingHorizontal: 14, gap: 8
  },
  searchInput: { flex: 1, fontSize: 14, color: "#232B43" },


  chipsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 16, paddingHorizontal: 2 },
  chip: {
    width: "31%", height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center",
    shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }, elevation: 2, borderWidth: 1
  },
  chipActive: { backgroundColor: "#81B433", borderColor: "#81B433" },
  chipInactive: { backgroundColor: "#FFFFFF", borderColor: "#F0F0F0" },
  chipTextActive: { color: "#FFFFFF", fontWeight: "700", fontSize: 13 },
  chipText: { color: "#858B83", fontWeight: "600", fontSize: 13 },

  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  item: { width: "48%", marginBottom: 20 },
  cardThumb: {
    backgroundColor: "#FFFFFF", borderRadius: 20, borderWidth: 1, borderColor: "#F0F0F0", overflow: "hidden", height: 170,
    alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 4 }, elevation: 4
  },
  thumbImage: { width: "100%", height: "100%" },
  caption: { textAlign: "center", fontWeight: "600", fontSize: 15, color: "#232B43", marginTop: 8 },

  bottomNav: { height: 65, flexDirection: "row", justifyContent: "space-around", alignItems: "center", backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#E5E7EB", paddingBottom: 5 },
  navBtn: { width: 50, height: 50, alignItems: "center", justifyContent: "center" }
});