export default function RecipeItem(props) {
  return (
    <div className="card">

      {props.recipe.image && (
        <img
          src={props.recipe.image}
          alt="recette img"
          className="card-img"
        />
      )}

      <span className="category">{props.recipe.category}</span>

      <h2 className="title">{props.recipe.name}</h2>

      <p className="description">{props.recipe.description}</p>

      <p className="ingredients-title"><b>Ingrédients :</b></p>

      <ul className="ingredients-list">
        {props.recipe.ingredients.map((ing, i) => (
          <li key={i} className="ingredient-item">{ing}</li>
        ))}
      </ul>

      <p className="difficulty">
        <b>Difficulté : </b>
        {"🔥".repeat(props.recipe.difficulty)}
      </p>

      <p className="createdAt">
        🕒 Créé le : {props.recipe.createdAt}
      </p>

      <div className="buttons">
        <button className="btn-edit" onClick={props.onEdit}>Modifier</button>
        <button
          className="btn-duplicate"
          onClick={() => props.duplicateRecipe(props.recipe)}
        >
          Dupliquer
        </button>
        <button
          className="btn-delete"
          onClick={() => props.deleteRecipe(props.recipe.id)}
        >
          Supprimer
        </button>
      </div>

    </div>
  );
}