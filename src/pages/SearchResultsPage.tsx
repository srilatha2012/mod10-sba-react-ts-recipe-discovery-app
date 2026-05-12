import { useSearchParams } from "react-router-dom";
import type { MealsResponse } from "../types/recipeTypes";
import useFetch from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import RecipeCard from "../components/RecipeCard";

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";

  const { data, loading, error } = useFetch<MealsResponse>(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );

  if (loading) return <Spinner />;

  if (error) return <ErrorMessage message={error} />;

  const meals = data?.meals || [];

  return (
    <div>
      <h1>Search Results for: {query}</h1>

      {meals.length === 0 ? (
        <p>No recipes found.</p>
      ) : (
        <div className="recipes-grid">
          {meals.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
}