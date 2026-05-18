import { useFocusEffect, useNavigation } from "@react-navigation/native";
import axios from "axios";
import { Droplets, Search, Sparkles } from "lucide-react-native";
import { useCallback, useRef, useState } from "react";
import { ActivityIndicator, Animated, Pressable, RefreshControl, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../../assets/theme/colors";
import ItemGrid from "../components/ItemGrid";

const theme = colors.light;

const Discover = () => {
  const navigation = useNavigation();
  // Setup scroll animation
  const scrollY = useRef(new Animated.Value(0)).current;

  const diffClampY = Animated.diffClamp(scrollY, 0, 100);

  const [spotData, setSpotData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const getSpots = async () => {
    try {
      const response = await axios.get("https://6a01753836fb6ad04de0f3f9.mockapi.io/spots");
      // Gunakan index sebagai ID unik
      const spotsWithId = response.data.map((spot, index) => ({
        ...spot,
        id: (index + 1).toString(),
      }));
      setSpotData(spotsWithId);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  // Biar bisa di-swipe ke bawah buat refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      getSpots();
      setRefreshing(false);
    }, 1000);
  }, []);

  // Biar data selalu update tiap buka halaman ini
  useFocusEffect(
    useCallback(() => {
      getSpots();
    }, []),
  );

  const headerY = diffClampY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -100],
    extrapolate: "clamp",
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header animated */}
      <Animated.View style={[styles.headerContainer, { transform: [{ translateY: headerY }] }]}>
        {/* Bungkus dengan Pressable agar bisa diklik */}
        <Pressable onPress={() => navigation.navigate("SearchPage")} style={{ width: "100%" }}>
          <View style={[styles.bar, { borderColor: theme.primary + "33" }]}>
            <Search size={18} color={theme.textSub} />
            <Text style={styles.placeholder}>Cari...</Text>
          </View>
        </Pressable>
        {/* Efek sea biarkan seperti semula */}

        <View style={styles.seaEffects}>
          <Sparkles size={14} color={theme.primary + "55"} />
          <View style={styles.dotSeparator} />
          <Droplets size={14} color={theme.primary + "66"} />
          <View style={styles.dotSeparator} />
          <Sparkles size={12} color={theme.primary + "33"} />
        </View>
      </Animated.View>

      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : (
        <Animated.FlatList
          data={spotData} // <--- Ganti jadi state API
          keyExtractor={(item, index) => (item?.id ? item.id.toString() : index.toString())}
          renderItem={({ item }) => <ItemGrid item={item} />}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
          scrollEventThrottle={16}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
      )}
    </SafeAreaView>
  );
};

export default Discover;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  headerContainer: {
    position: "absolute", // Melayang di atas
    top: 30, // SafeArea offset
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: theme.background,
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 20,
    alignItems: "center",
  },
  bar: {
    flexDirection: "row",
    padding: 12,
    gap: 10,
    alignItems: "center",
    backgroundColor: theme.card,
    borderRadius: 16,
    borderWidth: 1.5,
    width: "100%",
  },
  placeholder: { fontSize: 14, color: theme.textSub },
  listContent: {
    paddingTop: 130, // Jangan ketutup header
    paddingBottom: 20,
  },
  columnWrapper: { gap: 2 },
  seaEffects: { flexDirection: "row", alignItems: "center", marginTop: 15, gap: 8 },
  dotSeparator: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: theme.primary + "22" },
});
