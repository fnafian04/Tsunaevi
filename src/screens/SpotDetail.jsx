import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { ArrowLeft, Bookmark, Heart, MapPin, MessageCircle, Share2, Star, Users } from "lucide-react-native";
import { useRef, useState } from "react";
import { Animated, Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../../assets/theme/colors";
import { DestinationList } from "../data/destinations";

const theme = colors.light;
const { width } = Dimensions.get("window");

const SpotDetail = ({ route }) => {
  const navigation = useNavigation();
  const { spotId } = route.params;
  const spot = DestinationList.find((item) => item.id === spotId);

  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const scrollY = useRef(new Animated.Value(0)).current;

  const diffClampY = Animated.diffClamp(scrollY, 0, 80);

  const headerY = diffClampY.interpolate({
    inputRange: [0, 80],
    outputRange: [0, -100],
  });

  const bottomBarY = diffClampY.interpolate({
    inputRange: [0, 80],
    outputRange: [0, 100],
  });

  if (!spot) return null;

  return (
    <View style={styles.container}>
      {/* Header animated */}
      <Animated.View style={[styles.headerAbsolute, { transform: [{ translateY: headerY }] }]}>
        <TouchableOpacity style={styles.iconCircle} onPress={() => navigation.goBack()}>
          <ArrowLeft color={theme.textMain} size={22} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconCircle}>
          <Share2 color={theme.textMain} size={22} />
        </TouchableOpacity>
      </Animated.View>

      {/* Animated ScrollView */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
        scrollEventThrottle={16}
      >
        <Image style={styles.imageHeader} source={spot.image} contentFit="cover" transition={300} />

        <View style={styles.contentContainer}>
          <Text style={styles.title}>{spot.title}</Text>
          <View style={styles.locationRow}>
            <MapPin color={theme.primary} size={16} />
            <Text style={styles.locationText}>{spot.city}</Text>
          </View>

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

          <Text style={styles.sectionTitle}>Tentang Spot Ini</Text>
          {/* Long text for scroll test */}
          <Text style={styles.description}>
            Jelajahi keindahan tersembunyi dan pesona bawah air di {spot.title}. Destinasi yang terletak di kawasan {spot.city} ini menawarkan pengalaman visual yang luar biasa, sangat cocok untuk diabadikan dalam galeri Tsunaevi Anda.
            Siapkan kamera terbaikmu! 🌊✨
            {"\n\n"}
            Fasilitas yang disediakan sangat lengkap, mulai dari lorong kaca raksasa yang memungkinkan Anda melihat hiu dan pari manta berenang bebas di atas kepala, hingga area edukasi interaktif untuk anak-anak. Terdapat juga restoran
            dengan pemandangan langsung ke dalam akuarium utama, memberikan pengalaman bersantap yang tidak akan terlupakan.
            {"\n\n"}
            Jangan lupa untuk mencoba wahana interaktif di mana Anda bisa menyentuh bintang laut dan berbagai biota laut dangkal lainnya di bawah pengawasan ahli.
          </Text>
        </View>
      </Animated.ScrollView>

      {/* Bottom bar animated */}
      <Animated.View style={[styles.bottomBar, { transform: [{ translateY: bottomBarY }] }]}>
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
      </Animated.View>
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
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: theme.background,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  actionLeft: { flexDirection: "row", gap: 20 },
  actionBtn: { padding: 5 },
});
