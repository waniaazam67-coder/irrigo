// d:\Smart_Irrigation_system\App\src\screens/LoginScreen.tsx
import React, { useMemo, useState, useEffect } from "react";
import { Alert, View, Text, TextInput, Pressable, StyleSheet, ScrollView, Image, Linking, Modal, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";





export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);







  // Use a more robust email validation regex
  const emailValid = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), [email]);
  useEffect(() => {
    (async () => {
      try {
        const v = await AsyncStorage.getItem("loginCreds");
        if (v) {
          const parsed = JSON.parse(v);
          if (parsed?.email) setEmail(parsed.email);
          if (parsed?.password) setPassword(parsed.password);
        }
      } catch {}
    })();
  }, []);

  async function onLogin() {
    if (!email) return Alert.alert("Login Failed", "Please enter your email address.");
    if (!emailValid) return Alert.alert("Login Failed", "The email address you entered is invalid.");
    if (!password) return Alert.alert("Login Failed", "Please enter your password.");
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigation.navigate('Home');
    } catch (e: any) {
      const code = e?.code || "";
      if (code === "auth/operation-not-allowed") {
        Alert.alert("Login Failed", "Enable Email/Password sign-in in Firebase Authentication → Sign-in method.");
      } else {
        Alert.alert("Login Failed", e?.message || "Unable to sign in.");
      }
    }
  }

  function onForgot() {
    navigation.navigate('Forgot');
  }
  
  // Back navigation: go back for left-to-right animation; fallback to Start screen
  function goBack() {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Start');
    }
  }

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.frame}>
        <View style={styles.header}>
          {/* FIX 1: Add onPress and accessibilityLabel */}
          <Pressable style={styles.backBtn} onPress={goBack} accessibilityLabel="Back to Start"><Text style={styles.backText}>←</Text></Pressable>
          <Text style={styles.title} accessibilityRole="header">Login</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* FIX 2: Added ScrollView for screens with a lot of content (like this one) */}
        <ScrollView style={styles.form} contentContainerStyle={{ paddingBottom: 20 }}> 
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              accessibilityLabel="Email address input"
            />
            {/* Logic: Only show checkmark if email is NOT empty AND is valid */}
            {email.length > 0 && emailValid && ( 
              <View style={styles.endIcon} accessibilityLabel="Valid email checkmark">
                <Text style={styles.endIconCheck}>✓</Text>
              </View>
            )}
            {/* Logic: Optionally add an error icon/text if email is NOT valid but NOT empty */}
            {/* {!emailValid && email.length > 0 && <Text style={styles.errorText}>!</Text>} */}
          </View>

          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPwd}
              accessibilityLabel="Password input"
            />
            <Pressable style={styles.eyeBtn} onPress={() => setShowPwd(s => !s)} accessibilityLabel={showPwd ? "Hide password" : "Show password"}>
              <Text style={styles.eyeText}>{showPwd ? "Hide" : "Show"}</Text>
            </Pressable>
          </View>

          <Pressable onPress={onForgot} accessibilityRole="button" accessibilityLabel="Forgot password">
            <Text style={styles.forgot}>Forgot Password?</Text>
          </Pressable>

          <Pressable style={styles.primaryBtn} onPress={onLogin} accessibilityRole="button" accessibilityLabel="Login">
            <Text style={styles.primaryText}>Login</Text>
          </Pressable>

          <Text style={styles.signupPrompt}>
            Don’t have an account? <Text style={styles.link} onPress={() => navigation.navigate('Signup')} accessibilityRole="link">Sign Up</Text>
          </Text>


        </ScrollView>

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
  // ADDED paddingBottom for ScrollView safety
  form: { paddingHorizontal: 16, paddingVertical: 12, flexGrow: 1 }, 
  inputWrap: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 14, height: 56, paddingHorizontal: 12, marginBottom: 12, backgroundColor: "#FFFFFF" },
  iconChip: { width: 30, height: 30, borderRadius: 15, borderWidth: 1.6, borderColor: "#437D29", marginRight: 8, backgroundColor: "#FFFFFF" },
  iconCircle: { width: 30, height: 30, borderRadius: 15, marginRight: 8 },
  iconCircleFill: { backgroundColor: "#437D29" },
  input: { flex: 1, fontSize: 16, color: "#232B43" },
  endIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: "#437D29", alignItems: "center", justifyContent: "center" },
  endIconCheck: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  eyeBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB", backgroundColor: "#FFFFFF" },
  eyeText: { fontSize: 12, color: "#636C76" },
  forgot: { color: "#437D29", fontWeight: "600", marginBottom: 12, textAlign: 'right' }, // Added textAlign
  primaryBtn: { height: 52, borderRadius: 16, backgroundColor: "#437D29", alignItems: "center", justifyContent: "center", marginTop: 6 },
  primaryText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  signupPrompt: { textAlign: "center", marginTop: 10, fontSize: 13, color: "#232B43" },
  link: { color: "#437D29", fontWeight: "600" },
  orRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", marginVertical: 10 },
  orLine: { flex: 1, height: 1, backgroundColor: "#E5E7EB" },
  orLabel: { marginHorizontal: 8, color: "#636C76", fontWeight: "600" },
  socialGroup: { gap: 10 },
  socialBtn: { flexDirection: "row", alignItems: "center", height: 48, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB", paddingHorizontal: 12, backgroundColor: "#FFFFFF" },
  socialIconImg: { width: 24, height: 24, marginRight: 10 },
  socialText: { color: "#232B43", fontWeight: "600" },

  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.25)", alignItems: "center", justifyContent: "center" },
  modalCard: { width: 300, borderRadius: 16, backgroundColor: "#FFFFFF", padding: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 10, elevation: 4 },
  modalTitle: { fontSize: 18, fontWeight: "800", color: "#232B43" },
  modalDesc: { fontSize: 13, color: "#636C76", marginTop: 6 },
  modalActions: { flexDirection: "row", justifyContent: "flex-end", marginTop: 12, gap: 10 },
  modalCancel: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB" },
  modalCancelText: { color: "#232B43", fontWeight: "600" },
  modalContinue: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: "#437D29" },
  modalContinueText: { color: "#FFFFFF", fontWeight: "700" }
});
