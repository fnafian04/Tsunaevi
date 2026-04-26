import React, { useState } from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, Heart, MessageCircle, Bookmark, Share2, MapPin, Star, Users } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import colors from "../../assets/theme/colors";
import { DestinationList } from "../data/destinations";

const theme = colors.light;
const { width } = Dimensions.get("window");

const SpotDetail = ({ route }) => {
  const navigation = useNavigation();
  const { spotId } = route.params;
  const spot = DestinationList.find((item) => item.id === spotId);

  // State untuk tombol interaksi ala IG
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  if (!spot) return null;

  return (
    <View style={styles.container}>
      {/* Tombol Back Melayang */}
      <View style={styles.headerAbsolute}>
        <TouchableOpacity style={styles.iconCircle} onPress={() => navigation.goBack()}>
          <ArrowLeft color={theme.textMain} size={22} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconCircle}>
          <Share2 color={theme.textMain} size={22} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Gambar Full Width */}
        <Image style={styles.imageHeader} source={spot.image} contentFit="cover" transition={300} />

        <View style={styles.contentContainer}>
          {/* Judul & Lokasi */}
          <Text style={styles.title}>{spot.title}</Text>
          <View style={styles.locationRow}>
            <MapPin color={theme.primary} size={16} />
            <Text style={styles.locationText}>{spot.city}</Text>
          </View>

          {/* Stats (Rating & Views) */}
          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Star color="#FBBF24" fill="#FBBF24" size={20} />
              <View>
                <Text style={styles.statValue}>{spot.rating}</Text>
                <Text style={styles.statLabel}>Rating</Text>
              </View>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Users color={theme.primary} size={20} />
              <View>
                <Text style={styles.statValue}>{spot.viewers}</Text>
                <Text style={styles.statLabel}>Pengunjung</Text>
              </View>
            </View>
          </View>

          {/* Deskripsi */}
          <Text style={styles.sectionTitle}>Tentang Spot Ini</Text>
          <Text style={styles.description}>
            Jelajahi keindahan tersembunyi dan pesona bawah air di {spot.title}. 
            Destinasi yang terletak di kawasan {spot.city} ini menawarkan pengalaman visual yang luar biasa, 
            sangat cocok untuk diabadikan dalam galeri Tsunaevi Anda. Siapkan kamera terbaikmu! 🌊✨
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Action Bar (Like, Comment, Bookmark) */}
      <View style={styles.bottomBar}>
        <View style={styles.actionLeft}>
          <TouchableOpacity onPress={() => setIsLiked(!isLiked)} style={styles.actionBtn}>
            <Heart color={isLiked ? "#EF4444" : theme.textMain} fill={isLiked ? "#EF4444" : "transparent"} size={26} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <MessageCircle color={theme.textMain} size={26} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => setIsBookmarked(!isBookmarked)} style={styles.actionBtn}>
          <Bookmark color={isBookmarked ? theme.primary : theme.textMain} fill={isBookmarked ? theme.primary : "transparent"} size={26} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SpotDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  headerAbsolute: { position: "absolute", top: 40, left: 20, right: 20, zIndex: 10, flexDirection: "row", justifyContent: "space-between" },
  iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.8)", justifyContent: "center", alignItems: "center" },
  imageHeader: { width: width, height: width * 1.1 },
  contentContainer: { paddingHorizontal: 20, paddingTop: 20, backgroundColor: theme.background, borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30 },
  title: { fontSize: 26, fontWeight: "900", color: theme.textMain, marginBottom: 8 },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 20 },
  locationText: { fontSize: 15, color: theme.textSub, fontWeight: "600" },
  statsContainer: { flexDirection: "row", backgroundColor: theme.card, borderRadius: 16, padding: 15, marginBottom: 25, borderWidth: 1, borderColor: theme.border },
  statBox: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 },
  statDivider: { width: 1, backgroundColor: theme.border },
  statValue: { fontSize: 16, fontWeight: "bold", color: theme.textMain },
  statLabel: { fontSize: 12, color: theme.textSub },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: theme.textMain, marginBottom: 10 },
  description: { fontSize: 15, lineHeight: 24, color: theme.textSub, textAlign: "justify" },
  bottomBar: { position: "absolute", bottom: 0, left: 0, right: 0, flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 15, backgroundColor: theme.background, borderTopWidth: 1, borderTopColor: theme.border },
  actionLeft: { flexDirection: "row", gap: 20 },
  actionBtn: { padding: 5 },
});