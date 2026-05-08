import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../../assets/theme/colors";
import SearchBar from "../components/SearchBar";

const theme = colors.light;

const Search = () => {
  const [searchPhrase, setSearchPhrase] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <SearchBar searchPhrase={searchPhrase} setSearchPhrase={setSearchPhrase} />
      </View>
    </SafeAreaView>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  header: { paddingHorizontal: 20, paddingTop: 15, paddingBottom: 10, backgroundColor: theme.background },
});
