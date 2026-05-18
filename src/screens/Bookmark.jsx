import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, MoreVertical } from "lucide-react-native";
import ItemBookmarkGrid from "../components/ItemBookmarkGrid";
import colors from "../../assets/theme/colors";
import axios from "axios";

const theme = colors.light;

const Bookmark = () => {
  const [bookmarkedSpots, setBookmarkedSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBookmarks();
  }, []);

  const getBookmarks = async () => {
    try {
      const response = await axios.get("https://6a01753836fb6ad04de0f3f9.mockapi.io/spots");
      const spotsWithId = response.data.map((spot, index) => ({
        ...spot,
        id: (index + 1).toString(),
      }));
      setBookmarkedSpots(spotsWithId.slice(0, 6));
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <TouchableOpacity style={styles.headerButton}>
        <ArrowLeft color={theme.textMain} size={22} />
      </TouchableOpacity>

      <Text style={styles.title}>Tersimpan</Text>

      <TouchableOpacity style={styles.headerButton}>
        <MoreVertical color={theme.textMain} size={22} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : (
        <FlatList
          data={bookmarkedSpots}
          keyExtractor={(item) => item.id?.toString()}
          renderItem={({ item }) => <ItemBookmarkGrid item={item} />}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
        />
      )}
    </SafeAreaView>
  );
};

export default Bookmark;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  headerContainer: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 15,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.textMain,
  },
  listContent: { paddingBottom: 20 },
  columnWrapper: { gap: 2 },
  headerButton: {
    padding: 5,
  },
});
