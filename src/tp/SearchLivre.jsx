export default function SearchLivre({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Rechercher titre..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
