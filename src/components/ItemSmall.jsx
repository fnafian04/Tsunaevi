import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { Camera, MapPin, Star, Users } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
// V-- Jangan lupa import formatNumber --V
import { formatNumber } from "../../utils/formatNumber";

const ItemSmall = ({ item, theme }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border, shadowColor: theme.shadow }]} activeOpacity={0.8} onPress={() => navigation.navigate("SpotDetail", { spot: item })}>
      {/* V-- Ubah source jadi { uri: item.image } karena datanya link dari API --V */}
      <Image source={typeof item.image === "string" ? { uri: item.image } : item.image} style={styles.cardImage} contentFit="cover" transition={200} />

      <View style={styles.cardContent}>
        <Text style={[styles.cardTitle, { color: theme.textMain }]}>{item.title}</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Star color="#FBBF24" size={14} fill="#FBBF24" />
            <Text style={[styles.statText, { color: theme.textSub }]}>{item.rating}</Text>
          </View>
          <View style={styles.statItem}>
            <Users color={theme.textSub} size={14} />
            <Text style={[styles.statText, { color: theme.textSub }]}>{formatNumber(item.viewers)} Views</Text>
          </View>
        </View>

        {/* V-- Ubah item.location jadi item.city sesuai database MockAPI --V */}
        <View style={styles.infoRow}>
          <MapPin color={theme.textSub} size={14} />
          <Text style={[styles.infoText, { color: theme.textSub }]}>{item.city}</Text>
        </View>

        {/* V-- Ubah item.spots jadi item.category sesuai database MockAPI --V */}
        <View style={styles.infoRow}>
          <Camera color={theme.primary} size={14} />
          <Text style={[styles.infoText, { color: theme.primary, fontWeight: "bold" }]}>{item.category}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { borderRadius: 16, marginBottom: 16, flexDirection: "row", overflow: "hidden", borderWidth: 1, elevation: 5, minHeight: 120 },
  cardImage: { width: 110, height: "100%", minHeight: 120 },
  cardContent: { flex: 1, padding: 12, justifyContent: "center" },
  cardTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 8 },
  statsRow: { flexDirection: "row", alignItems: "center", marginBottom: 8, gap: 12 },
  statItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  statText: { fontSize: 12, fontWeight: "600" },
  infoRow: { flexDirection: "row", alignItems: "center", marginBottom: 6, gap: 6 },
  infoText: { fontSize: 13 },
});

export default ItemSmall;
