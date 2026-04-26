import React from "react";
import { StyleSheet, Text, View, TouchableOpacity, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Settings, Menu } from "lucide-react-native";
import { Image } from "expo-image";
import { ProfileData } from "../data/profiledata";
import { DestinationList } from "../data/destinations";
import ItemGrid from "../components/ItemGrid";
import colors from "../../assets/theme/colors";

const theme = colors.light;

const formatNumber = (number) => {
  if (!number) return "0";
  if (number >= 1000000000) return (number / 1000000000).toFixed(1).replace(/\.0$/, "") + "B";
  if (number >= 1000000) return (number / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  if (number >= 1000) return (number / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return number.toString();
};

const Profile = () => {
  const historyData = DestinationList.slice(1);

  const renderHeader = () => (
    <View style={styles.headerWrapper}>
      {/* Top Bar: Username & Icons */}
      <View style={styles.topBar}>
        <Text style={styles.username}>{ProfileData.username}</Text>
        <View style={styles.topBarIcons}>
          <TouchableOpacity><Settings color={theme.textMain} size={24} /></TouchableOpacity>
          <TouchableOpacity style={{ marginLeft: 15 }}><Menu color={theme.textMain} size={24} /></TouchableOpacity>
        </View>
      </View>

      {/* Profil Section: Foto di Kiri, Stats di Kanan */}
      <View style={styles.profileSection}>
        <Image style={styles.avatar} source={ProfileData.profilePict} contentFit="cover" transition={200} />
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{ProfileData.blogPosted}</Text>
            <Text style={styles.statLabel}>Ulasan</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{formatNumber(ProfileData.follower)}</Text>
            <Text style={styles.statLabel}>Pengikut</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{formatNumber(ProfileData.following)}</Text>
            <Text style={styles.statLabel}>Diikuti</Text>
          </View>
        </View>
      </View>

      {/* Bio / Info Singkat */}
      <View style={styles.bioSection}>
        <Text style={styles.name}>{ProfileData.name}</Text>
        <Text style={styles.bio}>Sea Enthusiast 🌊{"\n"}Bergabung sejak {ProfileData.createdAt}</Text>
      </View>

      {/* Action Buttons: Edit & Share */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.buttonPrimary} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Edit Profil</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonPrimary} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Bagikan Profil</Text>
        </TouchableOpacity>
      </View>

      {/* Title untuk Grid */}
      <View style={styles.gridHeader}>
        <Text style={styles.gridTitle}>Riwayat Kunjungan</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={historyData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemGrid item={item} />}
        numColumns={3}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderHeader} // Memanggil desain profil di atas grid
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
      />
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  headerWrapper: { backgroundColor: theme.background },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 15, paddingTop: 10, paddingBottom: 15 },
  username: { fontSize: 20, fontWeight: "bold", color: theme.textMain },
  topBarIcons: { flexDirection: "row", alignItems: "center" },
  profileSection: { flexDirection: "row", alignItems: "center", paddingHorizontal: 15, marginBottom: 10 },
  avatar: { width: 80, height: 80, borderRadius: 40, borderWidth: 1, borderColor: theme.border },
  statsContainer: { flex: 1, flexDirection: "row", justifyContent: "space-evenly", marginLeft: 15 },
  statItem: { alignItems: "center" },
  statNumber: { fontSize: 18, fontWeight: "bold", color: theme.textMain },
  statLabel: { fontSize: 13, color: theme.textMain },
  bioSection: { paddingHorizontal: 15, marginBottom: 15 },
  name: { fontSize: 14, fontWeight: "bold", color: theme.textMain, marginBottom: 2 },
  bio: { fontSize: 14, color: theme.textMain, lineHeight: 20 },
  actionButtons: { flexDirection: "row", paddingHorizontal: 15, gap: 8, marginBottom: 20 },
  buttonPrimary: { flex: 1, backgroundColor: theme.border, paddingVertical: 8, borderRadius: 8, alignItems: "center" },
  buttonText: { fontSize: 14, fontWeight: "600", color: theme.textMain },
  gridHeader: { borderTopWidth: 1, borderTopColor: theme.border, paddingVertical: 10, alignItems: "center" },
  gridTitle: { fontSize: 14, fontWeight: "bold", color: theme.textMain },
  listContent: { paddingBottom: 20 },
  columnWrapper: { gap: 2 },
});