import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import type { RecipeDetailsResponse } from "../types/recipeTypes";
import { useFavorites } from "../contexts/FavoritesContext";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

export function RecipeDetailPage() {
    const { recipeId } = useParams<{ recipeId: string }>();

    const { addFavorite, removeFavorite, isFavorite } = useFavorites();

    const { data, loading, error } = useFetch<RecipeDetailsResponse>(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
    );

    if (loading) return <Spinner />;

    if (error) return <ErrorMessage message={error} />;

    const recipe = data?.meals?.[0];

    if (!recipe) return <ErrorMessage message="Recipe not found." />;

    const favorite = isFavorite(recipe.idMeal);
     const recipeIdValue = recipe.idMeal;

    function handleFavoriteClick() {
        if (favorite) {
            removeFavorite(recipeIdValue);
        } else {
            addFavorite(recipeIdValue);
        }
    }

    return (
        <div>
            <h1>{recipe.strMeal}</h1>

            <img src={recipe.strMealThumb} alt={recipe.strMeal} width="300" />

            <br />

            <button onClick={handleFavoriteClick}>
                {favorite ? "Remove from Favorites" : "Add to Favorites"}
            </button>

            <p>
                <strong>Category:</strong> {recipe.strCategory}
            </p>

            <p>
                <strong>Area:</strong> {recipe.strArea}
            </p>

            <h2>Instructions</h2>
            <p>{recipe.strInstructions}</p>

            <h2>Ingredients</h2>
            <ul>
                {Array.from({ length: 20 }, (_, index) => {
                    const ingredient = recipe[`strIngredient${index + 1}`];
                    const measure = recipe[`strMeasure${index + 1}`];

                    if (!ingredient || ingredient.trim() === "") {
                        return null;
                    }

                    return (
                        <li key={index}>
                            {ingredient} - {measure}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}