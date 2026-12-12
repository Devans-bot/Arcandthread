// ============================================================================
// ARCH & THREAD (UI_design_2) — INVENTORY DATA CONNECTION
// ============================================================================
// CONNECT YOUR REAL INVENTORY DATA HERE:
// Replace the static `PRODUCTS` array below with your API / CMS / CSV loader.
// Each item expects:
//   - id, product_name, category ("Shoes" | "Sweatshirt" | "Watch")
//   - discounted_price (number), original_price (number), discount_percent (string)
//   - image_url (string)
//   - stock (number: 0 = "Sold out", 1..3 = "Only a few left")
//   - bestseller (boolean), isNew (boolean - added in last 30 days), onSale (boolean)
// ============================================================================

export const BRAND = {
  name: "ARCH & THREAD",
  tagline: "COUTURE / STYLE / STORIES",
};

export const HERO_MEDIA = {
  video_url: "/Videos/Sweatshirt video/Model_wearing_sweatshirt_in_video_1095a5f5_1080p.mp4",
  poster_url: "/Images/Sweatshirt images /Black_sweathsirt.png",
};

export const PRODUCTS = [
  {
    id: "PROD-001",
    product_name: "Beige Sports",
    category: "Shoes",
    discounted_price: 2413,
    original_price: 4413,
    discount_percent: "45%",
    image_url: "/Images/Shoe IMages/Biege_Sports.jpeg",
    stock: 8,
    bestseller: true,
    isNew: true,
    onSale: true,
  },
  {
    id: "PROD-002",
    product_name: "Court Air",
    category: "Shoes",
    discounted_price: 2324,
    original_price: 4324,
    discount_percent: "46%",
    image_url: "/Images/Shoe IMages/Court_air.jpeg",
    stock: 2, // "Only a few left"
    bestseller: true,
    isNew: false,
    onSale: true,
  },
  {
    id: "PROD-003",
    product_name: "Court Low",
    category: "Shoes",
    discounted_price: 2580,
    original_price: 4580,
    discount_percent: "44%",
    image_url: "/Images/Shoe IMages/Court_low.jpeg",
    stock: 6,
    bestseller: false,
    isNew: true,
    onSale: true,
  },
  {
    id: "PROD-004",
    product_name: "Beige Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1261,
    original_price: 3261,
    discount_percent: "61%",
    image_url: "/Images/Sweatshirt images /Biege_sweathsirt.png",
    stock: 11,
    bestseller: true,
    isNew: true,
    onSale: true,
  },
  {
    id: "PROD-005",
    product_name: "Black Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1256,
    original_price: 3256,
    discount_percent: "61%",
    image_url: "/Images/Sweatshirt images /Black_sweathsirt.png",
    stock: 3, // "Only a few left"
    bestseller: true,
    isNew: false,
    onSale: true,
  },
  {
    id: "PROD-006",
    product_name: "Burgundy Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1234,
    original_price: 3234,
    discount_percent: "62%",
    image_url: "/Images/Sweatshirt images /Burgundy_sweathsirt.png",
    stock: 5,
    bestseller: false,
    isNew: true,
    onSale: true,
  },
  {
    id: "PROD-007",
    product_name: "Purple Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1387,
    original_price: 3387,
    discount_percent: "59%",
    image_url: "/Images/Sweatshirt images /Purple_sweatshirt.png",
    stock: 0, // "Sold out"
    bestseller: false,
    isNew: false,
    onSale: true,
  },
  {
    id: "PROD-008",
    product_name: "Classic 1",
    category: "Watch",
    discounted_price: 4103,
    original_price: 6103,
    discount_percent: "33%",
    image_url: "/Images/Wacth images/Classic_1.jpeg",
    stock: 4,
    bestseller: true,
    isNew: false,
    onSale: true,
  },
  {
    id: "PROD-009",
    product_name: "Phantom 1",
    category: "Watch",
    discounted_price: 4691,
    original_price: 6691,
    discount_percent: "30%",
    image_url: "/Images/Wacth images/Phantom_1.jpeg",
    stock: 2, // "Only a few left"
    bestseller: false,
    isNew: true,
    onSale: true,
  },
  {
    id: "PROD-010",
    product_name: "Phantom 2",
    category: "Watch",
    discounted_price: 4757,
    original_price: 6757,
    discount_percent: "30%",
    image_url: "/Images/Wacth images/Phantom_2.jpeg",
    stock: 7,
    bestseller: false,
    isNew: true,
    onSale: true,
  },
];

export const COLLECTIONS = [
  {
    name: "Shoes",
    image: "/Images/Shoe IMages/Court_air.jpeg",
    count: PRODUCTS.filter((p) => p.category === "Shoes").length,
  },
  {
    name: "Sweatshirt",
    image: "/Images/Sweatshirt images /Biege_sweathsirt.png",
    count: PRODUCTS.filter((p) => p.category === "Sweatshirt").length,
  },
  {
    name: "Watch",
    image: "/Images/Wacth images/Phantom_1.jpeg",
    count: PRODUCTS.filter((p) => p.category === "Watch").length,
  },
];

export const JOURNAL_ARTICLES = [
  {
    id: "J-01",
    title: "On Restraint and Line Weight",
    date: "11 December 2026",
    image: "/Images/Sweatshirt images /Black_sweathsirt.png",
  },
  {
    id: "J-02",
    title: "The Anatomy of a Court Last",
    date: "28 November 2026",
    image: "/Images/Shoe IMages/Court_low.jpeg",
  },
  {
    id: "J-03",
    title: "Monochrome Horology: Phantom Series",
    date: "14 November 2026",
    image: "/Images/Wacth images/Classic_1.jpeg",
  },
];
