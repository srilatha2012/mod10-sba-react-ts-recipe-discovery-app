export type FavoritesContextType = {
   favoriteIds : string[];
   addFavorite :(recipeId: string) => void;
   removeFavorite : (recipeId : string) => void;
   isFavorite : (recipeId: string) => boolean;
 };

 export type Category = {
    idCategory : string;
    strCategory : string;
    strCategoryThumb : string;
    strCategoryDescription : string;
 }

 export type CategoriesResponse = {
    categories : Category[];
 }

 export type Meal = {
   idMeal : string;
   strMeal : string;
   strMealThumb : string;
 }

 export type MealsResponse = {
   meals : Meal[];
 }

 export type RecipeDetails = {
   idMeal : string;
   strMeal : string;
   strMealThumb : string;
   strCategory : string;
   strArea : string;
   strInstructions : string;
   [key : string] : string;
 }

 export type RecipeDetailsResponse = {
   meals : RecipeDetails[] | null;
 }

 export type RecipeCardProps = {
   meal : Meal;
 }

 export type ErrorMessageProps = {
    message?: string
 }
 