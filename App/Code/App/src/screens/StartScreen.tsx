// d:\Smart_Irrigation_system\App\src\screens\StartScreen.tsx
import React, { useRef, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, StyleSheet, Pressable, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Svg, Path } from "react-native-svg";

export default function StartScreen({ navigation }: any) {
  const opacity = useRef(new Animated.Value(0)).current;
  const actionsOpacity = useRef(new Animated.Value(0)).current;
  const actionsY = useRef(new Animated.Value(24)).current;
  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }).start();
    Animated.parallel([
      Animated.timing(actionsOpacity, { toValue: 1, duration: 500, useNativeDriver: true, delay: 200 }),
      Animated.timing(actionsY, { toValue: 0, duration: 500, useNativeDriver: true, delay: 200 }),
    ]).start();
  }, []);
  return (
    <SafeAreaView style={styles.root}>
      <Animated.View style={[styles.container, { opacity }]}>
        <LinearGradient
          colors={["#3D7F2B", "#2E7C26"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.logoWrap}
        >
          <View style={styles.logoCircle}>
            <Svg width={96} height={96} viewBox="0 0 64 64">
              <Path d="M32 8c10 8 16 18 16 26 0 9-7 16-16 16s-16-7-16-16c0-8 6-18 16-26Z" fill="#88EA5C" />
              <Path d="M22 36c4 3 9 3 12 0" stroke="#1F4E17" strokeWidth={2} strokeLinecap="round" />
              <Path d="M40 26c-2 6-8 8-14 6" stroke="#1F4E17" strokeWidth={2} strokeLinecap="round" />
              <Path d="M14 44c4 6 10 10 18 10 12 0 22-10 22-22" stroke="#1F4E17" strokeWidth={2} strokeLinecap="round" fill="none" />
            </Svg>
          </View>
        </LinearGradient>

        <Text style={styles.title}>IRRIGO - The Smart Irrigation System</Text>
        <Text style={styles.subtitle}>Efficient watering, healthy plants, smart alerts</Text>

        <Animated.View style={[styles.actions, { opacity: actionsOpacity, transform: [{ translateY: actionsY }] }]}>
          <Pressable style={styles.primaryBtn} onPress={() => navigation.navigate("Signup")} accessibilityLabel="Sign up">
            <Text style={styles.primaryText}>Sign Up</Text>
          </Pressable>
          <Pressable style={styles.secondaryBtn} onPress={() => navigation.navigate("Login")} accessibilityLabel="Login">
            <Text style={styles.secondaryText}>Login</Text>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F7FA" },
  container: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 24 },
  logoWrap: { width: 160, height: 160, borderRadius: 80, alignItems: "center", justifyContent: "center", marginBottom: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 10, elevation: 4 },
  logoCircle: { width: 132, height: 132, borderRadius: 66, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" },
  title: { fontSize: 20, fontWeight: "800", color: "#232B43", textAlign: "center", marginTop: 10 },
  subtitle: { fontSize: 13, color: "#636C76", textAlign: "center", marginTop: 6 },
  actions: { width: "100%", marginTop: 24, gap: 12 },
  primaryBtn: { height: 52, borderRadius: 16, backgroundColor: "#437D29", alignItems: "center", justifyContent: "center" },
  primaryText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  secondaryBtn: { height: 52, borderRadius: 16, borderWidth: 1, borderColor: "#E5E7EB", backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" },
  secondaryText: { color: "#232B43", fontSize: 16, fontWeight: "700" },
  

});