import React, { useState } from "react";
import RechercheInput from "./RechercheInput";
import RechercheSelect from "./RechercheSelect";
import Resultats from "./Resultats";

const list=[ {nom:"banane",type:"fruit"}, {nom:"orange",type:"fruit"}, {nom:"pomme",type:"fruit"}, {nom:"raisins",type:"fruit"}, {nom:"kiwi",type:"fruit"}, {nom:"tomate",type:"legume"}, {nom:"carotte",type:"legume"}, {nom:"pomme de terre",type:"legume"}, {nom:"navet",type:"legume"}, {nom:"poivron",type:"legume"} ]

 function PageRecherche() {
  const [searchText, setSearchText] = useState("");
  const [selectType, setSelectType] = useState("");
  const [listFiltrer, setListFiltrer] = useState([]);
  const [listItems, setListItems] = useState(list);

 

  const filter = list.filter((item) => {
    return (
      item.nom.toLowerCase().includes(searchText.toLowerCase().trim()) &&
      (selectType === "" || item.type === selectType)
    );
  });

  const onSearch = ()=>{
    console.log("on")
    
    const filter = listItems.filter((item) => {
    return (
      item.nom.toLowerCase().includes(searchText.toLowerCase().trim()) &&
      (selectType === "" || item.type === selectType)
    );
  });
  
  setListFiltrer(filter)
  }
  return (
    <div className="container ">
      <h2>Page de recherche</h2>

      <RechercheInput
        searchText={searchText}
        setSearchText={setSearchText}
        onSearch={onSearch}
      />

      <RechercheSelect
        selectType={selectType}
        setSelectType={setSelectType}
      />

      <Resultats data={listFiltrer.length >0 ? listFiltrer : listItems  } />
    </div>
  );
}
export default PageRecherche