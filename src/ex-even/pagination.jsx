import { useState } from "react";

export default function Pagination() {
  const books = [
    { title: "1984", genre: "Dystopian" },
    { title: "To Kill a Mockingbird", genre: "Classic" },
    { title: "The Great Gatsby", genre: "Classic" },
    { title: "Pride and Prejudice", genre: "Romance" },
    { title: "Moby-Dick", genre: "Adventure" },
    { title: "War and Peace", genre: "Historical Fiction" },
    { title: "The Alchemist", genre: "Philosophical Fiction" },
    { title: "Book of Life", genre: "Romance" }
  ];

  const ITEMS_PER_PAGE = 5;

  const [page, setPage] = useState(1);
  const [tri, setTri] = useState("none");
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("all");

  // ------------------ 1️⃣ FILTER genre ------------------
  let result = books.filter((b) => 
    genre === "all" ? true : b.genre === genre
  );

  // ------------------ 2️⃣ SEARCH ------------------
  result = result.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  // ------------------ 3️⃣ SORT ------------------
  if (tri === "asc") {
    result = [...result].sort((a, b) => a.title.localeCompare(b.title));
  }
  if (tri === "desc") {
    result = [...result].sort((a, b) => b.title.localeCompare(a.title));
  }

  // ------------------ 4️⃣ SLICE (pagination) ------------------
  const totalPages = Math.ceil(result.length / ITEMS_PER_PAGE);
  const start = (page - 1) * ITEMS_PER_PAGE;
  const paginated = result.slice(start, start + ITEMS_PER_PAGE);

  return (
    <div style={{ padding: 20 }}>
      <h2>Filtre + Recherche + Tri + Pagination</h2>

      {/* ---------- SEARCH ---------- */}
      <label>Recherche titre : </label>
      <input
        type="text"
        placeholder="Rechercher..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      {/* ---------- FILTER GENRE ---------- */}
      <label>Genre : </label>
      <select onChange={(e) => setGenre(e.target.value)}>
        <option value="all">Tous</option>
        <option value="Dystopian">Dystopian</option>
        <option value="Classic">Classic</option>
        <option value="Romance">Romance</option>
        <option value="Adventure">Adventure</option>
        <option value="Historical Fiction">Historical Fiction</option>
        <option value="Philosophical Fiction">Philosophical Fiction</option>
      </select>

      <br /><br />

      {/* ---------- SORT ---------- */}
      <label>Tri : </label>
      <select onChange={(e) => setTri(e.target.value)}>
        <option value="none">Aucun</option>
        <option value="asc">A → Z</option>
        <option value="desc">Z → A</option>
      </select>

      <br /><br />

      {/* ---------- MAP (affichage) ---------- */}
      <ul>
        {paginated.map((b, i) => (
          <li key={i}>
            {b.title} — <i>{b.genre}</i>
          </li>
        ))}
      </ul>

      {/* ---------- PAGINATION ---------- */}
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        ◀ Previous
      </button>

      <span style={{ margin: "0 10px" }}>
        Page {page} / {totalPages}
      </span>

      <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
        Next ▶
      </button>

    </div>
  );
}
