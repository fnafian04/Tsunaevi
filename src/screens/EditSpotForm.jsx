import { useNavigation } from "@react-navigation/native";
import { ArrowLeft } from "lucide-react-native";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../../assets/theme/colors";
import { supabase } from "../libs/supabase";

const theme = colors.light;

const EditSpotForm = ({ route }) => {
  const { spot } = route.params;
  const spotId = spot?.id;
  const navigation = useNavigation();

  const [loading, setLoading] = useState(false);
  const [spotData, setSpotData] = useState({ title: "", content: "", category: {} });
  const [image, setImage] = useState("");

  const dataCategory = [
    { id: 1, name: "Akuarium" },
    { id: 2, name: "Pantai" },
    { id: 3, name: "Waterpark" },
    { id: 4, name: "Konservasi" },
    { id: 5, name: "Restoran" },
    { id: 6, name: "Edukasi" },
  ];

  const handleChange = (key, value) => {
    setSpotData({ ...spotData, [key]: value });
  };

  // V-- Populate form dari spot data yang dikirim --V
  useEffect(() => {
    if (spot) {
      try {
        // Cari ID kategori berdasarkan nama kategori dari spot data
        const catMatch = dataCategory.find((c) => c.name === spot.category);
        setSpotData({
          title: spot.title || "",
          content: spot.content || "",
          category: catMatch ? { id: catMatch.id, name: catMatch.name } : {},
        });
        setImage(spot.image || "");
      } catch (error) {
        console.error("Error loading spot data:", error);
      }
    }
  }, [spot]);

  // V-- Mengirim data yang sudah diedit (PUT) ke Supabase --V
  const handleUpdate = async () => {
    if (!spotId) {
      alert("Error: Spot ID tidak ditemukan!");
      return;
    }

    if (!spotData.title || !spotData.content || !image) {
      alert("Mohon isi semua field!");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from("spots")
        .update({
          title: spotData.title,
          content: spotData.content,
          image: image,
          category: spotData.category.name || "Umum",
        })
        .eq("id", spotId);

      if (error) throw error;

      alert("Spot berhasil diperbarui!");
      setLoading(false);
      navigation.goBack(); // Balik ke halaman detail
    } catch (error) {
      console.error(error);
      alert("Gagal memperbarui spot: " + error.message);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <ArrowLeft color={theme.textMain} size={24} />
        </Pressable>
        <Text style={styles.title}>Edit Spot Wisata</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 10, gap: 15 }}>
        <View style={textinput.borderDashed}>
          <TextInput placeholder="Nama Destinasi" value={spotData.title} onChangeText={(text) => handleChange("title", text)} placeholderTextColor={theme.textSub} style={textinput.title} />
        </View>

        <View style={[textinput.borderDashed, { minHeight: 150 }]}>
          <TextInput placeholder="Tulis ulasan atau deskripsi tempat ini..." value={spotData.content} onChangeText={(text) => handleChange("content", text)} placeholderTextColor={theme.textSub} multiline style={textinput.content} />
        </View>

        <View style={textinput.borderDashed}>
          <TextInput placeholder="Link / URL Gambar" value={image} onChangeText={setImage} placeholderTextColor={theme.textSub} style={textinput.content} />
        </View>

        <View style={textinput.borderDashed}>
          <Text style={category.title}>Kategori</Text>
          <View style={category.container}>
            {dataCategory.map((item, index) => {
              const isSelected = item.id === spotData.category.id;
              return (
                <Pressable
                  key={index}
                  onPress={() => handleChange("category", { id: item.id, name: item.name })}
                  style={[category.item, { backgroundColor: isSelected ? theme.primary : theme.card, borderColor: isSelected ? theme.primary : theme.border }]}
                >
                  <Text style={[category.name, { color: isSelected ? "#fff" : theme.textSub }]}>{item.name}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Pressable style={({ pressed }) => [styles.button, { opacity: pressed ? 0.8 : 1 }]} onPress={handleUpdate}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonLabel}>Update Spot</Text>}
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default EditSpotForm;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  header: { paddingHorizontal: 20, flexDirection: "row", justifyContent: "space-between", alignItems: "center", height: 52, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: theme.border },
  title: { fontSize: 16, fontWeight: "bold", color: theme.textMain },
  bottomBar: { backgroundColor: theme.background, paddingHorizontal: 20, paddingVertical: 15, borderTopWidth: 1, borderTopColor: theme.border },
  button: { paddingVertical: 12, backgroundColor: theme.primary, borderRadius: 12, alignItems: "center" },
  buttonLabel: { fontSize: 16, fontWeight: "bold", color: "#fff" },
});

const textinput = StyleSheet.create({
  borderDashed: { borderStyle: "dashed", borderWidth: 1, borderRadius: 10, padding: 15, borderColor: theme.border, backgroundColor: theme.card },
  title: { fontSize: 16, fontWeight: "bold", color: theme.textMain, padding: 0 },
  content: { fontSize: 14, color: theme.textMain, padding: 0, textAlignVertical: "top" },
});

const category = StyleSheet.create({
  title: { fontSize: 14, fontWeight: "600", color: theme.textMain },
  container: { flexWrap: "wrap", flexDirection: "row", gap: 10, marginTop: 10 },
  item: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  name: { fontSize: 12, fontWeight: "bold" },
});
