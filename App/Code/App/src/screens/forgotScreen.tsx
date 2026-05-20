// d:\Smart_Irrigation_system\App\src\screens/forgotScreen.tsx
import React, { useMemo, useState } from "react";
import { Alert, View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase";

export default function ForgotScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const emailValid = useMemo(() => /\S+@\S+\.\S+/.test(email), [email]);

  async function onReset() {
    if (!emailValid) return Alert.alert("Reset Password", "Please enter a valid email.");
    try {
      await sendPasswordResetEmail(auth, email.trim());
      Alert.alert("Reset Password", "If this email exists, a reset link has been sent.");
      navigation.goBack();
    } catch (e: any) {
      Alert.alert("Reset Password", e?.message || "Unable to send reset link.");
    }
  }

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.frame}>
        <View style={styles.header}>
          <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}><Text style={styles.backText}>←</Text></Pressable>
          <Text style={styles.title}>Forgot Password</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.form}>
          <Text style={styles.helper}>Enter your email address to reset your password.</Text>

          <View style={styles.inputWrap}>
            <View style={styles.iconChip} />
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {emailValid && (
              <View style={styles.endIcon}>
                <Text style={styles.endIconCheck}>✓</Text>
              </View>
            )}
          </View>

          <Pressable style={styles.primaryBtn} onPress={onReset}>
            <Text style={styles.primaryText}>Reset Password</Text>
          </Pressable>
        </View>

        <View style={styles.homeIndicator}>
          <View style={styles.indicator} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F7FA" },
  frame: { flex: 1, backgroundColor: "#FFFFFF" },
  header: { height: 56, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16 },
  backBtn: { width: 32, height: 32, alignItems: "center", justifyContent: "center" },
  backText: { fontSize: 20, color: "#232B43" },
  title: { fontSize: 20, fontWeight: "700", color: "#232B43" },
  form: { paddingHorizontal: 16, paddingVertical: 12 },
  helper: { fontSize: 14, color: "#232B43", marginBottom: 8 },
  inputWrap: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 14, height: 56, paddingHorizontal: 12, marginBottom: 12, backgroundColor: "#FFFFFF" },
  iconChip: { width: 30, height: 30, borderRadius: 15, borderWidth: 1.6, borderColor: "#437D29", marginRight: 8, backgroundColor: "#FFFFFF" },
  input: { flex: 1, fontSize: 16, color: "#232B43" },
  endIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: "#437D29", alignItems: "center", justifyContent: "center" },
  endIconCheck: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  primaryBtn: { height: 52, borderRadius: 16, backgroundColor: "#437D29", alignItems: "center", justifyContent: "center", marginTop: 6 },
  primaryText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  homeIndicator: { height: 24, alignItems: "center", justifyContent: "center" },
  indicator: { width: 120, height: 5, borderRadius: 2.5, backgroundColor: "#E5E7EB" }
});
