// d:\Smart_Irrigation_system\App\src\screens/SignupScreen.tsx
import React, { useMemo, useState } from "react";
import { Alert, View, Text, TextInput, Pressable, StyleSheet, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { Platform } from "react-native";



export default function SignupScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [agree, setAgree] = useState(false);


  const emailValid = useMemo(() => /\S+@\S+\.\S+/.test(email), [email]);

  async function onSubmit() {
    if (!name.trim()) return Alert.alert("Sign Up", "Please enter your name.");
    if (!emailValid) return Alert.alert("Sign Up", "Please enter a valid email.");
    if (password.length < 6) return Alert.alert("Sign Up", "Password must be at least 6 characters.");
    if (!agree) return Alert.alert("Sign Up", "You must agree to the Terms of Service and Privacy Policy.");
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      if (cred.user && name.trim()) {
        try { await updateProfile(cred.user, { displayName: name.trim() }); } catch {}
      }
      Alert.alert("Sign Up", "Account created successfully.");
      navigation.replace('Home');
    } catch (e: any) {
      const code = e?.code || "";
      if (code === "auth/operation-not-allowed") {
        Alert.alert("Sign Up", "Enable Email/Password sign-in in Firebase Authentication → Sign-in method.");
      } else {
        Alert.alert("Sign Up", e?.message || "Unable to create account.");
      }
    }
  }





  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.frame}>
        <View style={styles.header}>
          <Pressable style={styles.backBtn} onPress={() => navigation.replace('Start')} accessibilityLabel="Back to Start"><Text style={styles.backText}>←</Text></Pressable>
          <Text style={styles.title}>Sign Up</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.form}>
          <View style={styles.inputWrap}>

            <TextInput
              style={styles.input}
              placeholder="Enter name"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.inputWrap}>

            <TextInput
              style={styles.input}
              placeholder="Enter Email"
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

          <View style={styles.inputWrap}>

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPwd}
            />
            <Pressable style={styles.eyeBtn} onPress={() => setShowPwd(s => !s)}>
              <Text style={styles.eyeText}>{showPwd ? "Hide" : "Show"}</Text>
            </Pressable>
          </View>

          <Pressable style={styles.checkboxRow} onPress={() => setAgree(a => !a)}>
            <View style={[styles.checkboxBox, agree ? styles.checkboxOn : styles.checkboxOff]}>
              {agree && <Text style={styles.checkboxTick}>✓</Text>}
            </View>
            <Text style={styles.checkboxLabel}>
              I agree to the medico <Text style={styles.link}>Terms of Service</Text> and <Text style={styles.link}>Privacy Policy</Text>
            </Text>
          </Pressable>

          <Pressable style={styles.primaryBtn} onPress={onSubmit}>
            <Text style={styles.primaryText}>Sign Up</Text>
          </Pressable>



          <Text style={styles.footerText}>
            Already have an account? <Text style={styles.link} onPress={() => navigation.navigate('Login')}>Login</Text>
          </Text>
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
  inputWrap: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 14, height: 56, paddingHorizontal: 12, marginBottom: 12, backgroundColor: "#FFFFFF" },

  input: { flex: 1, fontSize: 16, color: "#232B43" },
  endIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: "#437D29", alignItems: "center", justifyContent: "center" },
  endIconCheck: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  eyeBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB", backgroundColor: "#FFFFFF" },
  eyeText: { fontSize: 12, color: "#636C76" },
  checkboxRow: { flexDirection: "row", alignItems: "center", marginTop: 4, marginBottom: 12 },
  checkboxBox: { width: 22, height: 22, borderRadius: 6, borderWidth: 1, marginRight: 8, alignItems: "center", justifyContent: "center" },
  checkboxOn: { backgroundColor: "#81B433", borderColor: "#88EA5C" },
  checkboxOff: { backgroundColor: "#FFFFFF", borderColor: "#EFEDED" },
  checkboxTick: { color: "#FFFFFF", fontSize: 14, fontWeight: "700" },
  checkboxLabel: { flex: 1, fontSize: 14, color: "#232B43" },
  link: { color: "#437D29", fontWeight: "600" },
  primaryBtn: { height: 52, borderRadius: 16, backgroundColor: "#437D29", alignItems: "center", justifyContent: "center", marginTop: 6 },
  primaryText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  footerText: { textAlign: "center", marginTop: 10, fontSize: 13, color: "#232B43" },
  orRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", marginVertical: 10 },
  orLine: { flex: 1, height: 1, backgroundColor: "#E5E7EB" },
  orLabel: { marginHorizontal: 8, color: "#636C76", fontWeight: "600" },
  socialGroup: { gap: 10 },
  socialBtn: { flexDirection: "row", alignItems: "center", height: 48, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB", paddingHorizontal: 12, backgroundColor: "#FFFFFF" },
  socialIconImg: { width: 24, height: 24, marginRight: 10 },
  socialText: { color: "#232B43", fontWeight: "600" },
  homeIndicator: { height: 24, alignItems: "center", justifyContent: "center" },
  indicator: { width: 120, height: 5, borderRadius: 2.5, backgroundColor: "#E5E7EB" },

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
