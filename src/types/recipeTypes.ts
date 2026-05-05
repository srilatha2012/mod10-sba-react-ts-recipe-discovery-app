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