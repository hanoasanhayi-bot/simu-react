import RecipeItem from "./RecipeItem";

export default function RecipeList(props) {
  return (
    <div className="list">
      {props.recipes.map((r) => (
        <RecipeItem
          key={r.id}
          recipe={r}
          deleteRecipe={props.deleteRecipe}
          duplicateRecipe={props.duplicateRecipe}
          onEdit={() => props.onEdit(r)}
          className="item"
        />
      ))}
    </div>
  );
}

