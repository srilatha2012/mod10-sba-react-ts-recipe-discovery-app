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