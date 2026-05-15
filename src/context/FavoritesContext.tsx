import React, { createContext, useContext, useState } from "react";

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

interface FavoritesContextType {
  favoriteRecipes: Recipe[];
  toggleFavorite: (recipe: Recipe) => void;
  isFavorite: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType>({
  favoriteRecipes: [],
  toggleFavorite: () => {},
  isFavorite: () => false,
});

export const FavoritesProvider = ({ children }: { children: React.ReactNode }) => {
  const [favoriteRecipes, setFavoriteRecipes] = useState<Recipe[]>([]);

  const toggleFavorite = (recipe: Recipe) => {
    setFavoriteRecipes((prev) =>
      prev.find((r) => r.id === recipe.id)
        ? prev.filter((r) => r.id !== recipe.id)
        : [...prev, recipe]
    );
  };

  const isFavorite = (id: string) => favoriteRecipes.some((r) => r.id === id);

  return (
    <FavoritesContext.Provider value={{ favoriteRecipes, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);