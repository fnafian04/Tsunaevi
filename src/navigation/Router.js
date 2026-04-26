import React from "react";
import { createStackNavigator, TransitionPresets } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home as HomeIcon, Compass, Bookmark as BookmarkIcon, User } from "lucide-react-native";
import colors from "../../assets/theme/colors";

// Import Screens Bab 4
import Home from "../screens/Home";
import Discover from "../screens/Discover";
import Bookmark from "../screens/Bookmark";
import Profile from "../screens/Profile";
import SpotDetail from "../screens/SpotDetail";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MainApp() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.light.primary,
        tabBarInactiveTintColor: colors.light.textSub,
        tabBarStyle: { 
          backgroundColor: colors.light.background,
          borderTopColor: colors.light.border,
          height: 72, // Sedikit lebih tinggi untuk ruang gerak
          paddingTop: 6, // Padding atas dikurangi biar ikon lebih naik
          paddingBottom: 18, // Padding bawah ditambah buat ngangkat teks dari home line
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "600",
          marginTop: 0, // Hilangkan margin biar lebih nempel ke ikon (simetris)
        },
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={Home} 
        options={{ 
          tabBarLabel: "Beranda",
          tabBarIcon: ({ color }) => <HomeIcon color={color} size={24} /> 
        }} 
      />
      <Tab.Screen 
        name="Discover" 
        component={Discover} 
        options={{ 
          tabBarLabel: "Jelajahi", // Sudah diganti jadi Jelajahi
          tabBarIcon: ({ color }) => <Compass color={color} size={24} /> 
        }} 
      />
      <Tab.Screen 
        name="Bookmark" 
        component={Bookmark} 
        options={{ 
          tabBarLabel: "Tersimpan",
          tabBarIcon: ({ color }) => <BookmarkIcon color={color} size={24} /> 
        }} 
      />
      <Tab.Screen 
        name="Profile" 
        component={Profile} 
        options={{ 
          tabBarLabel: "Profil",
          tabBarIcon: ({ color }) => <User color={color} size={24} /> 
        }} 
      />
    </Tab.Navigator>
  );
}

const Router = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MainApp" component={MainApp} options={{ headerShown: false }} />
      <Stack.Screen 
        name="SpotDetail" 
        component={SpotDetail} 
        options={{ 
          headerShown: false, 
          ...TransitionPresets.SlideFromRightIOS
        }} 
      />
    </Stack.Navigator>
  );
};

export default Router;