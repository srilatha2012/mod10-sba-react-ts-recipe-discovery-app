import { Link } from "react-router-dom";
import type { RecipeCardProps } from "../types/recipeTypes";

export default function RecipeCard({meal} : RecipeCardProps) {

    return (
      <Link to = {`/recipe/${meal.idMeal}`} className="recipe-card">
        <img 
          src= {meal.strMealThumb}
          alt= {meal.strMeal}
        />
        <h3>{meal.strMeal}</h3>
      </Link>
    );

}