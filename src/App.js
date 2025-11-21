import { useState } from "react";
import MainPage from "./tp4-Recipe/MainPage";
import "./App.css";
import data from "./tp4-Recipe/data";

export default function App() {

  const [recipes, setRecipes] = useState(data);

  const addRecipe = (recipe) => {
    setRecipes([...recipes, recipe]);
  };

  const deleteRecipe = (id) => {
    setRecipes(recipes.filter((r) => r.id !== id));
  };

  const updateRecipe = (updat) => {
    setRecipes(recipes.map((r) => (r.id === updat.id ? updat : r)));
  };

  const duplicateRecipe = (recipe) => {
    const copy = {
      ...recipe,
      id: Date.now(),
      name: recipe.name + " (copie)",
      createdAt: new Date().toLocaleString(),
    };
    setRecipes([...recipes, copy]);
  };

  return (
    <>
      <MainPage
        recipes={recipes}
        addRecipe={addRecipe}
        deleteRecipe={deleteRecipe}
        updateRecipe={updateRecipe}
        duplicateRecipe={duplicateRecipe}
      />
    </>
  );
}