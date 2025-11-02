// app/player.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { VideoView, useVideoPlayer } from "expo-video";
import movies from "./assets/mock/movies.json";

const { width, height } = Dimensions.get("window");

export default function PlayerScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <Text style={{ color: "#fff" }}>Filme não encontrado</Text>
      </View>
    );
  }

  const player = useVideoPlayer(movie.hls, player => {
    player.loop = false;
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={{ color: "#fff", fontSize: 16 }}>Voltar</Text>
      </TouchableOpacity>

      <VideoView
        player={player}
        style={styles.video}
        nativeControls
        contentFit="contain"
        fullscreenOptions={{
          allowsFullscreen: true,
          allowsPictureInPicture: true,
        }}
      />

      <Text style={styles.title}>{movie.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  backBtn: {
    position: "absolute",
    top: 10,
    left: 10,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 10,
    borderRadius: 8,
  },
  video: {
    width: width,
    height: height * 0.4,
    marginTop: 50,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    marginTop: 10,
    paddingHorizontal: 20,
  },
});