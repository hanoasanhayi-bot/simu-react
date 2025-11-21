export default function FiltreGenre({ genre, setGenre }) {
  return (
    <select value={genre} onChange={(e) => setGenre(e.target.value)}>
      <option value="">Tous les genres</option>
      <option value="Classic">Classic</option>
      <option value="Romance">Romance</option>
      <option value="Dystopian">Dystopian</option>
      <option value="Adventure">Adventure</option>
      <option value="Historical Fiction">Historical Fiction</option>
      <option value="Philosophical Fiction">Philosophical Fiction</option>
    </select>
  );
}
