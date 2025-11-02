import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import movies from "./assets/mock/movies.json";

const IMAGES: Record<string, any> = {
  "protector3.jpg": require("../assets/images/godzilla.webp"),
  "johnwick4.jpg": require("../assets/images/johnwick.webp"),
  "aranhaverso.jpg": require("../assets/images/spiderman.jpg"),
  "interestelar.jpg": require("../assets/images/interestelar.webp"),
  "barbie.jpg": require("../assets/images/barbie.webp"),
  "strangerthings.jpg": require("../assets/images/strangerthings.jpg"),
  "witcher.jpg": require("../assets/images/witcher.jpg"),
  "breakingbad.jpg": require("../assets/images/breakingbad.jpg"),
};

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <Text style={{ color: "#fff" }}>Conteúdo não encontrado</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={{ color: "#fff", fontSize: 16 }}>Voltar</Text>
      </TouchableOpacity>

      <Image source={IMAGES[movie.cover]} style={styles.cover} />

      <ScrollView style={styles.info}>
        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.meta}>Ano: {movie.year} | Gênero: {movie.genre}</Text>
        <Text style={styles.description}>{movie.description}</Text>

        <TouchableOpacity
          style={styles.playBtn}
          onPress={() => router.push(`/player?id=${movie.id}`)}
        >
          <Text style={styles.playText}>Reproduzir</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#102a2a" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#102a2a" },
  backBtn: { padding: 12, marginLeft: 10 },
  cover: { width: "100%", height: 250, borderRadius: 10, marginBottom: 10 },
  info: { padding: 16 },
  title: { color: "#fff", fontSize: 24, fontWeight: "bold" },
  meta: { color: "#ff9900", fontSize: 16, marginVertical: 5 },
  description: { color: "#ccc", fontSize: 14, marginVertical: 10 },
  playBtn: { backgroundColor: "#ff9900", padding: 15, borderRadius: 10, alignItems: "center", marginTop: 20 },
  playText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});