import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFavorites } from "../../context/FavoritesContext";
import { useRouter } from "expo-router";

export default function SavedScreen() {
  const { favoriteRecipes, toggleFavorite } = useFavorites();
  const router = useRouter();

  const getCategoryColor = (type: string): string => {
    switch (type) {
      case "BREAKFAST": return "#FF9800";
      case "LUNCH": return "#4CAF50";
      case "DINNER": return "#FF5722";
      case "VEG": return "#8BC34A";
      case "SOUTH INDIAN": return "#9C27B0";
      case "NORTH INDIAN": return "#3F51B5";
      case "SNACKS": return "#FFC107";
      case "SALADS": return "#8BC34A";
      case "DESSERTS": return "#E91E63";
      default: return "#FF6B6B";
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f0" />

      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="menu-outline" size={26} color="#333" />
        <Text style={styles.logo}>FlavourBook</Text>
        <Ionicons name="heart" size={26} color="#2D6A4F" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>

        {/* My Favourites Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.pageTitle}>My Favourites</Text>
          {favoriteRecipes.length > 0 && (
            <Text style={styles.countText}>{favoriteRecipes.length} saved recipes</Text>
          )}
        </View>

        {/* Empty State Card */}
        {favoriteRecipes.length === 0 && (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconCircle}>
              <Ionicons name="heart-outline" size={40} color="#2D6A4F" />
            </View>
            <Text style={styles.emptyTitle}>No favourites yet. Start exploring!</Text>
            <Text style={styles.emptySubtitle}>
              Save your favorite recipes here for quick access any time.
            </Text>
            <TouchableOpacity
              style={styles.findButton}
              onPress={() => router.push("/")}
            >
              <Ionicons name="compass-outline" size={18} color="#fff" />
              <Text style={styles.findButtonText}>FIND RECIPES</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Gesture Preview Label */}
        {favoriteRecipes.length > 0 && (
          <Text style={styles.gestureLabel}>SAVED RECIPES</Text>
        )}
        {favoriteRecipes.length === 0 && (
          <Text style={styles.gestureLabel}>GESTURE PREVIEW</Text>
        )}

        {/* Recipe Cards */}
        <View style={styles.listContainer}>
          {favoriteRecipes.map((recipe) => (
            <View key={recipe.id} style={styles.recipeRow}>
              {/* Image */}
              <Image source={{ uri: recipe.image }} style={styles.recipeImage} />

              {/* Info */}
              <View style={styles.recipeInfo}>
                <Text style={styles.recipeTitle} numberOfLines={1}>
                  {recipe.title}
                </Text>
                <View style={styles.metaRow}>
                  <View style={styles.metaItem}>
                    <Ionicons name="time-outline" size={12} color="#888" />
                    <Text style={styles.metaText}>{recipe.time}</Text>
                  </View>
                  <View style={[styles.typeBadge, { backgroundColor: getCategoryColor(recipe.type) }]}>
                    <Text style={styles.typeBadgeText}>{recipe.type}</Text>
                  </View>
                </View>
                <TouchableOpacity>
                  <Text style={styles.continueText}>VIEW RECIPE →</Text>
                </TouchableOpacity>
              </View>

              {/* Remove Button */}
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => toggleFavorite(recipe)}
              >
                <Ionicons name="trash-outline" size={22} color="#fff" />
                <Text style={styles.removeText}>REMOVE</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f0",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  logo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
  },
  titleContainer: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222",
  },
  countText: {
    fontSize: 13,
    color: "#999",
    marginTop: 2,
  },
  emptyCard: {
    marginHorizontal: 20,
    backgroundColor: "#eeeee8",
    borderRadius: 16,
    padding: 30,
    alignItems: "center",
    marginBottom: 24,
  },
  emptyIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
    textAlign: "center",
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 20,
  },
  findButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2D6A4F",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 30,
    gap: 8,
  },
  findButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 1,
  },
  gestureLabel: {
    paddingHorizontal: 20,
    fontSize: 11,
    fontWeight: "700",
    color: "#aaa",
    letterSpacing: 1,
    marginBottom: 12,
  },
  listContainer: {
    paddingHorizontal: 20,
    gap: 14,
  },
  recipeRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 14,
    overflow: "hidden",
    alignItems: "stretch",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  recipeImage: {
    width: 85,
    height: 90,
    resizeMode: "cover",
  },
  recipeInfo: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: "space-between",
  },
  recipeTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  metaText: {
    fontSize: 12,
    color: "#888",
  },
  typeBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 5,
  },
  typeBadgeText: {
    fontSize: 8,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.3,
  },
  continueText: {
    fontSize: 11,
    color: "#2D6A4F",
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  removeButton: {
    backgroundColor: "#C0392B",
    width: 72,
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  removeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});