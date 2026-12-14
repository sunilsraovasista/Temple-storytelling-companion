import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/theme";

export default function TabLayout() {
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: COLORS.saffron,
    tabBarInactiveTintColor: COLORS.muted,
    tabBarStyle: { backgroundColor: COLORS.card, borderTopColor: COLORS.line, height: 68, paddingTop: 8, paddingBottom: 9 },
    tabBarLabelStyle: { fontSize: 11, fontWeight: "600" }
  }}>
    <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({color,size}) => <Ionicons name="home-outline" color={color} size={size}/> }} />
    <Tabs.Screen name="explore" options={{ title: "Explore", tabBarIcon: ({color,size}) => <Ionicons name="compass-outline" color={color} size={size}/> }} />
    <Tabs.Screen name="saved" options={{ title: "Saved", tabBarIcon: ({color,size}) => <Ionicons name="bookmark-outline" color={color} size={size}/> }} />
    <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: ({color,size}) => <Ionicons name="person-outline" color={color} size={size}/> }} />
  </Tabs>;
}