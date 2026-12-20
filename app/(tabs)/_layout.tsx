import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HapticTab } from "@/components/haptic-tab";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Platform } from "react-native";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Platform.OS === "web" ? 12 : Math.max(insets.bottom, 8);
  const tabBarHeight = 56 + bottomPadding;

  return (
    <Tabs
      screenOptions={{
          tabBarActiveTintColor: "#E8D7B5",
          tabBarInactiveTintColor: "#718096",
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          paddingTop: 8,
          paddingBottom: bottomPadding,
          height: tabBarHeight,
          backgroundColor: "#0B1220",
          borderTopColor: "#26354A",
          borderTopWidth: 0.5,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color }) => <MaterialIcons size={24} name="home" color={color as string} /> }} />
      <Tabs.Screen name="timer" options={{ title: "Focus", tabBarIcon: ({ color }) => <MaterialIcons size={24} name="timer" color={color as string} /> }} />
      <Tabs.Screen name="notes" options={{ title: "Notes", tabBarIcon: ({ color }) => <MaterialIcons size={24} name="edit-note" color={color as string} /> }} />
      <Tabs.Screen name="library" options={{ title: "Library", tabBarIcon: ({ color }) => <MaterialIcons size={24} name="folder-open" color={color as string} /> }} />
    </Tabs>
  );
}
