import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch"
import type { MealsResponse } from "../types/recipeTypes";

export function  CategoryPage() {

    const {categoryName} = useParams();

    const {data, loading, error} 
    = useFetch<MealsResponse>(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`);

    if(loading) return <p>Loading Categories</p>
    if(error) return <p>{error}</p>
    return (
        <div>
        <h1>{categoryName} Recipes</h1>
        {
            data?.meals.map((meal) => (
              <Link 
                key={meal.idMeal}
                to={`/recipe/${meal.idMeal}`}
              >
              <img 
                src={meal.strMealThumb}
                alt= {meal.strMeal} />
                <h3>{meal.strMeal}</h3>
              </Link>
            ))}
        </div>
    )
}