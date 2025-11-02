// import React from "react";
// import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ScrollView } from "react-native";
// import { useRouter } from "expo-router";
// import movies from "../app/assets/mock/movies.json";
// import { StatusBar } from "react-native";

// // Categorias
// const CATEGORIES = ["Filmes", "Séries", "Animes"];

// // Mapa de imagens locais
// const IMAGES: Record<string, any> = {
//     "protector3.jpg": require("../assets/images/godzilla.webp"),
//     "johnwick4.jpg": require("../assets/images/johnwick.webp"),
//     "aranhaverso.jpg": require("../assets/images/spiderman.jpg"),
//     "interestelar.jpg": require("../assets/images/interestelar.webp"),
//     "barbie.jpg": require("../assets/images/barbie.webp"),

//     "strangerthings.jpg": require("../assets/images/strangerthings.jpg"),
//     "witcher.jpg": require("../assets/images/witcher.jpg"),
//     "breakingbad.jpg": require("../assets/images/breakingbad.jpg"),
// };


// export default function HomeScreen() {
//     const router = useRouter();

//     return (
//         <ScrollView style={styles.container}>
//             <Text style={styles.header}>🎬 DhyzaTV</Text>

//             <StatusBar
//                 barStyle="light-content"
//                 backgroundColor="transparent"
//                 translucent={true}
//             />

//             {CATEGORIES.map((cat) => {
//                 const items = movies.filter((m) => m.category === cat);
//                 return (
//                     <View key={cat} style={styles.section}>
//                         <Text style={styles.sectionTitle}>{cat}</Text>
//                         <FlatList
//                             data={items}
//                             keyExtractor={(i) => i.id.toString()}
//                             horizontal
//                             showsHorizontalScrollIndicator={false}
//                             renderItem={({ item }) => (
//                                 <TouchableOpacity
//                                     style={styles.card}
//                                     onPress={() => router.push({ pathname: "/player", params: { id: item.id } })}
//                                 >
//                                     <Image
//                                         source={IMAGES[item.cover]}
//                                         style={styles.poster}
//                                     />
//                                     <Text style={styles.title} numberOfLines={1}>
//                                         {item.title}
//                                     </Text>
//                                 </TouchableOpacity>
//                             )}
//                         />
//                     </View>
//                 );
//             })}
//         </ScrollView>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#0d0d0d",
//         paddingVertical: 20,
//     },
//     header: {
//         color: "#fff",
//         fontSize: 26,
//         fontWeight: "bold",
//         textAlign: "center",
//         marginBottom: 20,
//     },
//     section: {
//         marginBottom: 30,
//     },
//     sectionTitle: {
//         color: "#fff",
//         fontSize: 20,
//         fontWeight: "bold",
//         marginLeft: 12,
//         marginBottom: 10,
//     },
//     card: {
//         width: 130,
//         marginHorizontal: 8,
//     },
//     poster: {
//         width: 130,
//         height: 190,
//         borderRadius: 10,
//     },
//     title: {
//         color: "#ccc",
//         fontSize: 14,
//         marginTop: 4,
//         textAlign: "center",
//     },
// });


import React from "react";
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import movies from "../app/assets/mock/movies.json";
import { StatusBar } from "expo-status-bar"; // Use expo-status-bar para consistência

// Categorias (adicione mais como "Kids" se quiser aproximar mais do YouCine)
const CATEGORIES = ["Filmes", "Séries", "Animes"];

// Mapa de imagens (mesmo do seu código)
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

export default function HomeScreen() {
    const router = useRouter();
    const featured = movies[0]; // Primeiro item como banner destacado (como no YouCine)

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <ScrollView>
                <View style={styles.headerContainer}>
                    <Text style={styles.header}>🎬 DhyzaTV</Text>
                    <TouchableOpacity onPress={() => {/* Implemente busca */}}>
                        <Text style={styles.searchIcon}>🔍</Text>
                    </TouchableOpacity>
                </View>

                {/* Banner destacado (similar ao featured do YouCine) */}
                <TouchableOpacity 
                    style={styles.banner}
                    onPress={() => router.push({ pathname: "/details", params: { id: featured.id } })}
                >
                    <Image source={IMAGES[featured.cover]} style={styles.bannerImage} />
                    <View style={styles.bannerText}>
                        <Text style={styles.bannerTitle}>{featured.title}</Text>
                        <Text style={styles.bannerYear}>{featured.year}</Text>
                    </View>
                </TouchableOpacity>

                {CATEGORIES.map((cat) => {
                    const items = movies.filter((m) => m.category === cat);
                    return (
                        <View key={cat} style={styles.section}>
                            <Text style={styles.sectionTitle}>{cat}</Text>
                            <FlatList
                                data={items}
                                keyExtractor={(i) => i.id.toString()}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        style={styles.card}
                                        onPress={() => router.push({ pathname: "/details", params: { id: item.id } })}
                                    >
                                        <Image
                                            source={IMAGES[item.cover]}
                                            style={styles.poster}
                                        />
                                        <Text style={styles.title} numberOfLines={1}>
                                            {item.title}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    );
                })}
            </ScrollView>
        </View>
    );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#102a2a", // Teal escuro como YouCine
    },
    headerContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 15,
    },
    header: {
        color: "#fff",
        fontSize: 26,
        fontWeight: "bold",
    },
    searchIcon: {
        color: "#fff",
        fontSize: 24,
    },
    banner: {
        height: 200,
        margin: 10,
        borderRadius: 10,
        overflow: "hidden",
    },
    bannerImage: {
        width: "100%",
        height: "100%",
    },
    bannerText: {
        position: "absolute",
        bottom: 10,
        left: 10,
    },
    bannerTitle: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "bold",
    },
    bannerYear: {
        color: "#ff9900", // Laranja como acentos do YouCine
        fontSize: 14,
    },
    section: {
        marginBottom: 30,
    },
    sectionTitle: {
        color: "#ff9900", // Laranja para títulos de seção
        fontSize: 20,
        fontWeight: "bold",
        marginLeft: 12,
        marginBottom: 10,
    },
    card: {
        width: width / 3 - 20, // Maior para mobile
        marginHorizontal: 10,
    },
    poster: {
        width: "100%",
        height: 200,
        borderRadius: 10,
    },
    title: {
        color: "#ccc",
        fontSize: 14,
        marginTop: 4,
        textAlign: "center",
    },
});