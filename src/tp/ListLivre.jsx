import React, { useState } from "react";
import FiltreGenre from "./FiltreGenre";
import TriLivre from "./TriLivre";
import SearchLivre from "./SearchLivre";
import Pagination from "./Pagination";
import Livre from "./Livre";

export default function ListLivre() {
    
  const livres = [
  {"title":"1984","author":"George Orwell","publicationYear":1949,"genre":"Dystopian","rating":4.8},
  {"title":"To Kill a Mockingbird","author":"Harper Lee","publicationYear":1960,"genre":"Classic","rating":4.9},
  {"title":"The Great Gatsby","author":"F. Scott Fitzgerald","publicationYear":1925,"genre":"Classic","rating":4.4},
  {"title":"Pride and Prejudice","author":"Jane Austen","publicationYear":1813,"genre":"Romance","rating":4.7},
  {"title":"Moby-Dick","author":"Herman Melville","publicationYear":1851,"genre":"Adventure","rating":4.1},
  {"title":"War and Peace","author":"Leo Tolstoy","publicationYear":1869,"genre":"Historical Fiction","rating":4.5},
  {"title":"The Alchemist","author":"Paulo Coelho","publicationYear":1988,"genre":"Philosophical Fiction","rating":4.7}
];
  const [data, setData] = useState(livres);
  const [genre, setGenre] = useState("");
  const [tri, setTri] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const livreParPage = 5;

  const filtered = data.filter(l =>
    (genre === "" || l.genre === genre) &&
    l.title.toLowerCase().includes(search.toLowerCase())
  );

  if (tri === "year+") filtered.sort((a,b) => a.publicationYear - b.publicationYear);
  if (tri === "year-") filtered.sort((a,b) => b.publicationYear - a.publicationYear);
  if (tri === "rate+") filtered.sort((a,b) => a.rating - b.rating);
  if (tri === "rate-") filtered.sort((a,b) => b.rating - a.rating);

  const start = (page - 1) * livreParPage;
  const paginated = filtered.slice(start, start + livreParPage);

  return (
    <div style={{ padding: "20px" }}>

      <SearchLivre search={search} setSearch={setSearch} />

      <FiltreGenre genre={genre} setGenre={setGenre} />

      <TriLivre tri={tri} setTri={setTri} />

      {paginated.map((l, i) => (
        <Livre key={i} book={l} />
      ))}

      <Pagination
        total={filtered.length}
        livreParPage={livreParPage}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}
