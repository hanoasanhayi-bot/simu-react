import { useState, useEffect } from "react";

export default function RecipeForm(props) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Entrée");
  const [ingredients, setIngredients] = useState([""]);
  const [difficulty, setDifficulty] = useState(1);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (props.editRecipe) {
      setName(props.editRecipe.name);
      setCategory(props.editRecipe.category);
      setIngredients(props.editRecipe.ingredients);
      setDifficulty(props.editRecipe.difficulty);
      setDescription(props.editRecipe.description);
      setImage(props.editRecipe.image);
    }
  }, [props.editRecipe]);

  const Sub = (e) => {
    e.preventDefault();

    const recipe = {
      id: props.editRecipe ? props.editRecipe.id : Date.now(),
      name,
      category,
      ingredients,
      difficulty,
      description,
      image,
      createdAt: props.editRecipe
        ? props.editRecipe.createdAt
        : new Date().toLocaleString(),
    };

    if (props.editRecipe) props.updateRecipe(recipe);
    else props.addRecipe(recipe);

    props.closeForm();
  };

  const img = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const updateIngredient = (i, value) => {
    const copy = [...ingredients];
    copy[i] = value;
    setIngredients(copy);
  };

  return (
    <div className="modal">
      <form className="form" onSubmit={Sub}>
        <h2 className="form-title">
          {props.editRecipe ? "Modifier" : "Créer"} une recette
        </h2>

        <input
          className="form-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nom"
          required
        />

        <select
          className="form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Entrée</option>
          <option>Plat</option>
          <option>Dessert</option>
          <option>Boisson</option>
        </select>

        <h4 className="ingredients-title">Ingrédients</h4>

        {ingredients.map((ing, i) => (
          <div key={i} className="ingredient">
            <input
              className="ingredient-input"
              value={ing}
              onChange={(e) => updateIngredient(i, e.target.value)}
            />
            <button
              type="button"
              className="ingredient-delete"
              onClick={() =>
                setIngredients(ingredients.filter((_, index) => index !== i))
              }
            >
              Supp
            </button>
          </div>
        ))}

        <button
          type="button"
          className="add-ingredient"
          onClick={() => setIngredients([...ingredients, ""])}
        >
          + Ajouter ingrédient
        </button>

        <input
          type="number"
          min="1"
          max="5"
          className="form-difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        />

        <textarea
          className="form-textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />

        <input
          type="file"
          className="form-file"
          onChange={img}
        />

        <div className="form-buttons">
          <button className="btn-submit" type="submit">Valider</button>
          <button className="btn-close" type="button" onClick={props.closeForm}>
            Fermer
          </button>
        </div>
      </form>
    </div>
  );
}