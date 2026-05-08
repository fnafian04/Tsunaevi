import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import colors from "../../assets/theme/colors";

const theme = colors.light;

const SplashScreen = () => {
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animasi fade in logo
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Pindah ke Login setelah 2 detik
    setTimeout(() => {
      navigation.replace("Login");
    }, 2000);
  }, [fadeAnim, navigation]);

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, alignItems: "center" }}>
        <Image source={require("../../assets/images/icon.png")} style={styles.logoImage} />
        <Text style={styles.logo}>Tsunaevi</Text>
        <Text style={styles.tagline}>Aqua-Tourism Explorer</Text>
      </Animated.View>

      <View style={styles.infoContainer}>
        <Text style={styles.info}>Presented by</Text>
        <Text style={styles.infoBold}>Nafii</Text>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background, justifyContent: "center", alignItems: "center" },
  logoImage: { width: 80, height: 80, borderRadius: 20 },
  logo: { fontSize: 40, fontWeight: "900", color: theme.textMain, marginTop: 10 },
  tagline: { fontSize: 14, color: theme.textSub, fontStyle: "italic", marginTop: 5 },
  infoContainer: { position: "absolute", bottom: 40, alignItems: "center" },
  info: { fontSize: 12, color: theme.textSub },
  infoBold: { fontSize: 12, fontWeight: "bold", color: theme.textMain, marginTop: 2 },
});
