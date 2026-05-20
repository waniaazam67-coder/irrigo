import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, StyleSheet, Image, ActivityIndicator, ScrollView } from "react-native";

export default function PlantInfoScreen({ route, navigation }: any) {
  const { photoUri, photoBase64 } = route.params || {};
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [info, setInfo] = React.useState<{ name?: string; season?: string; waterNeeds?: string; description?: string } | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const endpoint = process.env.EXPO_PUBLIC_PLANT_LOOKUP_ENDPOINT || "";
        if (!endpoint) throw new Error("Lookup endpoint not configured");
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: photoBase64 })
        });
        const data = await res.json();
        if (cancelled) return;
        setInfo({
          name: data?.name || data?.title || "Unknown plant",
          season: data?.season || data?.bestSeason || "Not available",
          waterNeeds: data?.waterNeeds || data?.watering || "Not available",
          description: data?.description || data?.summary || "No description provided"
        });
      } catch (e: any) {
        if (cancelled) return;
        setError(e?.message || "Could not fetch plant info");
        setInfo({ name: "Unknown plant", season: "Not available", waterNeeds: "Not available", description: "Try again later or configure the backend endpoint." });
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [photoBase64]);

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>Plant Info</Text>
      </View>
      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 24 }}>
        {photoUri && <Image source={{ uri: photoUri }} style={styles.photo} />}
        {loading ? (
          <View style={styles.center}><ActivityIndicator size="large" color="#437D29" /><Text style={styles.loadingText}>Analyzing plant…</Text></View>
        ) : (
          <>
            {error && <Text style={styles.error}>{error}</Text>}
            <View style={styles.card}>
              <Text style={styles.label}>Name</Text>
              <Text style={styles.value}>{info?.name || "--"}</Text>
              <Text style={styles.label}>Suitable Season</Text>
              <Text style={styles.value}>{info?.season || "--"}</Text>
              <Text style={styles.label}>Water Needs</Text>
              <Text style={styles.value}>{info?.waterNeeds || "--"}</Text>
              <Text style={styles.label}>About</Text>
              <Text style={styles.desc}>{info?.description || "--"}</Text>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F7FA" },
  header: { height: 56, alignItems: "center", justifyContent: "center", backgroundColor: "#FFFFFF" },
  title: { fontSize: 20, fontWeight: "800", color: "#232B43" },
  content: { flex: 1, padding: 16 },
  photo: { width: "100%", height: 240, borderRadius: 16, backgroundColor: "#DDD", marginBottom: 12 },
  center: { alignItems: "center", justifyContent: "center", paddingVertical: 20 },
  loadingText: { marginTop: 8, color: "#636C76" },
  error: { color: "#B00020", marginBottom: 8 },
  card: { borderRadius: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E5E7EB", padding: 16 },
  label: { fontSize: 12, color: "#636C76", marginTop: 8 },
  value: { fontSize: 16, fontWeight: "700", color: "#232B43" },
  desc: { marginTop: 6, fontSize: 14, color: "#232B43" }
});