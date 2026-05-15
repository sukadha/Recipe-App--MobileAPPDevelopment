import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFavorites } from "../../context/FavoritesContext";
import { useRouter } from "expo-router";

type RecipeCategory = "All" | "Breakfast" | "Lunch" | "Dinner" | "Veg" | "South Indian" | "North Indian" | "Snacks" | "Salads" | "Desserts";

interface Recipe {
  id: string;
  title: string;
  category: string[];
  time: string;
  type: string;
  image: string;
  isVeg: boolean;
  isVegan: boolean;
}

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { toggleFavorite, isFavorite, favoriteRecipes } = useFavorites();
  const router = useRouter();

  const recipes: Recipe[] = [
    // BREAKFAST - 5 Items
    {
      id: "1",
      title: "Fluffy Blueberry Pancakes",
      category: ["Breakfast", "Veg"],
      time: "15 mins",
      type: "BREAKFAST",
      image: "https://pinchofyum.com/tachyon/Taking-a-Bite-of-Blueberry-Pancakes.jpg?resize=1200%2C1800&zoom=1",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "2",
      title: "Oatmeal with Fresh Berries",
      category: ["Breakfast", "Veg", "Vegan"],
      time: "8 mins",
      type: "BREAKFAST",
      image: "https://media.post.rvohealth.io/wp-content/uploads/2024/06/oatmeal-bowl-blueberries-strawberries-breakfast-1200x628-facebook.jpg",
      isVeg: true,
      isVegan: true,
    },
    {
      id: "3",
      title: "Avocado Toast",
      category: ["Breakfast", "Veg"],
      time: "10 mins",
      type: "BREAKFAST",
      image: "https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=800",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "4",
      title: "Greek Yogurt Parfait",
      category: ["Breakfast", "Veg"],
      time: "5 mins",
      type: "BREAKFAST",
      image: "https://spicecravings.com/wp-content/uploads/2023/09/Greek-Yogurt-Parfait-Featured.jpg",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "5",
      title: "Chia Seed Pudding",
      category: ["Breakfast", "Veg", "Vegan"],
      time: "10 mins",
      type: "BREAKFAST",
      image: "https://www.eatingbirdfood.com/wp-content/uploads/2023/12/chia-pudding-hero-1077x1536.jpg",
      isVeg: true,
      isVegan: true,
    },

    // LUNCH - 5 Items
    {
      id: "6",
      title: "Quinoa Buddha Bowl",
      category: ["Lunch", "Veg", "Vegan", "Salads"],
      time: "25 mins",
      type: "LUNCH",
      image: "https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_680/https://www.myweekendkitchen.in/wp-content/uploads/2019/02/Vegan_Quinoa_buddha_bowl_with_avocado_dressing.png",
      isVeg: true,
      isVegan: true,
    },
    {
      id: "7",
      title: "Vegetable Stir Fry",
      category: ["Lunch", "Veg", "Vegan"],
      time: "15 mins",
      type: "LUNCH",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
      isVeg: true,
      isVegan: true,
    },
    {
      id: "8",
      title: "Vegetable Curry",
      category: ["Lunch", "Veg"],
      time: "30 mins",
      type: "LUNCH",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "9",
      title: "Margherita Pizza",
      category: ["Lunch", "Veg", "Snacks"],
      time: "20 mins",
      type: "LUNCH",
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "10",
      title: "Caprese Sandwich",
      category: ["Lunch", "Veg"],
      time: "10 mins",
      type: "LUNCH",
      image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=800",
      isVeg: true,
      isVegan: false,
    },

    // DINNER - 5 Items
    {
      id: "11",
      title: "Mushroom Risotto",
      category: ["Dinner", "Veg"],
      time: "35 mins",
      type: "DINNER",
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "12",
      title: "Stuffed Bell Peppers",
      category: ["Dinner", "Veg"],
      time: "40 mins",
      type: "DINNER",
      image: "https://www.chilipeppermadness.com/wp-content/uploads/2023/07/Stuffed-Peppers-Recipe1-1024x1536.jpg",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "13",
      title: "Eggplant Parmesan",
      category: ["Dinner", "Veg"],
      time: "40 mins",
      type: "DINNER",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "14",
      title: "Vegetable Lasagna",
      category: ["Dinner", "Veg"],
      time: "45 mins",
      type: "DINNER",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "15",
      title: "Paneer Butter Masala",
      category: ["Dinner", "Veg", "North Indian"],
      time: "30 mins",
      type: "DINNER",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6GMD_WH9sl6HjJ4CObB9Lim-51zBji9n5KA&s",
      isVeg: true,
      isVegan: false,
    },

    // VEG - 5 Items
    {
      id: "16",
      title: "Vegetable Spring Rolls",
      category: ["Veg", "Snacks"],
      time: "15 mins",
      type: "VEG",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5s7MaCj6oz65Ydk4LuUuuoZhlOThIS7VQtg&s",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "17",
      title: "Vegetable Samosa",
      category: ["Veg", "Snacks"],
      time: "25 mins",
      type: "VEG",
      image: "https://www.finedininglovers.com/sites/default/files/2026-02/vegetable-samosa.jpg",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "18",
      title: "Chana Masala",
      category: ["Veg", "Vegan", "North Indian"],
      time: "35 mins",
      type: "VEG",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
      isVeg: true,
      isVegan: true,
    },
    {
      id: "19",
      title: "Palak Paneer",
      category: ["Veg", "North Indian"],
      time: "30 mins",
      type: "VEG",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3ZGfuinWuNs8lejsNJ-elSAeL0F6atADyIg&s",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "20",
      title: "Aloo Gobi",
      category: ["Veg", "Vegan", "North Indian"],
      time: "30 mins",
      type: "VEG",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
      isVeg: true,
      isVegan: true,
    },

    // SOUTH INDIAN - 5 Items
    {
      id: "21",
      title: "Masala Dosa",
      category: ["South Indian", "Breakfast", "Veg"],
      time: "20 mins",
      type: "SOUTH INDIAN",
      image: "https://shop.sresthproducts.com/wp-content/uploads/2024/12/masala-dosa-1200x900.jpg",
      isVeg: true,
      isVegan: true,
    },
    {
      id: "22",
      title: "Idli with Sambhar",
      category: ["South Indian", "Breakfast", "Veg"],
      time: "15 mins",
      type: "SOUTH INDIAN",
      image: "https://i0.wp.com/www.chitrasfoodbook.com/wp-content/uploads/2016/05/south-indian-idli-sambar.jpg?w=1200&ssl=1",
      isVeg: true,
      isVegan: true,
    },
    {
      id: "23",
      title: "Medu Vada",
      category: ["South Indian", "Snacks", "Veg"],
      time: "25 mins",
      type: "SOUTH INDIAN",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbaqeRbG_S1cgllKzjLsTTYIklzBXMJbBeSA&s",
      isVeg: true,
      isVegan: true,
    },
    {
      id: "24",
      title: "Uttapam",
      category: ["South Indian", "Breakfast", "Veg"],
      time: "20 mins",
      type: "SOUTH INDIAN",
      image: "https://pipingpotcurry.com/wp-content/uploads/2026/01/Uttapam-Onion-Tomato-PipingPotCurry.jpg",
      isVeg: true,
      isVegan: true,
    },
    {
      id: "25",
      title: "Rasam Rice",
      category: ["South Indian", "Lunch", "Veg"],
      time: "25 mins",
      type: "SOUTH INDIAN",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
      isVeg: true,
      isVegan: true,
    },

    // NORTH INDIAN - 5 Items
    {
      id: "26",
      title: "Aloo Paratha",
      category: ["North Indian", "Breakfast", "Veg"],
      time: "25 mins",
      type: "NORTH INDIAN",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSArlckgC1fBe7iBZVZQw7oV2MsPeEED53z5g&s",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "27",
      title: "Chole Bhature",
      category: ["North Indian", "Lunch", "Veg"],
      time: "35 mins",
      type: "NORTH INDIAN",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyta2FEc05FPDkoHtzey9a8nmlgumGb7lDew&s",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "28",
      title: "Rajma Chawal",
      category: ["North Indian", "Lunch", "Veg"],
      time: "40 mins",
      type: "NORTH INDIAN",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9itaiPc8nM1_CprPv387wUWanz5GMzF8S4g&s",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "29",
      title: "Dal Makhani",
      category: ["North Indian", "Dinner", "Veg"],
      time: "45 mins",
      type: "NORTH INDIAN",
      image: "https://www.pureindianfoods.com/cdn/shop/articles/Dal-Makhani.webp?v=1774642368",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "30",
      title: "Paneer Tikka",
      category: ["North Indian", "Snacks", "Veg"],
      time: "25 mins",
      type: "NORTH INDIAN",
      image: "https://www.indianveggiedelight.com/wp-content/uploads/2021/08/air-fryer-paneer-tikka-featured.jpg",
      isVeg: true,
      isVegan: false,
    },

    // SNACKS - 5 Items
    {
      id: "31",
      title: "Sweet Potato Fries",
      category: ["Snacks", "Veg", "Vegan"],
      time: "20 mins",
      type: "SNACKS",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW8dJYTi74IIJtcleWSDM3a4wMBde-fMHL_w&s",
      isVeg: true,
      isVegan: true,
    },
    {
      id: "33",
      title: "Garlic Bread",
      category: ["Snacks", "Veg"],
      time: "10 mins",
      type: "SNACKS",
      image: "https://i1.wp.com/thetwincookingproject.net/wp-content/uploads/2020/05/Homemade-Dominos-Garlic-Bread_-scaled.jpg?fit=1707%2C2560&ssl=1",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "35",
      title: "Hummus with Pita",
      category: ["Snacks", "Veg", "Vegan"],
      time: "5 mins",
      type: "SNACKS",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvx9wqUI_S7NKw8iiGN8goVxboFT9UcJMUbQ&s",
      isVeg: true,
      isVegan: true,
    },

    // SALADS - 5 Items
    {
      id: "36",
      title: "Caesar Salad",
      category: ["Salads", "Veg"],
      time: "12 mins",
      type: "SALADS",
      image: "https://cdn.loveandlemons.com/wp-content/uploads/2024/12/caesar-salad-500x500.jpg",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "37",
      title: "Greek Salad",
      category: ["Salads", "Veg"],
      time: "10 mins",
      type: "SALADS",
      image: "https://www.simplyrecipes.com/thmb/0NrKQlJ691l6L9tZXpL06uOuWis=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Simply-Recipes-Easy-Greek-Salad-LEAD-2-4601eff771fd4de38f9722e8cafc897a.jpg",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "38",
      title: "Waldorf Salad",
      category: ["Salads", "Veg"],
      time: "15 mins",
      type: "SALADS",
      image: "https://www.tamingtwins.com/wp-content/uploads/2025/05/Waldorf-Salad-7.jpg",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "39",
      title: "Potato Salad",
      category: ["Salads", "Veg", "Vegan"],
      time: "20 mins",
      type: "SALADS",
      image: "https://www.allrecipes.com/thmb/VlNKh_ty-dSN9Kl0m3qkW-C3X1U=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/232864-potato-salad-VAT-008-4x3-7aa460185c7b45adbdf17c5a2425c3cc.jpg",
      isVeg: true,
      isVegan: true,
    },
    {
      id: "40",
      title: "Fruit Salad",
      category: ["Salads", "Veg", "Vegan"],
      time: "10 mins",
      type: "SALADS",
      image: "https://www.modernhoney.com/wp-content/uploads/2023/05/Fruit-Salad-10.jpg",
      isVeg: true,
      isVegan: true,
    },

    // DESSERTS - 5 Items
    {
      id: "41",
      title: "Gulab Jamun",
      category: ["Desserts", "Veg"],
      time: "20 mins",
      type: "DESSERTS",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTf9bdPkqtZb3UZDUAxgb48p7l9plswdrQ6w&s",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "42",
      title: "Rasgulla",
      category: ["Desserts", "Veg"],
      time: "25 mins",
      type: "DESSERTS",
      image: "https://cdn1.foodviva.com/static-content/food-images/desserts-sweets-recipes/rasgulla/rasgulla.jpg",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "43",
      title: "Chocolate Brownie",
      category: ["Desserts", "Veg"],
      time: "30 mins",
      type: "DESSERTS",
      image: "https://www.thecookingcollective.com.au/wp-content/uploads/2022/09/triple-chocolate-brownies-3.jpg",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "44",
      title: "Ice Cream",
      category: ["Desserts", "Veg"],
      time: "5 mins",
      type: "DESSERTS",
      image: "https://funcakes.com/content/uploads/2023/06/Ice-cream-recipe-960x960-c-default.jpg",
      isVeg: true,
      isVegan: false,
    },
    {
      id: "45",
      title: "Fruit Custard",
      category: ["Desserts", "Veg"],
      time: "15 mins",
      type: "DESSERTS",
      image: "https://delishbite.in/wp-content/uploads/2023/03/Blog_1-2.jpg",
      isVeg: true,
      isVegan: false,
    },
  ];

  const filteredRecipes = recipes.filter((recipe) => {
    if (searchQuery && !recipe.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (selectedCategory === "All") return recipe.isVeg === true;
    if (selectedCategory === "Veg") return recipe.isVeg === true;
    return recipe.category.includes(selectedCategory) && recipe.isVeg === true;
  });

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

  const handleViewRecipe = (recipeId: string) => {
    router.push({
      pathname: "/explore",
      params: { id: recipeId }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>FlavourBook</Text>
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="heart-outline" size={24} color="#FF6B6B" />
          <View style={styles.favoriteBadge}>
            <Text style={styles.favoriteCount}>{favoriteRecipes.length}</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search recipes..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      {/* Categories */}
      <View style={styles.categoriesWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
        >
          {(["All", "Breakfast", "Lunch", "Dinner", "Veg", "South Indian", "North Indian", "Snacks", "Salads", "Desserts"] as const).map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Results Count */}
      <View style={styles.resultsContainer}>
        <Text style={styles.resultsText}>{filteredRecipes.length} recipes found</Text>
      </View>

      {/* Recipes List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.recipesContainer}
      >
        {filteredRecipes.map((recipe) => (
          <View key={recipe.id} style={styles.recipeCard}>
            <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={() => toggleFavorite(recipe)}
            >
              <Ionicons
                name={isFavorite(recipe.id) ? "heart" : "heart-outline"}
                size={24}
                color={isFavorite(recipe.id) ? "#FF6B6B" : "#fff"}
              />
            </TouchableOpacity>
            <View style={styles.recipeOverlay}>
              <View style={[styles.recipeTypeBadge, { backgroundColor: getCategoryColor(recipe.type) }]}>
                <Text style={styles.recipeTypeText}>{recipe.type}</Text>
              </View>
              {recipe.isVeg && (
                <View style={styles.vegBadge}>
                  <Ionicons name="leaf-outline" size={12} color="#4CAF50" />
                  <Text style={styles.vegText}>Veg</Text>
                </View>
              )}
              {recipe.isVegan && (
                <View style={styles.veganBadge}>
                  <Ionicons name="leaf-outline" size={12} color="#4CAF50" />
                  <Text style={styles.veganText}>Vegan</Text>
                </View>
              )}
            </View>
            <View style={styles.recipeInfo}>
              <View style={styles.recipeHeader}>
                <Text style={styles.recipeTitle}>{recipe.title}</Text>
                <TouchableOpacity 
                  style={styles.viewRecipeBtn}
                  onPress={() => handleViewRecipe(recipe.id)}
                >
                  <Ionicons name="arrow-forward-circle" size={18} color="#2D6A4F" />
                  <Text style={styles.viewRecipeText}>View Recipe</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.recipeDetails}>
                <View style={styles.detailItem}>
                  <Ionicons name="time-outline" size={14} color="#999" />
                  <Text style={styles.detailText}>{recipe.time}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="restaurant-outline" size={14} color="#999" />
                  <Text style={styles.detailText}>{recipe.category[0]}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  logo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FF6B6B",
  },
  profileButton: {
    padding: 5,
    position: "relative",
  },
  favoriteBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#FF6B6B",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  favoriteCount: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 5,
    paddingHorizontal: 15,
    borderRadius: 12,
    height: 48,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  categoriesWrapper: {
    height: 60,
    marginTop: 10,
    marginBottom: 5,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 10,
    alignItems: "center",
  },
  categoryButton: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 30,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 5,
    elevation: 4,
    minWidth: 100,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#eee",
  },
  categoryButtonActive: {
    backgroundColor: "#FF6B6B",
    borderColor: "#FF6B6B",
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#555",
  },
  categoryTextActive: {
    color: "#fff",
  },
  resultsContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 5,
  },
  resultsText: {
    fontSize: 14,
    color: "#999",
    fontWeight: "500",
  },
  recipesContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 30,
    gap: 15,
  },
  recipeCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  recipeImage: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
  },
  favoriteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 20,
    padding: 8,
    zIndex: 1,
  },
  recipeOverlay: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  recipeTypeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  recipeTypeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.5,
  },
  vegBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  vegText: {
    fontSize: 10,
    color: "#4CAF50",
    fontWeight: "600",
  },
  veganBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  veganText: {
    fontSize: 10,
    color: "#4CAF50",
    fontWeight: "600",
  },
  recipeInfo: {
    padding: 12,
  },
  recipeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  recipeTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 1,
    marginRight: 10,
  },
  viewRecipeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  viewRecipeText: {
    fontSize: 13,
    color: "#2D6A4F",
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  recipeDetails: {
    flexDirection: "row",
    gap: 15,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  detailText: {
    fontSize: 12,
    color: "#999",
  },
});