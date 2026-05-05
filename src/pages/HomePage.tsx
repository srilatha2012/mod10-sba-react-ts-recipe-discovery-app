import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch"
import type { CategoriesResponse } from "../types/recipeTypes";

export function HomePage() {

    const { data, loading, error } = useFetch<CategoriesResponse>("https://www.themealdb.com/api/json/v1/1/categories.php");
    if (loading) return <p>Loading Categories...</p>
    if (error) return <p>{error}</p>
    return (
        <div>
            <h1>Recipe Categories</h1>
            <div className="categories-grid">
               {data?.categories.map((category) => (
                <Link
                  key=  {category.idCategory}
                  to={ `/category/${category.strCategory}`}
                >
                <div>
                    <img 
                      src={category.strCategoryThumb} 
                      alt= {category.strCategory} 
                    />
                </div>
                <h2>{category.strCategory}</h2>
                </Link>
                
               ))}
            </div>
        </div>
    )
}