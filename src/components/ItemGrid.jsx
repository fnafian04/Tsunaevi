import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { MapPin, Star, Ticket, Users } from "lucide-react-native";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../../assets/theme/colors";
import { formatNumber } from "../../utils/formatNumber";

const theme = colors.light; // eslint-disable-line no-unused-vars
const { width } = Dimensions.get("window");

const cardWidth = (width - 4) / 3;

const ItemGrid = ({ item }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity style={styles.cardItem} activeOpacity={0.9} onPress={() => navigation.navigate("SpotDetail", { spot: item })}>
      {/* V-- Ubah bagian ini jadi { uri: item.image } --V */}
      <Image style={styles.cardImage} source={typeof item.image === "string" ? { uri: item.image } : item.image} contentFit="cover" transition={300} />

      <View style={styles.textOverlay}>
        <View style={styles.textStack}>
          <View style={styles.infoRow}>
            <Ticket color="#FFFFFF" size={10} style={styles.iconShadow} />
            <Text style={styles.title} numberOfLines={1}>
              {item.title}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <MapPin color="#E2E8F0" size={10} style={styles.iconShadow} />
            <Text style={styles.locationText} numberOfLines={1}>
              {item.city}
            </Text>
          </View>

          <View style={[styles.infoRow, { marginTop: 2 }]}>
            <Star color="#FBBF24" size={9} style={styles.iconShadow} />
            <Text style={styles.statsText}>{item.rating}</Text>

            <View style={{ width: 8 }} />
            <Users color="#E2E8F0" size={9} style={styles.iconShadow} />
            <Text style={styles.statsText}>{formatNumber(item.viewers)}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ItemGrid;

const styles = StyleSheet.create({
  cardItem: { width: cardWidth, height: cardWidth * 1.2, marginBottom: 2, position: "relative" },
  cardImage: { width: "100%", height: "100%" },
  textOverlay: { position: "absolute", bottom: 0, left: 0, right: 0, padding: 6 },
  textStack: { flexDirection: "column", gap: 2 },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  iconShadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.8, shadowRadius: 1 },
  title: { fontSize: 10, fontWeight: "bold", color: "#FFFFFF", flexShrink: 1, textShadowColor: "rgba(0, 0, 0, 0.75)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
  locationText: { fontSize: 9, color: "#E2E8F0", fontWeight: "500", flexShrink: 1, textShadowColor: "rgba(0, 0, 0, 0.75)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
  statsText: { fontSize: 8, color: "#FFFFFF", fontWeight: "bold", textShadowColor: "rgba(0, 0, 0, 0.75)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
});
