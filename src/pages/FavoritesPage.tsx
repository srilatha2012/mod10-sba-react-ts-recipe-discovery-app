import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../contexts/FavoritesContext";
import type { Meal } from "../types/recipeTypes";
import RecipeCard from "../components/RecipeCard";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const [favoriteMeals, setFavoriteMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadFavorites() {
      try {
        setLoading(true);
        setError("");

        const results = await Promise.all(
          favoriteIds.map(async (id) => {
            const response = await fetch(
              `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
            );

            if (!response.ok) {
              throw new Error("Failed to fetch favorite recipes.");
            }

            const data = await response.json();
            return data.meals[0];
          })
        );

        setFavoriteMeals(results);
      } catch (err) {
        setError("Could not load favorite recipes.");
      } finally {
        setLoading(false);
      }
    }

    if (favoriteIds.length > 0) {
      loadFavorites();
    } else {
      setFavoriteMeals([]);
    }
  }, [favoriteIds]);

  if (loading) return <Spinner />;

  if (error) return <ErrorMessage message={error} />;

  if (favoriteIds.length === 0) {
    return (
      <div>
        <h1>Favorites</h1>
        <p>No favorites yet. Browse recipes and add some!</p>
        <Link to="/">Browse Recipes</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>My Favorite Recipes</h1>

      <div className="recipes-grid">
        {favoriteMeals.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}