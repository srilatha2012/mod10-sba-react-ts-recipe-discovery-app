import { createContext, useContext } from "react";
import type { FavoritesContextType } from "../types/recipeTypes";
import useLocalStorage from "../hooks/useLocalStorage";

//Favorites custom context to manage the users list of favorite recipes globally
export const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);
export function FavoritesProvider({ children }: { children: React.ReactNode }) {
    const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>("favoriteRecipes", []);

    function addFavorite(recipeId: string) {
        setFavoriteIds((prevIds) => {
            if (prevIds.includes(recipeId)) {
                return prevIds;
            }

            return [...prevIds, recipeId];
        });
    }
    function removeFavorite(recipeId: string) {
        setFavoriteIds((prevIds) => prevIds.filter((id) => id !== recipeId));

    }
    function isFavorite(recipeId: string) {
        return favoriteIds.includes(recipeId);
    }

    return (
        <FavoritesContext.Provider
            value={{
                favoriteIds,
                addFavorite,
                removeFavorite,
                isFavorite,
            }}>
            {children}
        </FavoritesContext.Provider>
    )
}

export function useFavorites() {
    const context = useContext(FavoritesContext);
    if (!context) {
        throw new Error("useFavorites must be used inside FavoritesProvider")
    }
    return context;
}