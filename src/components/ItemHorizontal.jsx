import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { Bookmark } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const ItemHorizontal = ({ item, isBookmarked, onPress }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity style={styles.cardItem} onPress={() => navigation.navigate("SpotDetail", { spot: item })}>
      <Image source={typeof item.image === "string" ? { uri: item.image } : item.image} style={styles.cardImage} contentFit="cover" transition={300} />
      <View style={styles.overlayContainer}>
        <View style={styles.cardContent}>
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardText}>{item.city}</Text>
          </View>
          <View style={styles.cardIcon}>
            {/* Props onPress dikirim dari komponen ListHorizontal */}
            <TouchableOpacity onPress={onPress}>
              <Bookmark color="#FFFFFF" fill={isBookmarked ? "#FFFFFF" : "transparent"} size={20} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardItem: { width: 260, position: "relative", marginRight: 15 },
  cardImage: { width: "100%", height: 160, borderRadius: 15 },
  overlayContainer: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: 15, backgroundColor: "rgba(0,0,0,0.3)" },
  cardContent: { flexDirection: "row", justifyContent: "space-between", padding: 15, flex: 1 },
  cardInfo: { justifyContent: "flex-end", height: "100%", gap: 5, maxWidth: "75%" },
  cardTitle: { fontWeight: "bold", fontSize: 16, color: "#FFFFFF", textShadowColor: "rgba(0,0,0,0.75)", textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 3 },
  cardText: { fontSize: 12, color: "#FFFFFF", fontWeight: "500", textShadowColor: "rgba(0,0,0,0.75)", textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 3 },
  cardIcon: { backgroundColor: "rgba(255,255,255,0.33)", padding: 5, borderColor: "#FFFFFF", borderWidth: 0.5, borderRadius: 8, height: 32, justifyContent: "center" },
});
export default ItemHorizontal;
