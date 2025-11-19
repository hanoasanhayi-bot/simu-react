import React from "react";

export default function RechercheInput({ searchText, setSearchText , onSearch }) {
  return (
    <div className="recherche-container">
      <input
        className="search-box"
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      <button className="button" 
         onClick={onSearch}
      >Rechercher</button>
    </div>
  );
}
