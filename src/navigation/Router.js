import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator, TransitionPresets } from "@react-navigation/stack";
import { Bookmark as BookmarkIcon, Compass, Home as HomeIcon, User } from "lucide-react-native";
import colors from "../../assets/theme/colors";

import AddSpotForm from "../screens/AddSpotForm";
import Bookmark from "../screens/Bookmark";
import Discover from "../screens/Discover";
import EditSpotForm from "../screens/EditSpotForm";
import Home from "../screens/Home";
import Login from "../screens/Login";
import Profile from "../screens/Profile";
import Register from "../screens/Register";
import Search from "../screens/Search";
import SplashScreen from "../screens/SplashScreen";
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
          tabBarIcon: ({ color }) => <HomeIcon color={color} size={24} />,
        }}
      />
      <Tab.Screen
        name="Discover"
        component={Discover}
        options={{
          tabBarLabel: "Jelajahi", // Sudah diganti jadi Jelajahi
          tabBarIcon: ({ color }) => <Compass color={color} size={24} />,
        }}
      />
      <Tab.Screen
        name="Bookmark"
        component={Bookmark}
        options={{
          tabBarLabel: "Tersimpan",
          tabBarIcon: ({ color }) => <BookmarkIcon color={color} size={24} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarLabel: "Profil",
          tabBarIcon: ({ color }) => <User color={color} size={24} />,
        }}
      />
    </Tab.Navigator>
  );
}

const Router = () => {
  return (
    <Stack.Navigator initialRouteName="SplashScreen">
      <Stack.Screen name="SplashScreen" component={SplashScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
      <Stack.Screen name="Register" component={Register} options={{ headerShown: false }} />
      <Stack.Screen name="MainApp" component={MainApp} options={{ headerShown: false }} />
      <Stack.Screen
        name="SpotDetail"
        component={SpotDetail}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
      <Stack.Screen name="SearchPage" component={Search} options={{ headerShown: false, ...TransitionPresets.SlideFromRightIOS }} />
      <Stack.Screen name="AddSpot" component={AddSpotForm} options={{ headerShown: false, ...TransitionPresets.SlideFromRightIOS }} />
      <Stack.Screen
        name="EditSpot"
        component={EditSpotForm}
        options={{
          headerShown: false,
          animationEnabled: true,
          animationTypeForReplace: "pop",
          gestureEnabled: true,
          gestureDirection: "horizontal",
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />
    </Stack.Navigator>
  );
};

export default Router;
