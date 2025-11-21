export default function TriLivre({ tri, setTri }) {
  return (
    <select value={tri} onChange={(e) => setTri(e.target.value)}>
      <option value="">-- Trier --</option>
      <option value="yearAsc">Année ↑</option>
      <option value="yearDesc">Année ↓</option>
      <option value="rateAsc">Note ↑</option>
      <option value="rateDesc">Note ↓</option>
    </select>
  );
}
