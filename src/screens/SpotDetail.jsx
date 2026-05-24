import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { ArrowLeft, Bookmark, Edit, Heart, MapPin, MessageCircle, MoreVertical, Share2, Star, Trash, Users } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Alert, Animated, Dimensions, Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../../assets/theme/colors";
import { formatNumber } from "../../utils/formatNumber";
import { supabase } from "../libs/supabase";

const theme = colors.light;
const { width } = Dimensions.get("window");

const SpotDetail = ({ route }) => {
  const { spot } = route.params;
  const navigation = useNavigation();

  const [selectedSpot, setSelectedSpot] = useState(spot || null);
  const [loading, setLoading] = useState(!spot);
  const [menuVisible, setMenuVisible] = useState(false);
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

  useEffect(() => {
    // Data sudah ada dari params, loading selesai
    if (spot) {
      setLoading(false);
    }
  }, [spot]);

  const handleDelete = () => {
    Alert.alert("Hapus Spot", "Yakin mau menghapus destinasi ini dari Tsunaevi?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          try {
            setLoading(true);
            const { error } = await supabase.from("spots").delete().eq("id", selectedSpot.id);

            if (error) throw error;

            Alert.alert("Sukses", "Spot berhasil dihapus");
            navigation.navigate("MainApp", { screen: "Discover" });
          } catch (error) {
            console.error(error);
            Alert.alert("Error", "Gagal menghapus spot: " + error.message);
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  // Tampilkan loading saat API sedang mengambil data
  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  // Jika data tidak ditemukan
  if (!selectedSpot) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <TouchableOpacity style={styles.iconCircle} onPress={() => navigation.goBack()}>
          <ArrowLeft color={theme.textMain} size={22} />
        </TouchableOpacity>
        <View style={{ justifyContent: "center", alignItems: "center", gap: 10 }}>
          <Text style={{ fontSize: 16, color: theme.textSub, fontWeight: "600" }}>Data tidak ditemukan</Text>
          <TouchableOpacity style={{ paddingHorizontal: 16, paddingVertical: 10, backgroundColor: theme.primary, borderRadius: 8 }} onPress={() => navigation.goBack()}>
            <Text style={{ color: "#ffffff", fontWeight: "bold" }}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header animated */}
      <Animated.View style={[styles.headerAbsolute, { transform: [{ translateY: headerY }] }]}>
        <TouchableOpacity style={styles.iconCircle} onPress={() => navigation.goBack()}>
          <ArrowLeft color={theme.textMain} size={22} />
        </TouchableOpacity>
        <View style={{ flexDirection: "row", gap: 10 }}>
          <TouchableOpacity style={styles.iconCircle}>
            <Share2 color={theme.textMain} size={22} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconCircle} onPress={() => setMenuVisible(true)}>
            <MoreVertical color={theme.textMain} size={22} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Animated ScrollView */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
        scrollEventThrottle={16}
      >
        <Image style={styles.imageHeader} source={{ uri: selectedSpot.image }} contentFit="cover" transition={300} />

        <View style={styles.contentContainer}>
          <Text style={styles.title}>{selectedSpot.title}</Text>
          <View style={styles.locationRow}>
            <MapPin color={theme.primary} size={16} />
            <Text style={styles.locationText}>{selectedSpot.city}</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Star color="#FBBF24" fill="#FBBF24" size={20} />
              <View>
                <Text style={styles.statValue}>{selectedSpot.rating}</Text>
                <Text style={styles.statLabel}>Rating</Text>
              </View>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Users color={theme.primary} size={20} />
              <View>
                <Text style={styles.statValue}>{formatNumber(selectedSpot.viewers)}</Text>
                <Text style={styles.statLabel}>Pengunjung</Text>
              </View>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Tentang Spot Ini</Text>
          <Text style={styles.description}>{selectedSpot.content}</Text>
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

      {/* Modal Menu Edit & Delete */}
      <Modal animationType="fade" transparent={true} visible={menuVisible} onRequestClose={() => setMenuVisible(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setMenuVisible(false)}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate("EditSpot", { spot: selectedSpot });
              }}
            >
              <Edit color={theme.textMain} size={20} />
              <Text style={styles.menuText}>Edit Spot</Text>
            </TouchableOpacity>
            <View style={styles.menuDivider} />
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setMenuVisible(false);
                handleDelete();
              }}
            >
              <Trash color="#EF4444" size={20} />
              <Text style={[styles.menuText, { color: "#EF4444" }]}>Hapus Spot</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default SpotDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  headerAbsolute: { position: "absolute", top: 40, left: 20, right: 20, zIndex: 10, flexDirection: "row", justifyContent: "space-between" },
  iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.8)", justifyContent: "center", alignItems: "center" },
  imageHeader: { width: width, height: width * 1.1 },
  contentContainer: { paddingHorizontal: 20, paddingTop: 20, backgroundColor: theme.background, borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30, minHeight: 400 },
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
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.2)", justifyContent: "flex-start", alignItems: "flex-end" },
  modalContent: {
    backgroundColor: theme.card,
    marginTop: 90,
    marginRight: 20,
    borderRadius: 12,
    padding: 8,
    width: 160,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: theme.border,
  },
  menuItem: { flexDirection: "row", alignItems: "center", padding: 12, gap: 12 },
  menuText: { fontSize: 14, fontWeight: "bold", color: theme.textMain },
  menuDivider: { height: 1, backgroundColor: theme.border, marginHorizontal: 8 },
});
