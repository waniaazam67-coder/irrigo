import React, { useEffect, useState, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useCameraPermissions, CameraView } from "expo-camera";

export default function ScannerScreen({ navigation }: any) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  async function onCapture() {
    if (!cameraRef.current || isCapturing) return;
    setIsCapturing(true);
    try {
      const photo: any = await (cameraRef.current as any).takePictureAsync?.({ quality: 0.7, base64: true });
      if (photo?.uri) {
        navigation.navigate('PlantInfo', { photoUri: photo.uri, photoBase64: photo.base64 || null });
      }
    } catch {}
    setIsCapturing(false);
  }

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission]);

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} accessibilityLabel="Back">
          <Text style={styles.backArrow}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Scan</Text>
      </View>

      {!permission && (
        <View style={styles.center}>
          <Text style={styles.info}>Requesting camera permission…</Text>
        </View>
      )}

      {permission && !permission.granted && (
        <View style={styles.center}>
          <Text style={styles.info}>Camera access denied. Enable permissions in settings.</Text>
        </View>
      )}

      {permission?.granted && (
        <>
          <CameraView ref={cameraRef as any} style={styles.camera} />
          <View style={styles.captureBar} pointerEvents="box-none">
            <Pressable onPress={onCapture} style={styles.captureBtn} accessibilityLabel="Capture photo">
              <Text style={styles.captureText}>{isCapturing ? 'Capturing...' : 'Capture'}</Text>
            </Pressable>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#000" },
  header: { height: 56, flexDirection: "row", alignItems: "center", paddingHorizontal: 16, backgroundColor: "#111" },
  backArrow: { fontSize: 20, color: "#FFFFFF" },
  headerTitle: { marginLeft: 12, fontSize: 18, fontWeight: "700", color: "#FFFFFF" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  info: { color: "#FFFFFF", fontSize: 14 },
  camera: { flex: 1 },
  captureBar: { position: "absolute", bottom: 24, left: 0, right: 0, alignItems: "center" },
  captureBtn: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 24, backgroundColor: "#81B433" },
  captureText: { color: "#FFFFFF", fontWeight: "700" }
});