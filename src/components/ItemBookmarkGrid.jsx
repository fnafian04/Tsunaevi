import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { Bookmark } from "lucide-react-native";
import { Dimensions, StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "../../assets/theme/colors";

const theme = colors.light; // eslint-disable-line no-unused-vars
const { width } = Dimensions.get("window");

const cardWidth = (width - 4) / 3;

const ItemBookmarkGrid = ({ item }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity style={styles.cardItem} activeOpacity={0.9} onPress={() => navigation.navigate("SpotDetail", { spot: item })}>
      {/* V-- Ubah bagian source ini biar support data lokal & API --V */}
      <Image style={styles.cardImage} source={typeof item.image === "string" ? { uri: item.image } : item.image} contentFit="cover" transition={300} />

      <View style={styles.iconOverlay}>
        <Bookmark color="#FFFFFF" fill="#FFFFFF" size={14} style={styles.iconShadow} />
      </View>
    </TouchableOpacity>
  );
};

export default ItemBookmarkGrid;

const styles = StyleSheet.create({
  cardItem: {
    width: cardWidth,
    height: cardWidth, // Bikin kartu visual jadi kotak sempurna (1:1)
    marginBottom: 2,
    position: "relative",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  iconOverlay: {
    position: "absolute",
    top: 6,
    right: 6,
    padding: 3,
    backgroundColor: "rgba(0, 0, 0, 0.4)", // Efek shadow gelap biar teks putihnya kebaca
    borderRadius: 6,
  },
  iconShadow: {
    // Efek shadow tipis di ikon agar terlihat jelas walau di atas foto putih
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 1,
  },
});
