# React + TypeScript + Vite

## Description 
Recipe Discovery App is a React and TypeScript application that allows users to explore recipes using TheMealDB API

Users can:
- Browse recipe categories
- View recipes by category
- Search recipes by name
- View recipe details
- Add and remove favorite recipes
- Store favorites using localStorage

## Features
- Home page with recipe categories
- Dynamic category pages
- Recipe details page
- Favorites page
- Search functionality
- Reusable components
- Loading and error handling 
- Responsive UI

## Technologies used
- React
- TypeScript
- React Router DOM
- Context API
- Custom Hooks
- CSS


## Reflection
1. The most challenging part of the project for you
The most challenging part of the project was implementing the Favorites feature using Context API and localStorage

2. A brief explanation of a design decision you made (e.g., why you structured a hook a certain way, how you decided to manage a piece of state).
I created reusable custom hooks like useFetch and useLocalStorage to keep the code cleaner and reusable. I also used Context API for favorites management so that favorite recipe could be accessed from any page without prop drilling.
