import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useFavorites } from "../../context/FavoritesContext";
import { useState, useRef, useEffect } from "react";

interface RecipeDetail {
  id: string;
  title: string;
  category: string[];
  time: string;
  type: string;
  image: string;
  isVeg: boolean;
  isVegan: boolean;
  servings?: number;
  difficulty?: string;
  ingredients?: { name: string; amount: string; color: string }[];
  instructions?: string[];
}

// Full recipe database with details
const recipeDatabase: Record<string, RecipeDetail> = {
  "1": {
    id: "1", title: "Fluffy Blueberry Pancakes", category: ["Breakfast", "Veg"],
    time: "15 mins", type: "BREAKFAST",
    image: "https://pinchofyum.com/tachyon/Taking-a-Bite-of-Blueberry-Pancakes.jpg?resize=1200%2C1800&zoom=1",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Easy",
    ingredients: [
      { name: "All-purpose flour", amount: "1.5 cups", color: "#C8E6C9" },
      { name: "Fresh blueberries", amount: "1.0 cup", color: "#C8E6C9" },
      { name: "Eggs", amount: "2 units", color: "#FFF9C4" },
      { name: "Milk", amount: "1.0 cup", color: "#E1F5FE" },
      { name: "Baking powder", amount: "2.0 tsp", color: "#C8E6C9" },
      { name: "Sugar", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Butter, melted", amount: "3.0 tbsp", color: "#FFF9C4" },
    ],
    instructions: [
      "Mix flour, baking powder, and sugar in a large bowl.",
      "In another bowl, whisk eggs, milk, and melted butter together.",
      "Combine wet and dry ingredients, fold in blueberries gently.",
      "Heat a non-stick pan over medium heat and lightly grease.",
      "Pour 1/4 cup batter per pancake, cook until bubbles form, then flip.",
      "Cook 1–2 more minutes until golden. Serve warm with maple syrup.",
    ],
  },
  "2": {
    id: "2", title: "Oatmeal with Fresh Berries", category: ["Breakfast", "Veg", "Vegan"],
    time: "8 mins", type: "BREAKFAST",
    image: "https://media.post.rvohealth.io/wp-content/uploads/2024/06/oatmeal-bowl-blueberries-strawberries-breakfast-1200x628-facebook.jpg",
    isVeg: true, isVegan: true, servings: 2, difficulty: "Easy",
    ingredients: [
      { name: "Rolled oats", amount: "1.0 cup", color: "#C8E6C9" },
      { name: "Water or almond milk", amount: "2.0 cups", color: "#E1F5FE" },
      { name: "Fresh strawberries", amount: "0.5 cup", color: "#FFCDD2" },
      { name: "Fresh blueberries", amount: "0.5 cup", color: "#C8E6C9" },
      { name: "Honey or maple syrup", amount: "1.0 tbsp", color: "#FFF9C4" },
      { name: "Cinnamon", amount: "0.5 tsp", color: "#C8E6C9" },
    ],
    instructions: [
      "Bring water or almond milk to a boil in a small saucepan.",
      "Add rolled oats and reduce heat to medium.",
      "Cook for 5 minutes, stirring occasionally, until thickened.",
      "Transfer to a bowl and top with fresh berries.",
      "Drizzle with honey or maple syrup and sprinkle cinnamon.",
    ],
  },
  "3": {
    id: "3", title: "Avocado Toast", category: ["Breakfast", "Veg"],
    time: "10 mins", type: "BREAKFAST",
    image: "https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=800",
    isVeg: true, isVegan: false, servings: 2, difficulty: "Easy",
    ingredients: [
      { name: "Sourdough bread", amount: "2 slices", color: "#FFF9C4" },
      { name: "Ripe avocado", amount: "1 unit", color: "#C8E6C9" },
      { name: "Lemon juice", amount: "1.0 tbsp", color: "#FFF9C4" },
      { name: "Red pepper flakes", amount: "0.5 tsp", color: "#FFCDD2" },
      { name: "Salt and pepper", amount: "to taste", color: "#C8E6C9" },
      { name: "Poached eggs (optional)", amount: "2 units", color: "#FFF9C4" },
    ],
    instructions: [
      "Toast bread slices until golden and crispy.",
      "Mash avocado with lemon juice, salt, and pepper.",
      "Spread mashed avocado generously on toast.",
      "Top with red pepper flakes and optional poached eggs.",
      "Serve immediately while toast is still warm.",
    ],
  },
  "4": {
    id: "4", title: "Greek Yogurt Parfait", category: ["Breakfast", "Veg"],
    time: "5 mins", type: "BREAKFAST",
    image: "https://spicecravings.com/wp-content/uploads/2023/09/Greek-Yogurt-Parfait-Featured.jpg",
    isVeg: true, isVegan: false, servings: 2, difficulty: "Easy",
    ingredients: [
      { name: "Greek yogurt", amount: "2.0 cups", color: "#E1F5FE" },
      { name: "Granola", amount: "0.5 cup", color: "#FFF9C4" },
      { name: "Mixed berries", amount: "1.0 cup", color: "#FFCDD2" },
      { name: "Honey", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Chia seeds", amount: "1.0 tsp", color: "#C8E6C9" },
    ],
    instructions: [
      "Layer Greek yogurt at the bottom of a glass or bowl.",
      "Add a layer of granola on top of the yogurt.",
      "Add a layer of fresh mixed berries.",
      "Repeat layers as desired.",
      "Drizzle with honey and sprinkle chia seeds on top.",
      "Serve immediately or refrigerate for up to 2 hours.",
    ],
  },
  "5": {
    id: "5", title: "Chia Seed Pudding", category: ["Breakfast", "Veg", "Vegan"],
    time: "10 mins", type: "BREAKFAST",
    image: "https://www.eatingbirdfood.com/wp-content/uploads/2023/12/chia-pudding-hero-1077x1536.jpg",
    isVeg: true, isVegan: true, servings: 2, difficulty: "Easy",
    ingredients: [
      { name: "Chia seeds", amount: "0.25 cup", color: "#C8E6C9" },
      { name: "Coconut milk", amount: "1.0 cup", color: "#E1F5FE" },
      { name: "Vanilla extract", amount: "0.5 tsp", color: "#FFF9C4" },
      { name: "Maple syrup", amount: "1.0 tbsp", color: "#FFF9C4" },
      { name: "Fresh mango", amount: "0.5 cup", color: "#FFF9C4" },
    ],
    instructions: [
      "Whisk together chia seeds, coconut milk, vanilla, and maple syrup.",
      "Let sit for 5 minutes, then stir again to prevent clumping.",
      "Cover and refrigerate for at least 4 hours or overnight.",
      "Stir before serving and top with fresh mango.",
      "Add extra toppings like nuts or berries as desired.",
    ],
  },
  "6": {
    id: "6", title: "Quinoa Buddha Bowl", category: ["Lunch", "Veg", "Vegan", "Salads"],
    time: "25 mins", type: "LUNCH",
    image: "https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_680/https://www.myweekendkitchen.in/wp-content/uploads/2019/02/Vegan_Quinoa_buddha_bowl_with_avocado_dressing.png",
    isVeg: true, isVegan: true, servings: 2, difficulty: "Medium",
    ingredients: [
      { name: "Quinoa, uncooked", amount: "1.0 cup", color: "#C8E6C9" },
      { name: "Cherry tomatoes", amount: "1.0 cup", color: "#FFCDD2" },
      { name: "Cucumber", amount: "0.5 unit", color: "#C8E6C9" },
      { name: "Avocado", amount: "1 unit", color: "#C8E6C9" },
      { name: "Chickpeas, roasted", amount: "1.0 cup", color: "#FFF9C4" },
      { name: "Tahini dressing", amount: "3.0 tbsp", color: "#FFF9C4" },
      { name: "Lemon juice", amount: "2.0 tbsp", color: "#FFF9C4" },
    ],
    instructions: [
      "Cook quinoa according to package instructions, let cool.",
      "Roast chickpeas with olive oil and spices at 400°F for 20 mins.",
      "Slice cucumber, halve tomatoes, and dice avocado.",
      "Arrange quinoa as base in bowls.",
      "Top with all vegetables and roasted chickpeas.",
      "Drizzle tahini dressing and lemon juice before serving.",
    ],
  },
  "7": {
    id: "7", title: "Vegetable Stir Fry", category: ["Lunch", "Veg", "Vegan"],
    time: "15 mins", type: "LUNCH",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    isVeg: true, isVegan: true, servings: 3, difficulty: "Easy",
    ingredients: [
      { name: "Mixed vegetables", amount: "3.0 cups", color: "#C8E6C9" },
      { name: "Soy sauce", amount: "3.0 tbsp", color: "#FFF9C4" },
      { name: "Sesame oil", amount: "1.0 tbsp", color: "#FFF9C4" },
      { name: "Garlic cloves", amount: "3 units", color: "#C8E6C9" },
      { name: "Fresh ginger", amount: "1.0 tsp", color: "#FFF9C4" },
      { name: "Cornstarch", amount: "1.0 tsp", color: "#E1F5FE" },
    ],
    instructions: [
      "Heat sesame oil in a wok or large pan over high heat.",
      "Add minced garlic and ginger, stir for 30 seconds.",
      "Add harder vegetables (carrots, broccoli) first, stir-fry 3 mins.",
      "Add softer vegetables (bell peppers, snap peas) and cook 2 mins.",
      "Mix soy sauce with cornstarch, pour over vegetables.",
      "Toss well and serve hot over rice or noodles.",
    ],
  },
  "8": {
    id: "8", title: "Vegetable Curry", category: ["Lunch", "Veg"],
    time: "30 mins", type: "LUNCH",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Mixed vegetables", amount: "4.0 cups", color: "#C8E6C9" },
      { name: "Coconut milk", amount: "1.5 cups", color: "#E1F5FE" },
      { name: "Curry powder", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Onion", amount: "1 unit", color: "#FFF9C4" },
      { name: "Garlic cloves", amount: "4 units", color: "#C8E6C9" },
      { name: "Tomatoes", amount: "2 units", color: "#FFCDD2" },
    ],
    instructions: [
      "Sauté onion and garlic in oil until soft and golden.",
      "Add curry powder and cook for 1 minute until fragrant.",
      "Add diced tomatoes and cook until broken down.",
      "Add mixed vegetables and stir to coat with spices.",
      "Pour in coconut milk and bring to a gentle simmer.",
      "Cook for 15-20 minutes until vegetables are tender.",
    ],
  },
  "9": {
    id: "9", title: "Margherita Pizza", category: ["Lunch", "Veg", "Snacks"],
    time: "20 mins", type: "LUNCH",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
    isVeg: true, isVegan: false, servings: 2, difficulty: "Medium",
    ingredients: [
      { name: "Pizza dough", amount: "1 unit", color: "#FFF9C4" },
      { name: "Tomato sauce", amount: "0.5 cup", color: "#FFCDD2" },
      { name: "Fresh mozzarella", amount: "200 g", color: "#E1F5FE" },
      { name: "Fresh basil leaves", amount: "10 units", color: "#C8E6C9" },
      { name: "Olive oil", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Sea salt", amount: "to taste", color: "#E1F5FE" },
    ],
    instructions: [
      "Preheat oven to 475°F (245°C) with a pizza stone if available.",
      "Roll out pizza dough to desired thickness on floured surface.",
      "Spread tomato sauce evenly leaving 1-inch border.",
      "Tear mozzarella and distribute evenly over sauce.",
      "Bake for 10-12 minutes until crust is golden and cheese bubbles.",
      "Top with fresh basil and drizzle with olive oil before serving.",
    ],
  },
  "10": {
    id: "10", title: "Caprese Sandwich", category: ["Lunch", "Veg"],
    time: "10 mins", type: "LUNCH",
    image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=800",
    isVeg: true, isVegan: false, servings: 2, difficulty: "Easy",
    ingredients: [
      { name: "Ciabatta bread", amount: "1 unit", color: "#FFF9C4" },
      { name: "Fresh mozzarella", amount: "150 g", color: "#E1F5FE" },
      { name: "Ripe tomatoes", amount: "2 units", color: "#FFCDD2" },
      { name: "Fresh basil", amount: "8 leaves", color: "#C8E6C9" },
      { name: "Balsamic glaze", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Olive oil", amount: "1.0 tbsp", color: "#FFF9C4" },
    ],
    instructions: [
      "Slice ciabatta bread in half and lightly toast.",
      "Drizzle bottom half with olive oil.",
      "Layer sliced tomatoes on bread.",
      "Add sliced fresh mozzarella on top of tomatoes.",
      "Tuck fresh basil leaves between layers.",
      "Drizzle with balsamic glaze and close sandwich.",
    ],
  },
  "11": {
    id: "11", title: "Mushroom Risotto", category: ["Dinner", "Veg"],
    time: "35 mins", type: "DINNER",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Arborio rice", amount: "1.5 cups", color: "#FFF9C4" },
      { name: "Mixed mushrooms", amount: "300 g", color: "#C8E6C9" },
      { name: "Vegetable broth", amount: "4.0 cups", color: "#E1F5FE" },
      { name: "Parmesan cheese", amount: "0.5 cup", color: "#FFF9C4" },
      { name: "White wine", amount: "0.5 cup", color: "#FFF9C4" },
      { name: "Onion", amount: "1 unit", color: "#FFF9C4" },
      { name: "Garlic cloves", amount: "3 units", color: "#C8E6C9" },
      { name: "Butter", amount: "3.0 tbsp", color: "#FFF9C4" },
    ],
    instructions: [
      "Heat broth in a separate pot and keep warm.",
      "Sauté onion and garlic in butter until translucent.",
      "Add mushrooms and cook until golden brown.",
      "Add arborio rice and toast for 2 minutes.",
      "Add wine and stir until absorbed.",
      "Add warm broth one ladle at a time, stirring constantly.",
      "Continue for 20-25 minutes until rice is creamy and al dente.",
      "Finish with parmesan and season to taste.",
    ],
  },
  "12": {
    id: "12", title: "Stuffed Bell Peppers", category: ["Dinner", "Veg"],
    time: "40 mins", type: "DINNER",
    image: "https://www.chilipeppermadness.com/wp-content/uploads/2023/07/Stuffed-Peppers-Recipe1-1024x1536.jpg",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Bell peppers", amount: "4 units", color: "#FFCDD2" },
      { name: "Cooked rice", amount: "2.0 cups", color: "#FFF9C4" },
      { name: "Black beans", amount: "1.0 cup", color: "#C8E6C9" },
      { name: "Corn kernels", amount: "0.5 cup", color: "#FFF9C4" },
      { name: "Diced tomatoes", amount: "1.0 cup", color: "#FFCDD2" },
      { name: "Shredded cheese", amount: "1.0 cup", color: "#FFF9C4" },
      { name: "Cumin", amount: "1.0 tsp", color: "#C8E6C9" },
      { name: "Chili powder", amount: "1.0 tsp", color: "#FFCDD2" },
    ],
    instructions: [
      "Preheat oven to 375°F (190°C).",
      "Cut tops off peppers and remove seeds and membranes.",
      "Mix rice, beans, corn, tomatoes, and spices in a bowl.",
      "Stuff each pepper generously with the rice mixture.",
      "Place peppers upright in a baking dish.",
      "Top each pepper with shredded cheese.",
      "Cover with foil and bake 30 minutes, then uncover 10 mins until cheese is golden.",
    ],
  },
  "13": {
    id: "13", title: "Eggplant Parmesan", category: ["Dinner", "Veg"],
    time: "40 mins", type: "DINNER",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Large eggplant", amount: "2 units", color: "#C8E6C9" },
      { name: "Marinara sauce", amount: "2.0 cups", color: "#FFCDD2" },
      { name: "Mozzarella cheese", amount: "200 g", color: "#E1F5FE" },
      { name: "Parmesan cheese", amount: "0.5 cup", color: "#FFF9C4" },
      { name: "Breadcrumbs", amount: "1.0 cup", color: "#FFF9C4" },
      { name: "Eggs", amount: "2 units", color: "#FFF9C4" },
    ],
    instructions: [
      "Slice eggplant into 1/2-inch rounds, salt and let sit 15 mins.",
      "Pat eggplant dry, dip in egg, then coat in breadcrumbs.",
      "Fry eggplant slices until golden on each side.",
      "Layer marinara sauce on bottom of baking dish.",
      "Layer eggplant, more sauce, and cheeses.",
      "Repeat layers and bake at 375°F for 25 minutes until bubbly.",
    ],
  },
  "14": {
    id: "14", title: "Vegetable Lasagna", category: ["Dinner", "Veg"],
    time: "45 mins", type: "DINNER",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    isVeg: true, isVegan: false, servings: 6, difficulty: "Hard",
    ingredients: [
      { name: "Lasagna noodles", amount: "12 units", color: "#FFF9C4" },
      { name: "Ricotta cheese", amount: "2.0 cups", color: "#E1F5FE" },
      { name: "Mozzarella cheese", amount: "2.0 cups", color: "#E1F5FE" },
      { name: "Mixed vegetables", amount: "3.0 cups", color: "#C8E6C9" },
      { name: "Marinara sauce", amount: "3.0 cups", color: "#FFCDD2" },
      { name: "Parmesan cheese", amount: "0.5 cup", color: "#FFF9C4" },
    ],
    instructions: [
      "Cook lasagna noodles until al dente, drain and set aside.",
      "Sauté mixed vegetables until tender.",
      "Mix ricotta with herbs and season well.",
      "Spread marinara on bottom of 9x13 baking dish.",
      "Layer noodles, ricotta, vegetables, sauce, and mozzarella.",
      "Repeat layers, finishing with sauce and parmesan on top.",
      "Cover and bake at 375°F for 35 minutes, then uncovered 10 mins.",
    ],
  },
  "15": {
    id: "15", title: "Paneer Butter Masala", category: ["Dinner", "Veg", "North Indian"],
    time: "30 mins", type: "DINNER",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6GMD_WH9sl6HjJ4CObB9Lim-51zBji9n5KA&s",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Paneer", amount: "250 g", color: "#FFF9C4" },
      { name: "Tomato puree", amount: "1.5 cups", color: "#FFCDD2" },
      { name: "Heavy cream", amount: "0.5 cup", color: "#E1F5FE" },
      { name: "Butter", amount: "3.0 tbsp", color: "#FFF9C4" },
      { name: "Garam masala", amount: "1.0 tsp", color: "#C8E6C9" },
      { name: "Kashmiri chili powder", amount: "1.0 tsp", color: "#FFCDD2" },
      { name: "Ginger-garlic paste", amount: "1.0 tbsp", color: "#C8E6C9" },
    ],
    instructions: [
      "Melt butter in a pan, add ginger-garlic paste and sauté 1 min.",
      "Add tomato puree and cook on medium heat for 10 minutes.",
      "Add all spices and stir well.",
      "Add cubed paneer and coat gently with sauce.",
      "Pour in cream and simmer for 5 minutes.",
      "Adjust seasoning and serve with naan or rice.",
    ],
  },
  "16": {
    id: "16", title: "Vegetable Spring Rolls", category: ["Veg", "Snacks"],
    time: "15 mins", type: "VEG",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5s7MaCj6oz65Ydk4LuUuuoZhlOThIS7VQtg&s",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Spring roll wrappers", amount: "12 units", color: "#FFF9C4" },
      { name: "Cabbage, shredded", amount: "2.0 cups", color: "#C8E6C9" },
      { name: "Carrots, julienned", amount: "1.0 cup", color: "#FFCDD2" },
      { name: "Glass noodles", amount: "100 g", color: "#E1F5FE" },
      { name: "Soy sauce", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Oil for frying", amount: "2.0 cups", color: "#FFF9C4" },
    ],
    instructions: [
      "Soak glass noodles in warm water for 10 mins, drain and cut.",
      "Stir-fry cabbage and carrots with soy sauce for 3 mins.",
      "Mix vegetables with noodles and let filling cool.",
      "Place filling on wrapper, fold sides in and roll tightly.",
      "Seal edges with water or egg wash.",
      "Fry in hot oil until golden and crispy. Drain and serve.",
    ],
  },
  "17": {
    id: "17", title: "Vegetable Samosa", category: ["Veg", "Snacks"],
    time: "25 mins", type: "VEG",
    image: "https://www.finedininglovers.com/sites/default/files/2026-02/vegetable-samosa.jpg",
    isVeg: true, isVegan: false, servings: 6, difficulty: "Hard",
    ingredients: [
      { name: "All-purpose flour", amount: "2.0 cups", color: "#FFF9C4" },
      { name: "Potatoes, boiled", amount: "3 units", color: "#C8E6C9" },
      { name: "Green peas", amount: "0.5 cup", color: "#C8E6C9" },
      { name: "Cumin seeds", amount: "1.0 tsp", color: "#FFF9C4" },
      { name: "Garam masala", amount: "1.0 tsp", color: "#C8E6C9" },
      { name: "Oil for frying", amount: "2.0 cups", color: "#FFF9C4" },
    ],
    instructions: [
      "Make dough with flour, oil, and water. Rest for 30 mins.",
      "Mash potatoes and mix with peas, cumin, and spices.",
      "Divide dough into balls and roll into oval shapes.",
      "Cut ovals in half and form cones, fill with potato mixture.",
      "Seal edges firmly with water.",
      "Deep fry in hot oil until golden brown and crispy.",
    ],
  },
  "18": {
    id: "18", title: "Chana Masala", category: ["Veg", "Vegan", "North Indian"],
    time: "35 mins", type: "VEG",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
    isVeg: true, isVegan: true, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Chickpeas, cooked", amount: "2.0 cups", color: "#C8E6C9" },
      { name: "Tomatoes", amount: "3 units", color: "#FFCDD2" },
      { name: "Onion", amount: "2 units", color: "#FFF9C4" },
      { name: "Ginger-garlic paste", amount: "1.0 tbsp", color: "#C8E6C9" },
      { name: "Chana masala powder", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Coriander leaves", amount: "0.25 cup", color: "#C8E6C9" },
    ],
    instructions: [
      "Sauté onions until dark golden brown.",
      "Add ginger-garlic paste and cook 2 minutes.",
      "Add tomatoes and cook until oil separates.",
      "Add chana masala powder and stir well.",
      "Add chickpeas with 1 cup water and simmer 15 mins.",
      "Mash some chickpeas to thicken. Garnish with coriander.",
    ],
  },
  "19": {
    id: "19", title: "Palak Paneer", category: ["Veg", "North Indian"],
    time: "30 mins", type: "VEG",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3ZGfuinWuNs8lejsNJ-elSAeL0F6atADyIg&s",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Spinach leaves", amount: "500 g", color: "#C8E6C9" },
      { name: "Paneer", amount: "200 g", color: "#FFF9C4" },
      { name: "Onion", amount: "1 unit", color: "#FFF9C4" },
      { name: "Garlic cloves", amount: "4 units", color: "#C8E6C9" },
      { name: "Heavy cream", amount: "3.0 tbsp", color: "#E1F5FE" },
      { name: "Garam masala", amount: "1.0 tsp", color: "#C8E6C9" },
    ],
    instructions: [
      "Blanch spinach in boiling water for 2 mins, then blend to puree.",
      "Sauté onions and garlic until golden.",
      "Add spices and cook 1 minute until fragrant.",
      "Add spinach puree and simmer 5 minutes.",
      "Add paneer cubes and cream, stir gently.",
      "Simmer 5 more minutes and serve hot.",
    ],
  },
  "20": {
    id: "20", title: "Aloo Gobi", category: ["Veg", "Vegan", "North Indian"],
    time: "30 mins", type: "VEG",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
    isVeg: true, isVegan: true, servings: 4, difficulty: "Easy",
    ingredients: [
      { name: "Potatoes", amount: "3 units", color: "#FFF9C4" },
      { name: "Cauliflower", amount: "1 head", color: "#E1F5FE" },
      { name: "Tomatoes", amount: "2 units", color: "#FFCDD2" },
      { name: "Turmeric powder", amount: "0.5 tsp", color: "#FFF9C4" },
      { name: "Cumin seeds", amount: "1.0 tsp", color: "#C8E6C9" },
      { name: "Coriander powder", amount: "1.0 tsp", color: "#C8E6C9" },
    ],
    instructions: [
      "Heat oil and temper with cumin seeds.",
      "Add diced potatoes and cook covered for 8 mins.",
      "Add cauliflower florets and all spices, stir well.",
      "Add tomatoes and mix gently.",
      "Cook covered on low heat for 15 minutes.",
      "Garnish with fresh coriander and serve.",
    ],
  },
  "21": {
    id: "21", title: "Masala Dosa", category: ["South Indian", "Breakfast", "Veg"],
    time: "20 mins", type: "SOUTH INDIAN",
    image: "https://shop.sresthproducts.com/wp-content/uploads/2024/12/masala-dosa-1200x900.jpg",
    isVeg: true, isVegan: true, servings: 4, difficulty: "Hard",
    ingredients: [
      { name: "Dosa batter", amount: "2.0 cups", color: "#FFF9C4" },
      { name: "Potatoes, boiled", amount: "4 units", color: "#C8E6C9" },
      { name: "Onion", amount: "2 units", color: "#FFF9C4" },
      { name: "Mustard seeds", amount: "1.0 tsp", color: "#C8E6C9" },
      { name: "Turmeric powder", amount: "0.5 tsp", color: "#FFF9C4" },
      { name: "Green chilies", amount: "2 units", color: "#C8E6C9" },
    ],
    instructions: [
      "Prepare potato masala: sauté onions with mustard seeds.",
      "Add turmeric, chilies and mashed potatoes. Mix well.",
      "Heat a flat pan and lightly grease with oil.",
      "Pour dosa batter and spread thin in circular motion.",
      "Cook until edges lift and surface is dry.",
      "Add potato masala in center, fold dosa and serve with chutney.",
    ],
  },
  "22": {
    id: "22", title: "Idli with Sambhar", category: ["South Indian", "Breakfast", "Veg"],
    time: "15 mins", type: "SOUTH INDIAN",
    image: "https://i0.wp.com/www.chitrasfoodbook.com/wp-content/uploads/2016/05/south-indian-idli-sambar.jpg?w=1200&ssl=1",
    isVeg: true, isVegan: true, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Idli batter", amount: "2.0 cups", color: "#E1F5FE" },
      { name: "Toor dal", amount: "0.5 cup", color: "#FFF9C4" },
      { name: "Mixed vegetables", amount: "1.5 cups", color: "#C8E6C9" },
      { name: "Sambhar powder", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Tamarind paste", amount: "1.0 tbsp", color: "#FFF9C4" },
      { name: "Mustard seeds", amount: "1.0 tsp", color: "#C8E6C9" },
    ],
    instructions: [
      "Pour idli batter into greased idli molds.",
      "Steam idlis for 10-12 minutes until set.",
      "Cook toor dal until soft and mash lightly.",
      "Temper mustard seeds in oil, add vegetables.",
      "Add sambhar powder, tamarind, and dal with water.",
      "Simmer sambhar 15 mins and serve with hot idlis.",
    ],
  },
  "23": {
    id: "23", title: "Medu Vada", category: ["South Indian", "Snacks", "Veg"],
    time: "25 mins", type: "SOUTH INDIAN",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbaqeRbG_S1cgllKzjLsTTYIklzBXMJbBeSA&s",
    isVeg: true, isVegan: true, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Urad dal", amount: "1.0 cup", color: "#E1F5FE" },
      { name: "Green chilies", amount: "2 units", color: "#C8E6C9" },
      { name: "Curry leaves", amount: "10 units", color: "#C8E6C9" },
      { name: "Ginger", amount: "0.5 tsp", color: "#FFF9C4" },
      { name: "Black pepper", amount: "0.5 tsp", color: "#C8E6C9" },
      { name: "Oil for frying", amount: "2.0 cups", color: "#FFF9C4" },
    ],
    instructions: [
      "Soak urad dal for 4-6 hours, drain and grind to smooth batter.",
      "Add chilies, ginger, curry leaves, and pepper to batter.",
      "Whip batter with hand until light and fluffy.",
      "Wet hands, shape into donuts with hole in center.",
      "Deep fry in hot oil until golden on both sides.",
      "Serve hot with coconut chutney and sambhar.",
    ],
  },
  "24": {
    id: "24", title: "Uttapam", category: ["South Indian", "Breakfast", "Veg"],
    time: "20 mins", type: "SOUTH INDIAN",
    image: "https://pipingpotcurry.com/wp-content/uploads/2026/01/Uttapam-Onion-Tomato-PipingPotCurry.jpg",
    isVeg: true, isVegan: true, servings: 3, difficulty: "Easy",
    ingredients: [
      { name: "Dosa batter", amount: "2.0 cups", color: "#FFF9C4" },
      { name: "Onion, finely chopped", amount: "1 unit", color: "#FFF9C4" },
      { name: "Tomatoes, chopped", amount: "1 unit", color: "#FFCDD2" },
      { name: "Green chilies, chopped", amount: "2 units", color: "#C8E6C9" },
      { name: "Coriander leaves", amount: "2.0 tbsp", color: "#C8E6C9" },
      { name: "Oil", amount: "2.0 tbsp", color: "#FFF9C4" },
    ],
    instructions: [
      "Heat a flat pan over medium heat and grease lightly.",
      "Pour a thick ladle of batter and spread to 6-inch circle.",
      "Immediately top with onions, tomatoes, and chilies.",
      "Press toppings gently into batter.",
      "Drizzle oil around edges and cook 3-4 mins.",
      "Flip and cook 2 more minutes. Serve with chutney.",
    ],
  },
  "25": {
    id: "25", title: "Rasam Rice", category: ["South Indian", "Lunch", "Veg"],
    time: "25 mins", type: "SOUTH INDIAN",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
    isVeg: true, isVegan: true, servings: 4, difficulty: "Easy",
    ingredients: [
      { name: "Cooked rice", amount: "2.0 cups", color: "#FFF9C4" },
      { name: "Toor dal", amount: "0.25 cup", color: "#FFF9C4" },
      { name: "Tamarind water", amount: "1.0 cup", color: "#FFF9C4" },
      { name: "Tomatoes", amount: "2 units", color: "#FFCDD2" },
      { name: "Rasam powder", amount: "1.0 tbsp", color: "#C8E6C9" },
      { name: "Mustard seeds", amount: "0.5 tsp", color: "#C8E6C9" },
    ],
    instructions: [
      "Cook toor dal until soft, mash and set aside.",
      "Boil tomatoes with tamarind water for 5 mins.",
      "Add rasam powder and cook 5 more minutes.",
      "Add cooked dal and bring to boil.",
      "Temper mustard seeds in ghee and add to rasam.",
      "Serve hot rasam over steamed rice.",
    ],
  },
  "26": {
    id: "26", title: "Aloo Paratha", category: ["North Indian", "Breakfast", "Veg"],
    time: "25 mins", type: "NORTH INDIAN",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSArlckgC1fBe7iBZVZQw7oV2MsPeEED53z5g&s",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Whole wheat flour", amount: "2.0 cups", color: "#FFF9C4" },
      { name: "Potatoes, boiled", amount: "4 units", color: "#C8E6C9" },
      { name: "Green chilies", amount: "2 units", color: "#C8E6C9" },
      { name: "Cumin seeds", amount: "1.0 tsp", color: "#FFF9C4" },
      { name: "Coriander leaves", amount: "3.0 tbsp", color: "#C8E6C9" },
      { name: "Butter/Ghee", amount: "4.0 tbsp", color: "#FFF9C4" },
    ],
    instructions: [
      "Make smooth dough with flour, water, and salt. Rest 20 mins.",
      "Mash potatoes with spices, chilies, and coriander.",
      "Divide dough into balls, flatten and fill with potato mixture.",
      "Seal and roll out gently without breaking.",
      "Cook on hot tawa with butter until golden spots appear.",
      "Flip and cook other side. Serve with yogurt and pickle.",
    ],
  },
  "27": {
    id: "27", title: "Chole Bhature", category: ["North Indian", "Lunch", "Veg"],
    time: "35 mins", type: "NORTH INDIAN",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyta2FEc05FPDkoHtzey9a8nmlgumGb7lDew&s",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Hard",
    ingredients: [
      { name: "Chickpeas, cooked", amount: "2.0 cups", color: "#C8E6C9" },
      { name: "All-purpose flour", amount: "2.0 cups", color: "#FFF9C4" },
      { name: "Yogurt", amount: "0.5 cup", color: "#E1F5FE" },
      { name: "Chole masala", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Onions", amount: "2 units", color: "#FFF9C4" },
      { name: "Oil for frying", amount: "2.0 cups", color: "#FFF9C4" },
    ],
    instructions: [
      "Make bhatura dough with flour, yogurt, and water. Rest 1 hour.",
      "Sauté onions until dark golden for chole.",
      "Add chole masala, tomatoes, and chickpeas.",
      "Simmer chole with water for 20 minutes until thick.",
      "Roll bhatura dough into oval shapes.",
      "Deep fry bhaturas until puffed and golden. Serve with chole.",
    ],
  },
  "28": {
    id: "28", title: "Rajma Chawal", category: ["North Indian", "Lunch", "Veg"],
    time: "40 mins", type: "NORTH INDIAN",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9itaiPc8nM1_CprPv387wUWanz5GMzF8S4g&s",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Kidney beans, cooked", amount: "2.0 cups", color: "#FFCDD2" },
      { name: "Basmati rice", amount: "1.5 cups", color: "#FFF9C4" },
      { name: "Tomato puree", amount: "1.0 cup", color: "#FFCDD2" },
      { name: "Onions", amount: "2 units", color: "#FFF9C4" },
      { name: "Rajma masala", amount: "2.0 tbsp", color: "#C8E6C9" },
      { name: "Cream", amount: "3.0 tbsp", color: "#E1F5FE" },
    ],
    instructions: [
      "Cook rice separately and keep warm.",
      "Sauté onions until golden brown in oil.",
      "Add tomato puree and cook until oil separates.",
      "Add rajma masala and stir well.",
      "Add kidney beans and water, simmer 20 minutes.",
      "Finish with cream and serve over steamed rice.",
    ],
  },
  "29": {
    id: "29", title: "Dal Makhani", category: ["North Indian", "Dinner", "Veg"],
    time: "45 mins", type: "NORTH INDIAN",
    image: "https://www.pureindianfoods.com/cdn/shop/articles/Dal-Makhani.webp?v=1774642368",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Hard",
    ingredients: [
      { name: "Black lentils (urad)", amount: "1.0 cup", color: "#C8E6C9" },
      { name: "Kidney beans", amount: "0.25 cup", color: "#FFCDD2" },
      { name: "Butter", amount: "4.0 tbsp", color: "#FFF9C4" },
      { name: "Heavy cream", amount: "0.5 cup", color: "#E1F5FE" },
      { name: "Tomato puree", amount: "1.0 cup", color: "#FFCDD2" },
      { name: "Ginger-garlic paste", amount: "1.0 tbsp", color: "#C8E6C9" },
      { name: "Garam masala", amount: "1.0 tsp", color: "#C8E6C9" },
    ],
    instructions: [
      "Soak lentils and kidney beans overnight, then pressure cook.",
      "Melt butter, sauté ginger-garlic paste until golden.",
      "Add tomato puree and cook until thick.",
      "Add cooked lentils and beans, mix well.",
      "Simmer on very low heat for 30 minutes, stirring often.",
      "Add cream and butter, cook 10 more minutes. Serve hot.",
    ],
  },
  "30": {
    id: "30", title: "Paneer Tikka", category: ["North Indian", "Snacks", "Veg"],
    time: "25 mins", type: "NORTH INDIAN",
    image: "https://www.indianveggiedelight.com/wp-content/uploads/2021/08/air-fryer-paneer-tikka-featured.jpg",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Medium",
    ingredients: [
      { name: "Paneer", amount: "300 g", color: "#FFF9C4" },
      { name: "Thick yogurt", amount: "0.5 cup", color: "#E1F5FE" },
      { name: "Tikka masala", amount: "2.0 tbsp", color: "#FFCDD2" },
      { name: "Bell peppers", amount: "2 units", color: "#C8E6C9" },
      { name: "Lemon juice", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Kashmiri chili", amount: "1.0 tsp", color: "#FFCDD2" },
    ],
    instructions: [
      "Mix yogurt with tikka masala, lemon juice, and spices.",
      "Marinate paneer cubes in this mixture for at least 1 hour.",
      "Cut bell peppers into chunks.",
      "Skewer paneer alternating with peppers.",
      "Grill or bake at 450°F for 15-20 mins until charred edges.",
      "Serve with mint chutney and sliced onions.",
    ],
  },
  "31": {
    id: "31", title: "Sweet Potato Fries", category: ["Snacks", "Veg", "Vegan"],
    time: "20 mins", type: "SNACKS",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW8dJYTi74IIJtcleWSDM3a4wMBde-fMHL_w&s",
    isVeg: true, isVegan: true, servings: 3, difficulty: "Easy",
    ingredients: [
      { name: "Sweet potatoes", amount: "3 units", color: "#FFF9C4" },
      { name: "Olive oil", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Paprika", amount: "1.0 tsp", color: "#FFCDD2" },
      { name: "Garlic powder", amount: "0.5 tsp", color: "#C8E6C9" },
      { name: "Salt", amount: "1.0 tsp", color: "#E1F5FE" },
      { name: "Black pepper", amount: "0.5 tsp", color: "#C8E6C9" },
    ],
    instructions: [
      "Preheat oven to 425°F (220°C).",
      "Peel and cut sweet potatoes into even fry shapes.",
      "Toss with olive oil and all spices until well coated.",
      "Spread in single layer on baking sheet.",
      "Bake 20-25 minutes, flipping halfway through.",
      "Serve immediately with your favorite dipping sauce.",
    ],
  },
  "33": {
    id: "33", title: "Garlic Bread", category: ["Snacks", "Veg"],
    time: "10 mins", type: "SNACKS",
    image: "https://i1.wp.com/thetwincookingproject.net/wp-content/uploads/2020/05/Homemade-Dominos-Garlic-Bread_-scaled.jpg?fit=1707%2C2560&ssl=1",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Easy",
    ingredients: [
      { name: "French baguette", amount: "1 unit", color: "#FFF9C4" },
      { name: "Butter, softened", amount: "0.5 cup", color: "#FFF9C4" },
      { name: "Garlic cloves", amount: "6 units", color: "#C8E6C9" },
      { name: "Fresh parsley", amount: "3.0 tbsp", color: "#C8E6C9" },
      { name: "Parmesan cheese", amount: "3.0 tbsp", color: "#FFF9C4" },
      { name: "Salt", amount: "0.5 tsp", color: "#E1F5FE" },
    ],
    instructions: [
      "Preheat oven to 375°F (190°C).",
      "Mix softened butter with minced garlic, parsley, and salt.",
      "Slice baguette in half lengthwise.",
      "Spread garlic butter generously on cut sides.",
      "Sprinkle parmesan cheese on top.",
      "Bake 10-12 minutes until golden and crispy.",
    ],
  },
  "35": {
    id: "35", title: "Hummus with Pita", category: ["Snacks", "Veg", "Vegan"],
    time: "5 mins", type: "SNACKS",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvx9wqUI_S7NKw8iiGN8goVxboFT9UcJMUbQ&s",
    isVeg: true, isVegan: true, servings: 4, difficulty: "Easy",
    ingredients: [
      { name: "Chickpeas, cooked", amount: "1.5 cups", color: "#C8E6C9" },
      { name: "Tahini", amount: "3.0 tbsp", color: "#FFF9C4" },
      { name: "Lemon juice", amount: "3.0 tbsp", color: "#FFF9C4" },
      { name: "Garlic cloves", amount: "2 units", color: "#C8E6C9" },
      { name: "Olive oil", amount: "3.0 tbsp", color: "#FFF9C4" },
      { name: "Pita bread", amount: "4 units", color: "#FFF9C4" },
    ],
    instructions: [
      "Blend chickpeas, tahini, lemon juice, and garlic until smooth.",
      "Add olive oil and blend again.",
      "Add ice water 1 tbsp at a time until creamy texture.",
      "Season with salt and cumin to taste.",
      "Transfer to bowl, drizzle olive oil and sprinkle paprika.",
      "Warm pita bread and serve alongside hummus.",
    ],
  },
  "36": {
    id: "36", title: "Caesar Salad", category: ["Salads", "Veg"],
    time: "12 mins", type: "SALADS",
    image: "https://cdn.loveandlemons.com/wp-content/uploads/2024/12/caesar-salad-500x500.jpg",
    isVeg: true, isVegan: false, servings: 2, difficulty: "Easy",
    ingredients: [
      { name: "Romaine lettuce", amount: "1 head", color: "#C8E6C9" },
      { name: "Caesar dressing", amount: "4.0 tbsp", color: "#FFF9C4" },
      { name: "Parmesan cheese", amount: "0.25 cup", color: "#FFF9C4" },
      { name: "Croutons", amount: "1.0 cup", color: "#FFF9C4" },
      { name: "Lemon juice", amount: "1.0 tbsp", color: "#FFF9C4" },
      { name: "Black pepper", amount: "0.5 tsp", color: "#C8E6C9" },
    ],
    instructions: [
      "Wash and chop romaine lettuce into bite-sized pieces.",
      "Dry lettuce thoroughly using salad spinner or paper towels.",
      "Toss lettuce with Caesar dressing until well coated.",
      "Add croutons and toss gently.",
      "Top with freshly grated parmesan cheese.",
      "Squeeze lemon juice and grind black pepper before serving.",
    ],
  },
  "37": {
    id: "37", title: "Greek Salad", category: ["Salads", "Veg"],
    time: "10 mins", type: "SALADS",
    image: "https://www.simplyrecipes.com/thmb/0NrKQlJ691l6L9tZXpL06uOuWis=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Simply-Recipes-Easy-Greek-Salad-LEAD-2-4601eff771fd4de38f9722e8cafc897a.jpg",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Easy",
    ingredients: [
      { name: "Cucumber", amount: "1 unit", color: "#C8E6C9" },
      { name: "Cherry tomatoes", amount: "1.5 cups", color: "#FFCDD2" },
      { name: "Red onion", amount: "0.5 unit", color: "#FFCDD2" },
      { name: "Kalamata olives", amount: "0.5 cup", color: "#C8E6C9" },
      { name: "Feta cheese", amount: "150 g", color: "#E1F5FE" },
      { name: "Olive oil", amount: "3.0 tbsp", color: "#FFF9C4" },
    ],
    instructions: [
      "Chop cucumber, tomatoes, and red onion into chunks.",
      "Combine all vegetables in a large bowl.",
      "Add kalamata olives and toss gently.",
      "Crumble feta cheese over the top.",
      "Drizzle with olive oil and sprinkle oregano.",
      "Season with salt and pepper. Serve immediately.",
    ],
  },
  "38": {
    id: "38", title: "Waldorf Salad", category: ["Salads", "Veg"],
    time: "15 mins", type: "SALADS",
    image: "https://www.tamingtwins.com/wp-content/uploads/2025/05/Waldorf-Salad-7.jpg",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Easy",
    ingredients: [
      { name: "Apples", amount: "2 units", color: "#C8E6C9" },
      { name: "Celery stalks", amount: "3 units", color: "#C8E6C9" },
      { name: "Walnuts", amount: "0.5 cup", color: "#FFF9C4" },
      { name: "Grapes", amount: "1.0 cup", color: "#FFCDD2" },
      { name: "Mayonnaise", amount: "4.0 tbsp", color: "#E1F5FE" },
      { name: "Lemon juice", amount: "1.0 tbsp", color: "#FFF9C4" },
    ],
    instructions: [
      "Dice apples and toss immediately with lemon juice.",
      "Slice celery into thin pieces.",
      "Halve the grapes and roughly chop walnuts.",
      "Mix mayonnaise with a pinch of salt and pepper.",
      "Combine all ingredients and fold in dressing.",
      "Chill 30 minutes before serving on lettuce leaves.",
    ],
  },
  "39": {
    id: "39", title: "Potato Salad", category: ["Salads", "Veg", "Vegan"],
    time: "20 mins", type: "SALADS",
    image: "https://www.allrecipes.com/thmb/VlNKh_ty-dSN9Kl0m3qkW-C3X1U=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/232864-potato-salad-VAT-008-4x3-7aa460185c7b45adbdf17c5a2425c3cc.jpg",
    isVeg: true, isVegan: true, servings: 6, difficulty: "Easy",
    ingredients: [
      { name: "Potatoes", amount: "6 units", color: "#FFF9C4" },
      { name: "Red onion", amount: "0.5 unit", color: "#FFCDD2" },
      { name: "Celery", amount: "2 stalks", color: "#C8E6C9" },
      { name: "Vegan mayo", amount: "0.5 cup", color: "#E1F5FE" },
      { name: "Mustard", amount: "1.0 tbsp", color: "#FFF9C4" },
      { name: "Apple cider vinegar", amount: "2.0 tbsp", color: "#FFF9C4" },
    ],
    instructions: [
      "Boil potatoes until tender, about 15 minutes. Let cool.",
      "Dice cooled potatoes, red onion, and celery.",
      "Whisk together mayo, mustard, and vinegar.",
      "Season dressing with salt, pepper, and paprika.",
      "Fold dressing into potato mixture gently.",
      "Refrigerate at least 1 hour before serving.",
    ],
  },
  "40": {
    id: "40", title: "Fruit Salad", category: ["Salads", "Veg", "Vegan"],
    time: "10 mins", type: "SALADS",
    image: "https://www.modernhoney.com/wp-content/uploads/2023/05/Fruit-Salad-10.jpg",
    isVeg: true, isVegan: true, servings: 6, difficulty: "Easy",
    ingredients: [
      { name: "Strawberries", amount: "1.0 cup", color: "#FFCDD2" },
      { name: "Blueberries", amount: "1.0 cup", color: "#C8E6C9" },
      { name: "Mango", amount: "1 unit", color: "#FFF9C4" },
      { name: "Kiwi", amount: "2 units", color: "#C8E6C9" },
      { name: "Pineapple chunks", amount: "1.0 cup", color: "#FFF9C4" },
      { name: "Lime juice", amount: "2.0 tbsp", color: "#FFF9C4" },
      { name: "Honey", amount: "1.0 tbsp", color: "#FFF9C4" },
    ],
    instructions: [
      "Wash and hull strawberries, slice in halves.",
      "Peel and dice mango and kiwi.",
      "Combine all fruits in a large bowl.",
      "Mix lime juice and honey in a small bowl.",
      "Drizzle dressing over fruits and toss gently.",
      "Serve immediately or chill for up to 2 hours.",
    ],
  },
  "41": {
    id: "41", title: "Gulab Jamun", category: ["Desserts", "Veg"],
    time: "20 mins", type: "DESSERTS",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTf9bdPkqtZb3UZDUAxgb48p7l9plswdrQ6w&s",
    isVeg: true, isVegan: false, servings: 6, difficulty: "Medium",
    ingredients: [
      { name: "Milk powder", amount: "1.0 cup", color: "#E1F5FE" },
      { name: "All-purpose flour", amount: "3.0 tbsp", color: "#FFF9C4" },
      { name: "Sugar", amount: "2.0 cups", color: "#FFF9C4" },
      { name: "Water", amount: "1.5 cups", color: "#E1F5FE" },
      { name: "Rose water", amount: "1.0 tsp", color: "#FFCDD2" },
      { name: "Cardamom powder", amount: "0.5 tsp", color: "#C8E6C9" },
      { name: "Oil for frying", amount: "2.0 cups", color: "#FFF9C4" },
    ],
    instructions: [
      "Make sugar syrup with sugar, water, and rose water. Simmer 5 mins.",
      "Mix milk powder with flour and cardamom.",
      "Add just enough milk to make soft dough.",
      "Roll dough into smooth small balls without cracks.",
      "Deep fry on low heat until dark golden brown.",
      "Soak fried balls in warm sugar syrup for at least 2 hours.",
    ],
  },
  "42": {
    id: "42", title: "Rasgulla", category: ["Desserts", "Veg"],
    time: "25 mins", type: "DESSERTS",
    image: "https://cdn1.foodviva.com/static-content/food-images/desserts-sweets-recipes/rasgulla/rasgulla.jpg",
    isVeg: true, isVegan: false, servings: 6, difficulty: "Hard",
    ingredients: [
      { name: "Full fat milk", amount: "1 liter", color: "#E1F5FE" },
      { name: "Lemon juice", amount: "3.0 tbsp", color: "#FFF9C4" },
      { name: "Sugar", amount: "1.5 cups", color: "#FFF9C4" },
      { name: "Water", amount: "3.0 cups", color: "#E1F5FE" },
      { name: "Rose water", amount: "0.5 tsp", color: "#FFCDD2" },
      { name: "Cardamom pods", amount: "2 units", color: "#C8E6C9" },
    ],
    instructions: [
      "Boil milk, add lemon juice to curdle. Strain and rinse chhena.",
      "Knead chhena 10 minutes until smooth and non-sticky.",
      "Roll into smooth balls without any cracks.",
      "Make sugar syrup with sugar, water, and cardamom. Bring to boil.",
      "Drop chhena balls into boiling syrup, cover and cook 15 mins.",
      "Let cool in syrup. Refrigerate and serve chilled.",
    ],
  },
  "43": {
    id: "43", title: "Chocolate Brownie", category: ["Desserts", "Veg"],
    time: "30 mins", type: "DESSERTS",
    image: "https://www.thecookingcollective.com.au/wp-content/uploads/2022/09/triple-chocolate-brownies-3.jpg",
    isVeg: true, isVegan: false, servings: 9, difficulty: "Easy",
    ingredients: [
      { name: "Dark chocolate", amount: "200 g", color: "#C8E6C9" },
      { name: "Butter", amount: "0.5 cup", color: "#FFF9C4" },
      { name: "Sugar", amount: "1.5 cups", color: "#FFF9C4" },
      { name: "Eggs", amount: "3 units", color: "#FFF9C4" },
      { name: "All-purpose flour", amount: "0.75 cup", color: "#E1F5FE" },
      { name: "Cocoa powder", amount: "3.0 tbsp", color: "#C8E6C9" },
    ],
    instructions: [
      "Preheat oven to 350°F (175°C). Line 9x9 pan with parchment.",
      "Melt chocolate and butter together, let cool slightly.",
      "Whisk sugar into chocolate mixture.",
      "Beat in eggs one at a time.",
      "Fold in flour and cocoa powder until just combined.",
      "Pour into pan and bake 25-30 mins. Cool before cutting.",
    ],
  },
  "44": {
    id: "44", title: "Ice Cream", category: ["Desserts", "Veg"],
    time: "5 mins", type: "DESSERTS",
    image: "https://funcakes.com/content/uploads/2023/06/Ice-cream-recipe-960x960-c-default.jpg",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Easy",
    ingredients: [
      { name: "Heavy cream", amount: "2.0 cups", color: "#E1F5FE" },
      { name: "Condensed milk", amount: "1.0 cup", color: "#FFF9C4" },
      { name: "Vanilla extract", amount: "2.0 tsp", color: "#FFF9C4" },
      { name: "Pinch of salt", amount: "1 pinch", color: "#E1F5FE" },
    ],
    instructions: [
      "Whip heavy cream to stiff peaks.",
      "Fold in condensed milk, vanilla, and salt gently.",
      "Pour into a freezer-safe container.",
      "Cover surface with plastic wrap.",
      "Freeze for at least 6 hours or overnight.",
      "Scoop and serve with desired toppings.",
    ],
  },
  "45": {
    id: "45", title: "Fruit Custard", category: ["Desserts", "Veg"],
    time: "15 mins", type: "DESSERTS",
    image: "https://delishbite.in/wp-content/uploads/2023/03/Blog_1-2.jpg",
    isVeg: true, isVegan: false, servings: 4, difficulty: "Easy",
    ingredients: [
      { name: "Full fat milk", amount: "2.0 cups", color: "#E1F5FE" },
      { name: "Custard powder", amount: "3.0 tbsp", color: "#FFF9C4" },
      { name: "Sugar", amount: "4.0 tbsp", color: "#FFF9C4" },
      { name: "Mixed fruits", amount: "2.0 cups", color: "#FFCDD2" },
      { name: "Vanilla essence", amount: "0.5 tsp", color: "#FFF9C4" },
    ],
    instructions: [
      "Mix custard powder with 4 tbsp cold milk to smooth paste.",
      "Heat remaining milk with sugar until just boiling.",
      "Add custard paste slowly, stirring constantly.",
      "Cook on low heat until thick, about 5 minutes.",
      "Remove from heat, add vanilla, and let cool completely.",
      "Fold in mixed fruits and refrigerate 1 hour before serving.",
    ],
  },
};

export default function ExploreScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [servings, setServings] = useState(2);
  const [toastVisible, setToastVisible] = useState(false);
  const toastAnim = useRef(new Animated.Value(0)).current;

  const recipeId = params.id as string;
  const recipe = recipeId ? recipeDatabase[recipeId] : null;

  useEffect(() => {
    if (recipe) {
      setServings(recipe.servings || 2);
    }
  }, [recipeId]);

  const showToast = () => {
    setToastVisible(true);
    Animated.sequence([
      Animated.timing(toastAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.delay(1500),
      Animated.timing(toastAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => setToastVisible(false));
  };

  const handleFavorite = () => {
    if (recipe) {
      toggleFavorite(recipe);
      showToast();
    }
  };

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
      default: return "#2D6A4F";
    }
  };

  const scaleAmount = (amount: string): string => {
    const baseServings = recipe?.servings || 2;
    const match = amount.match(/^([\d.]+)\s*(.*)$/);
    if (match) {
      const num = parseFloat(match[1]);
      const unit = match[2];
      const scaled = (num / baseServings) * servings;
      const rounded = Math.round(scaled * 10) / 10;
      return `${rounded} ${unit}`.trim();
    }
    return amount;
  };

  // No recipe selected - show discover landing
  if (!recipe) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f5f5f0" />
        <View style={styles.discoverHeader}>
          <Text style={styles.discoverTitle}>Discover</Text>
          <Text style={styles.discoverSubtitle}>Tap "View Recipe" on any dish to see full details here.</Text>
        </View>
        <View style={styles.emptyDiscover}>
          <Ionicons name="compass-outline" size={80} color="#ccc" />
          <Text style={styles.emptyDiscoverText}>No recipe selected yet</Text>
          <TouchableOpacity style={styles.goHomeBtn} onPress={() => router.push("/")}>
            <Text style={styles.goHomeBtnText}>Browse Recipes</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Toast Notification */}
      {toastVisible && (
        <Animated.View style={[styles.toast, { opacity: toastAnim }]}>
          <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
          <Text style={styles.toastText}>
            {isFavorite(recipe.id) ? "Added to FlavourBook!" : "Removed from FlavourBook!"}
          </Text>
        </Animated.View>
      )}

      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: recipe.image }} style={styles.heroImage} />
          <View style={styles.heroOverlay} />

          {/* Back Button */}
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="#333" />
          </TouchableOpacity>

          {/* Heart Button */}
          <TouchableOpacity style={styles.heartButton} onPress={handleFavorite}>
            <Ionicons
              name={isFavorite(recipe.id) ? "heart" : "heart-outline"}
              size={24}
              color={isFavorite(recipe.id) ? "#E91E63" : "#333"}
            />
          </TouchableOpacity>

          {/* Category Badge on image */}
          <View style={[styles.categoryBadgeOnImage, { backgroundColor: getCategoryColor(recipe.type) }]}>
            <Ionicons name="leaf-outline" size={12} color="#fff" />
            <Text style={styles.categoryBadgeText}>{recipe.type}</Text>
          </View>
        </View>

        {/* Detail Card */}
        <View style={styles.detailCard}>
          {/* Title */}
          <Text style={styles.recipeTitle}>{recipe.title}</Text>

          {/* Meta Info */}
          <View style={styles.metaRow}>
            <View style={styles.metaChip}>
              <Ionicons name="time-outline" size={14} color="#666" />
              <Text style={styles.metaText}>{recipe.time}</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="people-outline" size={14} color="#666" />
              <Text style={styles.metaText}>{recipe.servings} Servings</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="bar-chart-outline" size={14} color="#666" />
              <Text style={styles.metaText}>{recipe.difficulty}</Text>
            </View>
          </View>

          {/* Servings Adjuster */}
          <View style={styles.servingsBox}>
            <View>
              <Text style={styles.servingsLabel}>ADJUST SERVINGS</Text>
              <Text style={styles.servingsSubtext}>Scale ingredients automatically</Text>
            </View>
            <View style={styles.servingsControls}>
              <TouchableOpacity
                style={styles.servingsBtn}
                onPress={() => setServings(Math.max(1, servings - 1))}
              >
                <Text style={styles.servingsBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.servingsCount}>{servings}</Text>
              <TouchableOpacity
                style={styles.servingsBtn}
                onPress={() => setServings(servings + 1)}
              >
                <Text style={styles.servingsBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Ingredients */}
          <Text style={styles.sectionTitle}>Ingredients</Text>
          <View style={styles.ingredientsList}>
            {recipe.ingredients?.map((ingredient, index) => (
              <View key={index} style={styles.ingredientRow}>
                <View style={[styles.ingredientDot, { backgroundColor: ingredient.color === "#FFCDD2" ? "#F44336" : ingredient.color === "#C8E6C9" ? "#4CAF50" : "#9E9E9E" }]} />
                <Text style={styles.ingredientName}>{ingredient.name}</Text>
                <View style={[styles.ingredientAmountBadge, { backgroundColor: ingredient.color }]}>
                  <Text style={styles.ingredientAmount}>{scaleAmount(ingredient.amount)}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Instructions */}
          <Text style={styles.sectionTitle}>Instructions</Text>
          <View style={styles.instructionsList}>
            {recipe.instructions?.map((step, index) => (
              <View key={index} style={styles.instructionRow}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.instructionText}>{step}</Text>
              </View>
            ))}
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Save to Favourites Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.saveButton} onPress={handleFavorite}>
          <Ionicons
            name={isFavorite(recipe.id) ? "heart" : "heart-outline"}
            size={20}
            color="#fff"
          />
          <Text style={styles.saveButtonText}>
            {isFavorite(recipe.id) ? "SAVED TO FAVOURITES" : "SAVE TO FAVOURITES"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f0" },

  // Discover empty state
  discoverHeader: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 10 },
  discoverTitle: { fontSize: 30, fontWeight: "bold", color: "#222" },
  discoverSubtitle: { fontSize: 14, color: "#888", marginTop: 6 },
  emptyDiscover: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 80 },
  emptyDiscoverText: { fontSize: 16, color: "#aaa", marginTop: 16, marginBottom: 24 },
  goHomeBtn: { backgroundColor: "#2D6A4F", paddingHorizontal: 28, paddingVertical: 14, borderRadius: 30 },
  goHomeBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },

  // Hero
  heroContainer: { position: "relative", height: 320 },
  heroImage: { width: "100%", height: 320, resizeMode: "cover" },
  heroOverlay: { position: "absolute", bottom: 0, left: 0, right: 0, height: 80, backgroundColor: "transparent" },
  backButton: {
    position: "absolute", top: 50, left: 16,
    backgroundColor: "#fff", borderRadius: 20, width: 40, height: 40,
    justifyContent: "center", alignItems: "center",
    shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 4, elevation: 3,
  },
  heartButton: {
    position: "absolute", top: 50, right: 16,
    backgroundColor: "#fff", borderRadius: 20, width: 40, height: 40,
    justifyContent: "center", alignItems: "center",
    shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 4, elevation: 3,
  },
  categoryBadgeOnImage: {
    position: "absolute", bottom: 16, left: 16,
    flexDirection: "row", alignItems: "center", gap: 4,
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20,
  },
  categoryBadgeText: { color: "#fff", fontSize: 11, fontWeight: "700", letterSpacing: 0.5 },

  // Detail Card
  detailCard: {
    backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28,
    marginTop: -20, paddingHorizontal: 20, paddingTop: 24,
  },
  recipeTitle: { fontSize: 30, fontWeight: "bold", color: "#2D6A4F", marginBottom: 16, lineHeight: 36 },
  metaRow: { flexDirection: "row", gap: 10, marginBottom: 20, flexWrap: "wrap" },
  metaChip: {
    flexDirection: "row", alignItems: "center", gap: 5,
    backgroundColor: "#f0f0f0", paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20,
  },
  metaText: { fontSize: 13, color: "#555", fontWeight: "500" },

  // Servings
  servingsBox: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    backgroundColor: "#f7f7f5", borderRadius: 14, padding: 16, marginBottom: 24,
  },
  servingsLabel: { fontSize: 11, fontWeight: "700", color: "#888", letterSpacing: 0.5 },
  servingsSubtext: { fontSize: 13, color: "#444", marginTop: 3 },
  servingsControls: { flexDirection: "row", alignItems: "center", gap: 16 },
  servingsBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "#fff", justifyContent: "center", alignItems: "center",
    shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 3, elevation: 2,
  },
  servingsBtnText: { fontSize: 20, color: "#333", fontWeight: "300" },
  servingsCount: { fontSize: 22, fontWeight: "bold", color: "#222", minWidth: 24, textAlign: "center" },

  // Ingredients
  sectionTitle: { fontSize: 22, fontWeight: "bold", color: "#222", marginBottom: 16 },
  ingredientsList: { marginBottom: 28 },
  ingredientRow: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#fafafa", borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 13, marginBottom: 8, gap: 10,
  },
  ingredientDot: { width: 8, height: 8, borderRadius: 4 },
  ingredientName: { flex: 1, fontSize: 14, color: "#333" },
  ingredientAmountBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  ingredientAmount: { fontSize: 12, color: "#2D6A4F", fontWeight: "700" },

  // Instructions
  instructionsList: { marginBottom: 20 },
  instructionRow: { flexDirection: "row", gap: 12, marginBottom: 16 },
  stepNumber: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: "#2D6A4F", justifyContent: "center", alignItems: "center", flexShrink: 0,
  },
  stepNumberText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  instructionText: { flex: 1, fontSize: 14, color: "#444", lineHeight: 22 },

  // Bottom Bar
  bottomBar: {
    position: "absolute", bottom: 0, left: 0, right: 0,
    backgroundColor: "#fff", paddingHorizontal: 20, paddingVertical: 14,
    paddingBottom: 28, borderTopWidth: 1, borderTopColor: "#eee",
  },
  saveButton: {
    backgroundColor: "#2D6A4F", flexDirection: "row", alignItems: "center",
    justifyContent: "center", paddingVertical: 16, borderRadius: 30, gap: 10,
  },
  saveButtonText: { color: "#fff", fontSize: 14, fontWeight: "700", letterSpacing: 0.5 },

  // Toast
  toast: {
    position: "absolute", top: 60, alignSelf: "center",
    backgroundColor: "#222", flexDirection: "row", alignItems: "center",
    paddingHorizontal: 20, paddingVertical: 12, borderRadius: 30, gap: 8, zIndex: 999,
  },
  toastText: { color: "#fff", fontSize: 14, fontWeight: "600" },
});