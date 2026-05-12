import { Link, useSearchParams } from "react-router-dom";
import type { MealsResponse } from "../types/recipeTypes";
import useFetch from "../hooks/useFetch";

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";

  const { data, loading, error } = useFetch<MealsResponse>(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );

  if (loading) return <p>Loading search results...</p>;
  if (error) return <p>Something went wrong.</p>;

  const meals = data?.meals || [];

  return (
    <div>
      <h1>Search Results for: {query}</h1>

      {meals.length === 0 ? (
        <p>No recipes found.</p>
      ) : (
        <div className="recipes-grid">
          {meals.map((meal) => (
            <Link to={`/recipe/${meal.idMeal}`} key={meal.idMeal}>
              <div>
                <img src={meal.strMealThumb} alt={meal.strMeal} />
                <h3>{meal.strMeal}</h3>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}