import React from "react";
import { StyleSheet, Text, View, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search, Sparkles, Droplets } from "lucide-react-native";
import { DestinationList } from "../data/destinations";
import ItemGrid from "../components/ItemGrid";
import colors from "../../assets/theme/colors";

const theme = colors.light;

const Discover = () => {
  const renderHeader = () => (
    <View style={styles.headerContainer}>

      <View style={[styles.bar, { borderColor: theme.primary + "33" }]}>
        <Search size={18} color={theme.textSub} />
        <Text style={styles.placeholder}>Cari</Text>
      </View>

      <View style={styles.seaEffects}>
        <Sparkles size={14} color={theme.primary + "55"} />
        <View style={styles.dotSeparator} />
        <Droplets size={14} color={theme.primary + "66"} />
        <View style={styles.dotSeparator} />
        <Sparkles size={12} color={theme.primary + "33"} />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={DestinationList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemGrid item={item} />}
        numColumns={3} // 3 Kolom
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
      />
    </SafeAreaView>
  );
};

export default Discover;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  headerContainer: {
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
  listContent: { paddingBottom: 20 },
  columnWrapper: { gap: 2 },
  seaEffects: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
    gap: 8,
  },
  dotSeparator: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: theme.primary + "22",
  },
});