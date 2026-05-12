import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import type { MealsResponse } from "../types/recipeTypes";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import RecipeCard from "../components/RecipeCard";

export function CategoryPage() {
  const { categoryName } = useParams<{ categoryName: string }>();

  const { data, loading, error } = useFetch<MealsResponse>(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
  );

  if (loading) return <Spinner />;

  if (error) return <ErrorMessage message={error} />;

  const meals = data?.meals || [];

  return (
    <div>
      <h1>{categoryName} Recipes</h1>

      <div className="recipes-grid">
        {meals.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}