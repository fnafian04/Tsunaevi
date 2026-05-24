import { useNavigation } from "@react-navigation/native";
import { Eye, EyeOff } from "lucide-react-native";
import { useEffect, useState } from "react";
import { ActivityIndicator, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../../assets/theme/colors";
import { supabase } from "../libs/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";

const theme = colors.light;

const Login = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoginDisabled, setLoginDisabled] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoginDisabled(!(email.trim() && password.trim()));
  }, [email, password]);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });
      if (error) {
        if(error.message === "Invalid login credentials"){
          Alert.alert("Error", "Email atau Password salah");
        } else {
          Alert.alert("Error", error.message);
        }
        setLoading(false);
        return;
      }
      const currentTime = new Date().getTime();
      await AsyncStorage.setItem('userData', JSON.stringify({
        token: data.session.access_token,
        expires: currentTime + data.session.expires_in * 1000,
      }));
  
      setLoading(false);
      navigation.replace("MainApp"); // Pindah ke menu utama
    } catch(error) {
      console.log(error);
      Alert.alert("Error", error.message);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <View>
            <Text style={styles.header}>Selamat Datang 🌊</Text>
            <Text style={styles.caption}>Masuk untuk mulai menjelajahi keindahan aqua-tourism.</Text>

            <View style={styles.form}>
              <View>
                <Text style={styles.label}>Email</Text>
                <View style={styles.inputContainer}>
                  <TextInput style={styles.input} placeholder="Masukkan email" placeholderTextColor={theme.textSub} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
                </View>
              </View>

              <View>
                <Text style={styles.label}>Password</Text>
                <View style={styles.inputContainer}>
                  <TextInput style={styles.input} placeholder="Masukkan password" placeholderTextColor={theme.textSub} value={password} onChangeText={setPassword} secureTextEntry={!passwordVisible} />
                  <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>{passwordVisible ? <Eye color={theme.textSub} size={20} /> : <EyeOff color={theme.textSub} size={20} />}</TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.bottomSection}>
            <TouchableOpacity style={[styles.btnPrimary, { backgroundColor: isLoginDisabled ? theme.border : theme.primary }]} onPress={handleLogin} disabled={isLoginDisabled || loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>LOG IN</Text>}
            </TouchableOpacity>

            <View style={styles.registerRow}>
              <Text style={styles.registerText}>Belum punya akun? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                <Text style={styles.registerLink}>Daftar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  inner: { flex: 1, padding: 24, justifyContent: "space-between" },
  header: { fontSize: 28, fontWeight: "900", color: theme.textMain },
  caption: { fontSize: 14, color: theme.textSub, marginTop: 8, marginBottom: 30, lineHeight: 22 },
  form: { gap: 20 },
  label: { fontSize: 14, fontWeight: "600", color: theme.textMain, marginBottom: 8 },
  inputContainer: { flexDirection: "row", alignItems: "center", backgroundColor: theme.card, borderWidth: 1, borderColor: theme.border, borderRadius: 12, paddingHorizontal: 15, height: 50 },
  input: { flex: 1, color: theme.textMain, fontSize: 14 },
  bottomSection: { gap: 15 },
  btnPrimary: { height: 50, borderRadius: 12, justifyContent: "center", alignItems: "center" },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  registerRow: { flexDirection: "row", justifyContent: "center" },
  registerText: { color: theme.textSub, fontSize: 14 },
  registerLink: { color: theme.primary, fontSize: 14, fontWeight: "bold" },
});