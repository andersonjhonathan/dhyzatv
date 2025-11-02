// Exemplo: app/(tabs)/filmes.tsx
import { View, Text } from "react-native";

export default function FilmesScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: "#102a2a", justifyContent: "center", alignItems: "center" }}>
      <Text style={{ color: "#fff" }}>Séries (em breve)</Text>
    </View>
  );
}