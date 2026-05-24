# Tugas Pertemuan Ke - 8
## Bab 8 : API INTEGRATION DENGAN MOCKAPI

| Kategori | Detail |
|----------|--------|
| **Nama / NIM** | Fadhli Ilham Nafi'an Yuswono / 2318001 |
| **Kelas** | A |
| **Nama Pengajar** | Muhammad Hilal (2318054) |
| **Asisten Lab** | John Rolanda Sabat (2418024) |
| **Judul (Sesuai Tema)** | Tsunaevi : Navigasi Destinasi Aqua-Tourism dan Galeri Visual Ikonik Kota Malang |

---

## 1.1 Langkah – Langkah Integrasi API MockAPI

### A. Ringkasan Perubahan (Bab 7 → Bab 8)

Pada Bab 7, aplikasi hanya menggunakan **Text Input Handling** dan static data. Bab 8 melakukan integrasi dengan **MockAPI** untuk menampilkan data destinasi dari API eksternal.

**File-file yang diubah:**
1. `src/components/ListSpot.jsx` - API integration untuk Home screen
2. `src/screens/Discover.jsx` - API integration dengan filtering
3. `src/screens/Bookmark.jsx` - API integration untuk bookmarked spots
4. `src/screens/Profile.jsx` - API integration untuk visit history
5. `dummy_data.json` - Data seeding (ditambah dari Bab 7)

---

## 1.2 Konsep Dasar MockAPI

**MockAPI** adalah layanan mock server untuk testing API tanpa backend asli.

**URL Base:** `https://6a01753836fb6ad04de0f3f9.mockapi.io`

**Endpoint:**
- GET `/spots` - Ambil semua spots
- POST `/spots` - Tambah spot baru
- PUT `/spots/:id` - Update spot
- DELETE `/spots/:id` - Hapus spot

**Format Data Spots:**
```json
{
  "id": "1",
  "title": "Batu Secret Zoo",
  "city": "Batu",
  "category": "Akuarium",
  "content": "Fasilitas yang disediakan sangat lengkap...",
  "image": "https://images.unsplash.com/...",
  "rating": 4.8,
  "viewers": 12500
}
```

---

## 1.3 Detail Perubahan File

### 1. src/components/ListSpot.jsx (BARU - API Integration)

**Fungsi:** Menampilkan horizontal list spots di Home screen dengan data dari MockAPI

**Source Code:**

```javascript
import axios from "axios";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { LocationList } from "../data/locations";
import ItemSmall from "./ItemSmall";
import ListHorizontal from "./ListHorizontal";

export default function ListSpot({ theme }) {
  // STATE untuk menyimpan filter lokasi yang dipilih
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [spotData, setSpotData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getSpots = async () => {
    try {
      const response = await axios.get("https://6a01753836fb6ad04de0f3f9.mockapi.io/spots");
      const spotsWithId = response.data.map((spot, index) => ({
        ...spot,
        id: (index + 1).toString(),
      }));
      setSpotData(spotsWithId);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getSpots();
    }, []),
  );

  // Filter data berdasarkan state
  const filteredData = 
    selectedLocation === "all" 
      ? spotData 
      : spotData.filter((item) => 
          item.city === LocationList.find((f) => f.id === selectedLocation)?.value
        );

  // Pisahkan data untuk list horizontal (3 teratas)
  const horizontalData = spotData.slice(0, 3);
  const verticalData = filteredData;

  // Render tombol filter
  const renderLocationFilter = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        {
          backgroundColor: selectedLocation === item.id ? theme.primary : theme.card,
          borderColor: selectedLocation === item.id ? theme.primary : theme.border,
        },
      ]}
      onPress={() => setSelectedLocation(item.id)}
    >
      <Text style={[styles.filterText, { color: selectedLocation === item.id ? "#fff" : theme.textMain }]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return (
    <View>
      <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
        <ListHorizontal data={horizontalData} />
      </View>

      <View style={{ paddingHorizontal: 20 }}>
        <Text style={[styles.sectionTitle, { color: theme.textMain }]}>Rekomendasi Terbaru</Text>
      </View>

      <FlatList
        data={verticalData}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={({ item }) => <ItemSmall item={item} theme={theme} />}
        scrollEnabled={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
      />

      <View style={{ paddingHorizontal: 20, marginVertical: 20 }}>
        <FlatList
          data={LocationList}
          keyExtractor={(item) => item.id?.toString()}
          renderItem={renderLocationFilter}
          scrollEnabled={false}
          numColumns={2}
          columnWrapperStyle={{ gap: 10, marginBottom: 10 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
  },
  filterText: {
    fontSize: 12,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 15,
  },
});
```

**Penjelasan:**
- Import `axios` untuk HTTP requests
- Fetch data dari MockAPI endpoint `/spots`
- State: `spotData`, `selectedLocation`, `loading`
- Hook `useFocusEffect` untuk fetch ulang saat screen focused
- Filter spots berdasarkan lokasi
- Show 3 spots pertama di horizontal list
- Show filtered spots di vertical list
- Render location filter buttons

---

### 2. src/screens/Discover.jsx (PERUBAHAN - API Integration)

**Sebelumnya (Bab 7):** Tidak ada, atau menggunakan static data

**Sekarang (Bab 8):**

```javascript
import axios from "axios";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import colors from "../../assets/theme/colors";
import ItemGrid from "../components/ItemGrid";
import SearchBar from "../components/SearchBar";
import { supabase } from "../libs/supabase";

const theme = colors.light;

const Discover = ({ navigation }) => {
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchPhrase, setSearchPhrase] = useState("");

  useFocusEffect(
    useCallback(() => {
      fetchSpots();
    }, []),
  );

  const fetchSpots = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://6a01753836fb6ad04de0f3f9.mockapi.io/spots");
      
      const spotsWithId = response.data.map((spot, index) => ({
        ...spot,
        id: (index + 1).toString(),
      }));
      
      setSpots(spotsWithId);
    } catch (error) {
      console.error("Error fetching spots:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter spots berdasarkan search
  const filteredSpots = searchPhrase
    ? spots.filter(
        (spot) =>
          spot.title.toLowerCase().includes(searchPhrase.toLowerCase()) ||
          spot.city.toLowerCase().includes(searchPhrase.toLowerCase()),
      )
    : spots;

  const handleRefresh = async () => {
    await fetchSpots();
  };

  return (
    <View style={styles.container}>
      <SearchBar searchPhrase={searchPhrase} setSearchPhrase={setSearchPhrase} />

      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredSpots}
          keyExtractor={(item) => item.id?.toString()}
          renderItem={({ item }) => (
            <ItemGrid
              item={item}
              onPress={() => navigation.navigate("SpotDetail", { spot: item })}
            />
          )}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          onRefresh={handleRefresh}
          refreshing={loading}
        />
      )}
    </View>
  );
};

export default Discover;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    paddingTop: 10,
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  columnWrapper: {
    gap: 2,
  },
});
```

**Perubahan kunci:**
- ✅ Import `axios`
- ✅ Fetch dari MockAPI `/spots`
- ✅ Filter berdasarkan search phrase
- ✅ Refresh on pull-down
- ✅ Map response data dengan ID

---

### 3. src/screens/Bookmark.jsx (PERUBAHAN - API Integration)

**Konsep:** Menampilkan 6 spots pertama dari API (sebagai simulated "bookmarks")

```javascript
import axios from "axios";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../../assets/theme/colors";
import ItemBookmarkGrid from "../components/ItemBookmarkGrid";
import { ArrowLeft, MoreVertical } from "lucide-react-native";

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
      
      // Ambil 6 spots pertama sebagai bookmarks
      const bookmarks = response.data.slice(0, 6).map((spot, index) => ({
        ...spot,
        id: (index + 1).toString(),
      }));
      
      setBookmarkedSpots(bookmarks);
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
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.textMain,
  },
  listContent: { paddingBottom: 20 },
  columnWrapper: { gap: 2 },
});
```

**Perubahan kunci:**
- ✅ Fetch dari MockAPI
- ✅ Slice 6 spots pertama
- ✅ Display dalam 3-column grid
- ✅ Loading state

---

### 4. src/screens/Profile.jsx (PERUBAHAN - API Integration)

**Konsep:** Menampilkan visit history (semua spots dari API) di profile

```javascript
import axios from "axios";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../../assets/theme/colors";
import ItemGrid from "../components/ItemGrid";
import { ProfileData } from "../data/profiledata";
import { Image } from "expo-image";
import { Plus, Settings, Menu } from "lucide-react-native";
import { Pressable } from "react-native";

const theme = colors.light;

const formatNumber = (number) => {
  if (!number) return "0";
  if (number >= 1000000000) return (number / 1000000000).toFixed(1).replace(/\.0$/, "") + "B";
  if (number >= 1000000) return (number / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  if (number >= 1000) return (number / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return number.toString();
};

const Profile = ({ navigation }) => {
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHistory();
  }, []);

  const getHistory = async () => {
    try {
      const response = await axios.get("https://6a01753836fb6ad04de0f3f9.mockapi.io/spots");
      
      const spots = response.data.map((spot, index) => ({
        ...spot,
        id: (index + 1).toString(),
      }));
      
      setHistoryData(spots);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const renderHeader = () => (
    <View style={styles.headerWrapper}>
      {/* Top Bar: Username & Icons */}
      <View style={styles.topBar}>
        <Text style={styles.username}>{ProfileData.username}</Text>
        <View style={styles.topBarIcons}>
          <TouchableOpacity>
            <Settings color={theme.textMain} size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={{ marginLeft: 15 }}>
            <Menu color={theme.textMain} size={24} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Profile Section: Foto & Stats */}
      <View style={styles.profileSection}>
        <Image 
          style={styles.avatar} 
          source={ProfileData.profilePict} 
          contentFit="cover" 
          transition={200} 
        />
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{ProfileData.blogPosted}</Text>
            <Text style={styles.statLabel}>Ulasan</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{formatNumber(ProfileData.follower)}</Text>
            <Text style={styles.statLabel}>Pengikut</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{formatNumber(ProfileData.following)}</Text>
            <Text style={styles.statLabel}>Diikuti</Text>
          </View>
        </View>
      </View>

      {/* Bio */}
      <View style={styles.bioSection}>
        <Text style={styles.name}>{ProfileData.name}</Text>
        <Text style={styles.bio}>
          Sea Enthusiast 🌊{"\n"}Bergabung sejak {ProfileData.createdAt}
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.buttonPrimary} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Edit Profil</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonPrimary} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Bagikan Profil</Text>
        </TouchableOpacity>
      </View>

      {/* Grid Title */}
      <View style={styles.gridHeader}>
        <Text style={styles.gridTitle}>Riwayat Kunjungan</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : (
        <>
          <FlatList
            data={historyData}
            keyExtractor={(item) => item.id?.toString()}
            renderItem={({ item }) => <ItemGrid item={item} />}
            numColumns={3}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={renderHeader}
            contentContainerStyle={styles.listContent}
            columnWrapperStyle={styles.columnWrapper}
          />
          <Pressable 
            style={styles.floatingButton}
            onPress={() => navigation.navigate("AddSpot")}
          >
            <Plus color="#FFFFFF" size={24} />
          </Pressable>
        </>
      )}
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  headerWrapper: { backgroundColor: theme.background },
  topBar: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    paddingHorizontal: 15, 
    paddingTop: 10, 
    paddingBottom: 15 
  },
  username: { fontSize: 20, fontWeight: "bold", color: theme.textMain },
  topBarIcons: { flexDirection: "row", alignItems: "center" },
  profileSection: { 
    flexDirection: "row", 
    alignItems: "center", 
    paddingHorizontal: 15, 
    marginBottom: 10 
  },
  avatar: { width: 80, height: 80, borderRadius: 40, borderWidth: 1, borderColor: theme.border },
  statsContainer: { 
    flex: 1, 
    flexDirection: "row", 
    justifyContent: "space-evenly", 
    marginLeft: 15 
  },
  statItem: { alignItems: "center" },
  statNumber: { fontSize: 18, fontWeight: "bold", color: theme.textMain },
  statLabel: { fontSize: 13, color: theme.textMain },
  bioSection: { paddingHorizontal: 15, marginBottom: 15 },
  name: { fontSize: 14, fontWeight: "bold", color: theme.textMain, marginBottom: 2 },
  bio: { fontSize: 14, color: theme.textMain, lineHeight: 20 },
  actionButtons: { 
    flexDirection: "row", 
    paddingHorizontal: 15, 
    gap: 8, 
    marginBottom: 20 
  },
  buttonPrimary: { 
    flex: 1, 
    backgroundColor: theme.border, 
    paddingVertical: 8, 
    borderRadius: 8, 
    alignItems: "center" 
  },
  buttonText: { 
    fontSize: 14, 
    fontWeight: "600", 
    color: theme.textMain 
  },
  gridHeader: { 
    borderTopWidth: 1, 
    borderTopColor: theme.border, 
    paddingVertical: 10, 
    alignItems: "center" 
  },
  gridTitle: { 
    fontSize: 14, 
    fontWeight: "bold", 
    color: theme.textMain 
  },
  listContent: { paddingBottom: 20 },
  columnWrapper: { gap: 2 },
  floatingButton: {
    backgroundColor: theme.primary,
    padding: 15,
    position: "absolute",
    bottom: 20,
    right: 20,
    borderRadius: 30,
    elevation: 5,
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
```

**Perubahan kunci:**
- ✅ Fetch dari MockAPI
- ✅ Display semua spots sebagai visit history
- ✅ Profile stats (dari ProfileData)
- ✅ Floating button untuk add spot

---

### 5. dummy_data.json (DITAMBAH)

**Data source untuk seeding database di Bab 9** (tetapi di Bab 8 masih menggunakan MockAPI)

```json
[
  {
    "title": "Batu Secret Zoo",
    "city": "Batu",
    "category": "Akuarium",
    "content": "Fasilitas yang disediakan sangat lengkap, mulai dari lorong kaca raksasa...",
    "image": "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=500&auto=format&fit=crop",
    "rating": 4.8,
    "viewers": 12500
  },
  // ... 16 spots lainnya
]
```

---

## 1.4 Data Flow Bab 8

```
App Startup
    ↓
Main Navigation
    ├─ Home
    │  └─ ListSpot
    │     └─ axios.get("/spots") → filter by location
    │
    ├─ Discover
    │  └─ axios.get("/spots") → filter by search
    │
    ├─ Bookmark
    │  └─ axios.get("/spots") → take first 6
    │
    └─ Profile
       └─ axios.get("/spots") → display all as history
```

---

## 1.5 HTTP Request Pattern (Bab 8)

**Standar pattern untuk semua API calls:**

```javascript
// 1. Fetch
const fetchData = async () => {
  try {
    setLoading(true);
    const response = await axios.get("https://6a01753836fb6ad04de0f3f9.mockapi.io/spots");
    
    // 2. Transform
    const transformedData = response.data.map((item, index) => ({
      ...item,
      id: (index + 1).toString(),
    }));
    
    // 3. Set state
    setData(transformedData);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

// 4. Trigger
useFocusEffect(
  useCallback(() => {
    fetchData();
  }, []),
);
```

---

## 1.6 Analisa

**Keunggulan MockAPI dibanding Static Data:**

1. **Data Dinamis** - Data bisa berubah tanpa hard-code
2. **Simulasi Real API** - Prepare untuk real backend di masa depan
3. **Reusable** - Sama endpoint bisa dipakai di multiple screens
4. **Easily Scalable** - Tambah endpoint baru dengan mudah

**Challenge Bab 8:**

1. **ID Mapping** - MockAPI tidak provide ID konsisten, perlu manual mapping
2. **Error Handling** - Network error, timeout, etc
3. **Loading State** - Need proper loading indicators
4. **Performance** - Banyak API calls setiap focus screen

---

## 1.7 Hasil Tampilan

### Screenshots:
1. Home Screen - ListSpot dengan horizontal scroll
2. Home Screen - Location filter buttons
3. Discover Screen - Grid dengan search
4. Bookmark Screen - 6 spots
5. Profile Screen - Visit history grid
6. API Response logs di console

*[Insert screenshots here]*

---

## B. Commit Comparison (Bab 7 → Bab 8)

**GitHub Repository:** https://github.com/fnafian04/Tsunaevi

**Branch:** `bab-8` (current) vs `bab-7` (previous)

**Files changed:** 5 files
- 1 file baru: `dummy_data.json`
- 4 files modified: `ListSpot.jsx`, `Discover.jsx`, `Bookmark.jsx`, `Profile.jsx`

**Perubahan statistik:**
- Lines added: ~400
- Lines removed: ~50
- Net change: +350 lines
- New import: `axios`

**Key Changes:**
- ✅ Add `import axios` di 4 files
- ✅ Add `useFocusEffect` untuk refetch on focus
- ✅ Add error handling try-catch
- ✅ Add loading states
- ✅ Transform MockAPI response (ID mapping)
- ✅ Filter & slice data sesuai kebutuhan

---

## C. Kesimpulan

Bab 8 berhasil mengintegrasikan aplikasi Tsunaevi dengan MockAPI, sehingga semua screen dapat menampilkan data dinamis dari API eksternal. Aplikasi sekarang siap untuk migrasi ke real backend (Supabase) di Bab 9.

**Status: ✅ COMPLETE**

---

*Laporan Bab 8 - API Integration dengan MockAPI*
*Tsunaevi: Navigasi Destinasi Aqua-Tourism*
*Semester 6 - Praktikum Mobile Development*
