import { Droplets, Search } from "lucide-react-native";
import { useState } from "react";
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "./assets/theme/colors";
import ListSpot from "./src/components/ListSpot";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const theme = isDarkMode ? colors.dark : colors.light;

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSearchPress = () => {
    
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.background} />

      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: theme.textSub }]}>Haii Nafii 🌊</Text>
          <Text style={[styles.title, { color: theme.textMain }]}>Tsunaevi</Text>
        </View>

        <TouchableOpacity
          onPress={toggleTheme}
          activeOpacity={0.7}
          style={[
            styles.iconContainer,
            {
              backgroundColor: theme.iconBg,
              shadowColor: theme.shadow,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.25,
              shadowRadius: 6,
              elevation: 5,
            },
          ]}
        >
          <Droplets color={theme.primary} size={28} />
        </TouchableOpacity>
      </View>

      <View style={styles.descContainer}>
        <Text style={[styles.descText, { color: theme.textSub }]}>Panduan eksklusif wisata akuarium & spot foto di Malang</Text>
      </View>

      <TouchableOpacity
        style={[
          styles.searchBar,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            shadowColor: theme.shadow,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 5,
            elevation: 3,
          },
        ]}
        onPress={handleSearchPress}
        activeOpacity={0.8}
      >
        <Search color={theme.textSub} size={20} />
        <Text style={[styles.searchText, { color: theme.textSub }]}>Temukan spot bawah air...</Text>
      </TouchableOpacity>

      <ListSpot theme={theme} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  greeting: {
    fontSize: 14,
    marginBottom: 4,
  },
  title: {
    fontSize: 30,
    fontWeight: "900",
  },
  iconContainer: {
    padding: 12,
    borderRadius: 16,
  },
  descContainer: {
    paddingHorizontal: 20,
    marginTop: 15,
  },
  descText: {
    fontSize: 14,
    lineHeight: 20,
    fontStyle: "italic",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 25,
    paddingHorizontal: 15,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  searchText: {
    marginLeft: 12,
    fontSize: 14,
  },
});
