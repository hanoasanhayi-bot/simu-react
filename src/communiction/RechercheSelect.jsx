import React from "react";

export default function RechercheSelect({ selectType, setSelectType }) {
  return (
    <div>
      <select
        value={selectType}
        onChange={(e) => setSelectType(e.target.value)}
        className="select-box"
      >
        <option value="">Tous</option>
        <option value="fruit">Fruit</option>
        <option value="legume">Legume</option>
      </select>
    </div>
  );
}