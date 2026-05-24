import { useNavigation } from "@react-navigation/native";
import { Eye, EyeOff } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View, Alert, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../../assets/theme/colors";
import { supabase } from "../libs/supabase";

const theme = colors.light;

const Register = () => {
  const navigation = useNavigation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [isSignupDisabled, setSignupDisabled] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setSignupDisabled(!(name.trim() && email.trim() && password.trim() && confirmPassword.trim()));
  }, [name, email, password, confirmPassword]);

  const handleRegister = async () => {
    let errorMessage = "";

    if (password !== confirmPassword) {
      errorMessage = "Password dan konfirmasi password tidak cocok.";
    } else if (password.length < 8) {
      errorMessage = "Panjang kata sandi harus minimal 8 karakter.";
    } else {
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).+$/;
      if (!passwordRegex.test(password)) {
        errorMessage = "Password harus mengandung kombinasi huruf dan angka.";
      }
    }

    if (errorMessage) {
      Alert.alert("Error", errorMessage);
      return;
    }

    setLoading(true);
    try {
      const { data: authData, error: signUpError } = await supabase.auth.signUp(
        { email, password }
      );
      if (signUpError) throw signUpError;

      const { error: insertError } = await supabase.from("users").upsert({
        id: authData.user.id,
        full_name: name,
        email: email,
        photo_url: `https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=2680&q=80`,
        followers_count: 0,
        following_count: 0,
        total_post: 0,
        created_at: new Date().toISOString(),
      });

      if (insertError) {
        console.error("Insert error:", insertError);
        throw insertError;
      }

      console.log("User added!");

      setLoading(false);
      Alert.alert("Sukses", "Registrasi berhasil! Silakan login.");
      navigation.navigate("Login");
    } catch (error) {
      setLoading(false);
      console.log("Registration Error:", error);
      Alert.alert("Error", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView contentContainerStyle={styles.inner} showsVerticalScrollIndicator={false}>
            <View>
              <Text style={styles.header}>Daftar Akun 🐠</Text>
              <Text style={styles.caption}>Bergabunglah untuk menyimpan spot favoritmu!</Text>

              <View style={styles.form}>
                <View>
                  <Text style={styles.label}>Nama Lengkap</Text>
                  <View style={styles.inputContainer}>
                    <TextInput style={styles.input} placeholder="Masukkan nama" placeholderTextColor={theme.textSub} value={name} onChangeText={setName} />
                  </View>
                </View>

                <View>
                  <Text style={styles.label}>Email</Text>
                  <View style={styles.inputContainer}>
                    <TextInput style={styles.input} placeholder="Masukkan email" placeholderTextColor={theme.textSub} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
                  </View>
                </View>

                <View>
                  <Text style={styles.label}>Password</Text>
                  <View style={styles.inputContainer}>
                    <TextInput style={styles.input} placeholder="Buat password" placeholderTextColor={theme.textSub} value={password} onChangeText={setPassword} secureTextEntry={!passwordVisible} />
                    <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>{passwordVisible ? <Eye color={theme.textSub} size={20} /> : <EyeOff color={theme.textSub} size={20} />}</TouchableOpacity>
                  </View>
                </View>

                <View>
                  <Text style={styles.label}>Konfirmasi Password</Text>
                  <View style={styles.inputContainer}>
                    <TextInput style={styles.input} placeholder="Ulangi password" placeholderTextColor={theme.textSub} value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry={!confirmPasswordVisible} />
                    <TouchableOpacity onPress={() => setConfirmPasswordVisible(!confirmPasswordVisible)}>{confirmPasswordVisible ? <Eye color={theme.textSub} size={20} /> : <EyeOff color={theme.textSub} size={20} />}</TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.bottomSection}>
              <TouchableOpacity style={[styles.btnPrimary, { backgroundColor: isSignupDisabled ? theme.border : theme.primary }]} onPress={handleRegister} disabled={isSignupDisabled || loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>DAFTAR</Text>}
              </TouchableOpacity>
              <View style={styles.registerRow}>
                <Text style={styles.registerText}>Sudah punya akun? </Text>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                  <Text style={styles.registerLink}>Log in</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  inner: { flexGrow: 1, padding: 24, justifyContent: "space-between" },
  header: { fontSize: 28, fontWeight: "900", color: theme.textMain },
  caption: { fontSize: 14, color: theme.textSub, marginTop: 8, marginBottom: 30, lineHeight: 22 },
  form: { gap: 20 },
  label: { fontSize: 14, fontWeight: "600", color: theme.textMain, marginBottom: 8 },
  inputContainer: { flexDirection: "row", alignItems: "center", backgroundColor: theme.card, borderWidth: 1, borderColor: theme.border, borderRadius: 12, paddingHorizontal: 15, height: 50 },
  input: { flex: 1, color: theme.textMain, fontSize: 14 },
  bottomSection: { gap: 15, marginTop: 40 },
  btnPrimary: { height: 50, borderRadius: 12, justifyContent: "center", alignItems: "center" },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  registerRow: { flexDirection: "row", justifyContent: "center" },
  registerText: { color: theme.textSub, fontSize: 14 },
  registerLink: { color: theme.primary, fontSize: 14, fontWeight: "bold" },
});