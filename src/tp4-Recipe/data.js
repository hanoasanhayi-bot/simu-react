
const data = [
  {
    id: 1,
    name: "Salade Méditerranéenne",
    category: "Entrée",
    ingredients: [
      "Tomates",
      "Concombres",
      "Olives noires",
      "Feta",
      "Huile d'olive",
      "Origan"
    ],
    difficulty: 2,
    description:
      "Une salade fraîche et légère inspirée des saveurs méditerranéennes.",
    image: "/images/Salade.jpeg",
    createdAt: new Date().toLocaleString(),
  },
  {
    id: 2,
    name: "Poulet au Citron",
    category: "Plat",
    ingredients: [
      "Poulet",
      "Citron",
      "Ail",
      "Persil",
      "Beurre",
      "Sel et poivre"
    ],
    difficulty: 3,
    description:
      "Un plat savoureux et parfumé au citron pour un repas équilibré.",
    image: "/images/Poulet_au_citron.jpeg",
    createdAt: new Date().toLocaleString(),
  },
  {
    id: 3,
    name: "Tiramisu Classique",
    category: "Dessert",
    ingredients: [
      "Biscuits boudoirs",
      "Mascarpone",
      "Café",
      "Cacao en poudre",
      "Oeufs",
      "Sucre"
    ],
    difficulty: 4,
    description: "Le fameux tiramisu italien, onctueux et irrésistible.",
    image: "/images/Tiramisu.jpeg",
    createdAt: new Date().toLocaleString(),
  },
];

export default data;
