import { useState } from "react";
import RecipeList from "./RecipeList";
import RecipeFilter from "./RecipeFilter";
import RecipeForm from "./RecipeForm";
import Pagination from "./Pagination";
import Aide from "./Aide";

export default function MainPage(props) {
  const [showForm, setShowForm] = useState(false);
  const [editRecipe, seteditRecipe] = useState(null);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 3;

  const filtered = props.recipes.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) &&
      (categoryFilter === "" || r.category === categoryFilter)
  );

  const indexLast = currentPage * perPage;
  const indexFirst = indexLast - perPage;
  const currentRecipes = filtered.slice(indexFirst, indexLast);

  return (
    <div className="container">
      <h1 className="titre">Creative Recipe Builder 🍽️</h1>

      <RecipeFilter
        search={search}
        setSearch={setSearch}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
      />

      <button
        className="create-btn"
        onClick={() => {
          seteditRecipe(null);
          setShowForm(true);
        }}
      >
        ➕ Créer une recette
      </button>

      <RecipeList
        recipes={currentRecipes}
        deleteRecipe={props.deleteRecipe}
        duplicateRecipe={props.duplicateRecipe}
        onEdit={(rec) => {
          seteditRecipe(rec);
          setShowForm(true);
        }}
      />
      
      <Aide />

      <Pagination
        total={filtered.length}
        perPage={perPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {showForm && (
        <RecipeForm
          closeForm={() => setShowForm(false)}
          addRecipe={props.addRecipe}
          updateRecipe={props.updateRecipe}
          editRecipe={editRecipe}
        />
      )}
    </div>
  );
}
