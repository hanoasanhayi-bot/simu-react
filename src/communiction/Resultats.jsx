import React from "react";

export default function Resultats({ data }) {
  return (
    <div>
      <h3>Résultats :</h3>
      <ul className="results">
        {data.map((item, index) => (
          <li key={index}>
            {item.nom} - ({item.type})
          </li>
        ))}
      </ul>
    </div>
  );
}