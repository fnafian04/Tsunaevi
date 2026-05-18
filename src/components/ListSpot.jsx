import axios from "axios";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { LocationList } from "../data/locations";
import ItemSmall from "./ItemSmall";
import ListHorizontal from "./ListHorizontal";

export default function ListSpot({ theme }) {
  // STATE u/ menyimpan filter lokasi yang dipilih
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [spotData, setSpotData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getSpots = async () => {
    try {
      const response = await axios.get("https://6a01753836fb6ad04de0f3f9.mockapi.io/spots");
      const spotsWithId = response.data.map((spot, index) => ({
        ...spot,
        id: (index + 1).toString(),
      }));
      setSpotData(spotsWithId);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getSpots();
    }, []),
  );

  // filter Data berdasarkan state
  const filteredData = selectedLocation === "all" ? spotData : spotData.filter((item) => item.city === LocationList.find((f) => f.id === selectedLocation)?.value);

  // memisahkan data u/ list horizontal (3 teratas)
  const horizontalData = spotData.slice(0, 3);
  const verticalData = filteredData;

  // fungsi merender tombol filter
  const renderLocationFilter = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        {
          backgroundColor: selectedLocation === item.id ? theme.primary : theme.card,
          borderColor: selectedLocation === item.id ? theme.primary : theme.border,
        },
      ]}
      onPress={() => setSelectedLocation(item.id)}
      activeOpacity={0.7}
    >
      <Text style={[styles.filterText, { color: selectedLocation === item.id ? "#ffffff" : theme.textMain }]}>{item.name}</Text>
    </TouchableOpacity>
  );

  const ListHeader = () => (
    <>
      {/* filter lokasi */}
      <View style={styles.filterContainer}>
        <FlatList data={LocationList} keyExtractor={(item) => item.id} renderItem={renderLocationFilter} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterListContent} />
      </View>

      {/* list Horizontal menggunakan props data */}
      <Text style={[styles.sectionTitle, { color: theme.textMain }]}>Spot Populer 🔥</Text>
      <View style={styles.horizontalWrapper}>
        <ListHorizontal data={horizontalData} />
      </View>

      {/* judul list Vertikal */}
      <Text style={[styles.sectionTitle, { color: theme.textMain, marginTop: 10 }]}>Semua Destinasi 🌊</Text>
    </>
  );

  return (
    // komponen utama menggunakan FlatList agar tidak ada VirtualizedList bersarang di dalam ScrollView
    loading ? (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    ) : (
      <FlatList
        data={verticalData}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={({ item }) => <ItemSmall item={item} theme={theme} />}
        ListHeaderComponent={<ListHeader />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      />
    )
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 30, // memberi ruang saat di scroll ke paling bawah
  },
  filterContainer: {
    marginBottom: 20,
  },
  filterListContent: {
    paddingVertical: 4,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },
  filterText: {
    fontSize: 13,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  horizontalWrapper: {
    marginBottom: 15,
    marginHorizontal: -20, // Menarik container agar list bisa di-scroll full ke ujung layar
    paddingLeft: 20,
  },
  verticalWrapper: {
    marginTop: 5,
  },
});
