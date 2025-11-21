export default function RecipeFilter(props) {
  return (
    <div className="filter-bar">
      <input
        className="filter-search"
        placeholder="Rechercher..."
        value={props.search}
        onChange={(e) => props.setSearch(e.target.value)}
      />

      <select
        className="filter-select"
        value={props.categoryFilter}
        onChange={(e) => props.setCategoryFilter(e.target.value)}
      >
        <option value="">Toutes catégories</option>
        <option>Entrée</option>
        <option>Plat</option>
        <option>Dessert</option>
        <option>Boisson</option>
      </select>
    </div>
  );
}

