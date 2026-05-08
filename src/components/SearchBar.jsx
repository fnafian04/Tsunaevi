import { useNavigation } from "@react-navigation/native";
import { ArrowLeft, Search, X } from "lucide-react-native";
import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, TextInput, View } from "react-native";
import colors from "../../assets/theme/colors";

const theme = colors.light;

const SearchBar = ({ searchPhrase, setSearchPhrase }) => {
  const navigation = useNavigation();
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: 1,
      duration: 400,
      useNativeDriver: false, // Wajib false karena kita menganimasi 'gap'
    }).start();
  }, [animation]);

  return (
    <Animated.View style={[styles.container, { gap: animation.interpolate({ inputRange: [0, 1], outputRange: [0, 12] }) }]}>
      <Animated.View style={{ transform: [{ scale: animation.interpolate({ inputRange: [0, 0.8, 1], outputRange: [0, 1.2, 1] }) }] }}>
        <Pressable onPress={() => navigation.goBack()} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
          <ArrowLeft color={theme.textMain} size={24} />
        </Pressable>
      </Animated.View>

      <View style={styles.bar}>
        <Search size={18} color={searchPhrase ? theme.textMain : theme.textSub} />
        <TextInput style={styles.textinput} placeholder="Cari..." placeholderTextColor={theme.textSub} value={searchPhrase} onChangeText={setSearchPhrase} autoFocus={true} />
        {searchPhrase !== "" && (
          <Pressable onPress={() => setSearchPhrase("")} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
            <X size={18} color={theme.textMain} />
          </Pressable>
        )}
      </View>
    </Animated.View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: { flexDirection: "row", justifyContent: "flex-start", alignItems: "center", width: "100%" },
  bar: { flexDirection: "row", padding: 10, gap: 10, alignItems: "center", backgroundColor: theme.card, borderRadius: 12, borderWidth: 1, borderColor: theme.border, flex: 1 },
  textinput: { fontSize: 14, color: theme.textMain, flex: 1, padding: 0 },
});
