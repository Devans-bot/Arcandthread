// ============================================================================
// ARCH & THREAD (UI_design_6) — SINGLE INVENTORY DATA MODULE
// ============================================================================
// PLUG IN REAL INVENTORY DATA HERE:
// Replace `PRODUCTS` below with an API fetch, CMS response, or CSV import.
// All listings, filters, stock states, and detail pages build dynamically
// from this array so new products can be added without changing components.
//
// Fields per product:
//   id, name, category ("Sweatshirts" | "Shoes" | "Watches"),
//   price, compareAtPrice, images (array, 2nd image shown on hover),
//   sizes (array), colours (array), stock (0 = "Sold out", <5 = "Only a few left"),
//   tags (array: "New", "Sale"), description, createdAt (ISO date for sorting)
// ============================================================================

export const BRAND = {
  name: "ARCH & THREAD",
  tagline: "COUTURE / STYLE / STORIES",
  logo: "/Brand/arch_and_thread_logo.png",
};

export const CATEGORIES = [
  {
    key: "Sweatshirts",
    label: "Sweatshirts",
    image: "/Images/Sweatshirt images /Biege_sweathsirt.png",
    subtitle: "480gsm Heavyweight Fleece",
  },
  {
    key: "Shoes",
    label: "Shoes",
    image: "/Images/Shoe IMages/Court_air.jpeg",
    subtitle: "Sculpted Court & Runner Lasts",
  },
  {
    key: "Watches",
    label: "Watches",
    image: "/Images/Wacth images/Phantom_1.jpeg",
    subtitle: "Minimalist Chronographs",
  },
];

export const PRODUCTS = [
  {
    id: "PROD-001",
    name: "Beige Sports",
    category: "Shoes",
    price: 2413,
    compareAtPrice: 4413,
    images: [
      "/Images/Shoe IMages/Biege_Sports.jpeg",
      "/Images/Shoe IMages/Court_air.jpeg",
    ],
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colours: ["Beige", "White"],
    stock: 8,
    tags: ["New", "Sale"],
    createdAt: "2026-12-08",
    description:
      "Architectural low-top runner in warm sand suede and breathable mesh.",
  },
  {
    id: "PROD-002",
    name: "Court Air",
    category: "Shoes",
    price: 2324,
    compareAtPrice: 4324,
    images: [
      "/Images/Shoe IMages/Court_air.jpeg",
      "/Images/Shoe IMages/Court_low.jpeg",
    ],
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colours: ["White", "Black"],
    stock: 2, // < 5 -> "Only a few left"
    tags: ["Sale"],
    createdAt: "2026-11-20",
    description:
      "Minimalist court silhouette in full-grain calfskin with concealed cushioning.",
  },
  {
    id: "PROD-003",
    name: "Court Low",
    category: "Shoes",
    price: 2580,
    compareAtPrice: 4580,
    images: [
      "/Images/Shoe IMages/Court_low.jpeg",
      "/Images/Shoe IMages/Biege_Sports.jpeg",
    ],
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colours: ["Black", "White"],
    stock: 6,
    tags: ["New", "Sale"],
    createdAt: "2026-12-05",
    description:
      "Clean profile sneaker resting on a natural rubber cupsole.",
  },
  {
    id: "PROD-004",
    name: "Beige Sweatshirt",
    category: "Sweatshirts",
    price: 1261,
    compareAtPrice: 3261,
    images: [
      "/Images/Sweatshirt images /Biege_sweathsirt.png",
      "/Images/Sweatshirt images /Black_sweathsirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    colours: ["Beige"],
    stock: 11,
    tags: ["New", "Sale"],
    createdAt: "2026-12-10",
    description:
      "480gsm organic French terry pullover in raw ecru with relaxed drape.",
  },
  {
    id: "PROD-005",
    name: "Black Sweatshirt",
    category: "Sweatshirts",
    price: 1256,
    compareAtPrice: 3256,
    images: [
      "/Images/Sweatshirt images /Black_sweathsirt.png",
      "/Images/Sweatshirt images /Burgundy_sweathsirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    colours: ["Black"],
    stock: 3, // < 5 -> "Only a few left"
    tags: ["Sale"],
    createdAt: "2026-11-18",
    description:
      "Deep night-dyed heavyweight crewneck with double-ribbed cuffs.",
  },
  {
    id: "PROD-006",
    name: "Burgundy Sweatshirt",
    category: "Sweatshirts",
    price: 1234,
    compareAtPrice: 3234,
    images: [
      "/Images/Sweatshirt images /Burgundy_sweathsirt.png",
      "/Images/Sweatshirt images /Purple_sweatshirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    colours: ["Burgundy"],
    stock: 5,
    tags: ["New", "Sale"],
    createdAt: "2026-12-01",
    description:
      "Rich oxblood fleece tailored with an architectural boxy cut.",
  },
  {
    id: "PROD-007",
    name: "Purple Sweatshirt",
    category: "Sweatshirts",
    price: 1387,
    compareAtPrice: 3387,
    images: [
      "/Images/Sweatshirt images /Purple_sweatshirt.png",
      "/Images/Sweatshirt images /Biege_sweathsirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    colours: ["Purple"],
    stock: 0, // 0 -> "Sold out"
    tags: ["Sale"],
    createdAt: "2026-10-29",
    description:
      "Limited archive plum-dyed heavyweight cotton fleece.",
  },
  {
    id: "PROD-008",
    name: "Classic 1",
    category: "Watches",
    price: 4103,
    compareAtPrice: 6103,
    images: [
      "/Images/Wacth images/Classic_1.jpeg",
      "/Images/Wacth images/Phantom_1.jpeg",
    ],
    sizes: [], // Watches have no size selector
    colours: ["Silver", "Black"],
    stock: 4, // < 5 -> "Only a few left"
    tags: ["Sale"],
    createdAt: "2026-11-12",
    description:
      "Brushed stainless dress timepiece with sapphire crystal and calfskin strap.",
  },
  {
    id: "PROD-009",
    name: "Phantom 1",
    category: "Watches",
    price: 4691,
    compareAtPrice: 6691,
    images: [
      "/Images/Wacth images/Phantom_1.jpeg",
      "/Images/Wacth images/Phantom_2.jpeg",
    ],
    sizes: [],
    colours: ["Black"],
    stock: 2, // < 5 -> "Only a few left"
    tags: ["New", "Sale"],
    createdAt: "2026-12-07",
    description:
      "Matte PVD stealth chronograph with precision movement.",
  },
  {
    id: "PROD-010",
    name: "Phantom 2",
    category: "Watches",
    price: 4757,
    compareAtPrice: 6757,
    images: [
      "/Images/Wacth images/Phantom_2.jpeg",
      "/Images/Wacth images/Classic_1.jpeg",
    ],
    sizes: [],
    colours: ["Black", "Silver"],
    stock: 7,
    tags: ["New", "Sale"],
    createdAt: "2026-12-09",
    description:
      "Second-edition skeletonized dial watch with blackened steel links.",
  },
];
