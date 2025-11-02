import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import movies from "../assets/mock/movies.json";

export default function FilmesScreen() {
  const router = useRouter();
  const filmes = movies.filter(m => m.category === "Filmes");

  const IMAGES: Record<string, any> = {
    "protector3.jpg": require("../../assets/images/godzilla.webp"),
    "johnwick4.jpg": require("../../assets/images/johnwick.webp"),
    "aranhaverso.jpg": require("../../assets/images/spiderman.jpg"),
    "interestelar.jpg": require("../../assets/images/interestelar.webp"),
    "barbie.jpg": require("../../assets/images/barbie.webp"),
    "strangerthings.jpg": require("../../assets/images/strangerthings.jpg"),
    "witcher.jpg": require("../../assets/images/witcher.jpg"),
    "breakingbad.jpg": require("../../assets/images/breakingbad.jpg"),
};

  return (
    <View style={{ flex: 1, backgroundColor: "#102a2a", padding: 10 }}>
      <FlatList
        data={filmes}
        numColumns={3}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ flex: 1, margin: 5 }}
            onPress={() => router.push(`/details?id=${item.id}`)}
          >
            <Image source={IMAGES[item.cover]} style={{ width: "100%", height: 180, borderRadius: 8 }} />
            <Text style={{ color: "#ccc", fontSize: 12, textAlign: "center" }} numberOfLines={1}>
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}