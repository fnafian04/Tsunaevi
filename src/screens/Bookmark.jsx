import React from "react";
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, MoreVertical } from "lucide-react-native";
import { DestinationList } from "../data/destinations";
import ItemBookmarkGrid from "../components/ItemBookmarkGrid";
import colors from "../../assets/theme/colors";

const theme = colors.light;

const Bookmark = () => {
  // Simulasi data yang "Tersimpan" (mengambil 6 data destinasi)
  const bookmarkedSpots = DestinationList.slice(0, 6);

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
      <FlatList
        data={bookmarkedSpots}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemBookmarkGrid item={item} />}
        numColumns={3}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderHeader} 
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
      />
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