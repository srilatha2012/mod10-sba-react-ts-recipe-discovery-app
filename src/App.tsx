import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from "./components/Navbar"
import { HomePage } from './pages/HomePage'
import { CategoryPage } from './pages/CategoryPage'
import { RecipeDetailPage } from './pages/RecipeDetailPage'
import { FavoritesPage } from './pages/FavoritesPage'
import { SearchResultsPage } from './pages/SearchResultsPage'

function App() {
  
  return (
    <>
    <Navbar/>
     <h1>Recipe Discovery App</h1>
     <Routes>
      <Route path = "/" element = {<HomePage/>}/>
      <Route path = "/category/:categoryName" element = {<CategoryPage/>}/>
      <Route path = "/recipe/:recipeId" element = {<RecipeDetailPage/>}/>
      <Route path = "/favorites" element = {<FavoritesPage/>}/>
      <Route path = "/search" element = {<SearchResultsPage/>}/>
     </Routes>
    </>
  )
}

export default App
