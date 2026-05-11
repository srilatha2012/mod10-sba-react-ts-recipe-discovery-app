import { useEffect, useState } from "react";
import { useFavorites } from "../contexts/FavoritesContext";
import type { Meal } from "../types/recipeTypes";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const [favoriteMeals, setFavoriteMeals] = useState<Meal[]>([]);

  useEffect(() => {
    async function loadFavorites() {
      const results = await Promise.all(
        favoriteIds.map(async (id) => {
          const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
          );
          const data = await response.json();
          return data.meals[0];
        })
      );

      setFavoriteMeals(results);
    }

    if (favoriteIds.length > 0) {
      loadFavorites();
    } else {
      setFavoriteMeals([]);
    }
  }, [favoriteIds]);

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
          <Link to={`/recipe/${meal.idMeal}`} key={meal.idMeal}>
            <div>
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <h3>{meal.strMeal}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}