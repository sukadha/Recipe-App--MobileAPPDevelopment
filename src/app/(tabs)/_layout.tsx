import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useFavorites } from "../../context/FavoritesContext";
import { View, Text } from "react-native";

export default function TabLayout() {
  const { favoriteRecipes } = useFavorites();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#FF6B6B",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 1,
          borderTopColor: "#eee",
          height: 60,
          paddingBottom: 8,
          paddingTop: 1,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Discover",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Saved",
          tabBarIcon: ({ color, size, focused }) => (
            <View style={{ position: "relative" }}>
              <Ionicons
                name={focused ? "heart" : "heart-outline"}
                size={size}
                color={focused ? "#FF6B6B" : "#999"}
              />
              {favoriteRecipes.length > 0 && (
                <View style={{
                  position: "absolute",
                  top: -4,
                  right: -6,
                  backgroundColor: "#FF6B6B",
                  borderRadius: 8,
                  minWidth: 14,
                  height: 14,
                  justifyContent: "center",
                  alignItems: "center",
                  paddingHorizontal: 2,
                }}>
                  <Text style={{ color: "#FF6B6B", fontSize: 8, fontWeight: "bold" }}>
                    {favoriteRecipes.length}
                  </Text>
                </View>
              )}
            </View>
          ),
          tabBarActiveTintColor: "#FF6B6B",
          tabBarItemStyle: {
            backgroundColor: undefined,
          },
          tabBarLabel: ({ focused, color }) => (
            <Text style={{
              fontSize: 10,
              color: focused ? "#2D6A4F" : "#999",
              fontWeight: focused ? "700" : "400",
            }}>
              Saved
            </Text>
          ),
        }}
      />
    </Tabs>
  );
}