export type FavoritesContextType = {
   favoriteIds : string[];
   addFavorite :(recipeId: string) => void;
   removeFavorite : (recipeId : string) => void;
   isFavorite : (recipeId: string) => boolean;
 };