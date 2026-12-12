// ============================================================================
// ARCH & THREAD — INVENTORY & EDITORIAL DATA
// ============================================================================
// PLUG IN REAL INVENTORY DATA HERE:
// 1. Replace `PRODUCTS` below with an API fetch (e.g. Shopify Storefront API,
//    Supabase, or a JSON/CSV endpoint generated from `products.csv`).
// 2. Each product supports:
//    - id, product_name, category, discounted_price, original_price, discount_percent
//    - image_url (primary), gallery (array of image URLs)
//    - sizes (array), stock (integer: 0 = "Sold out", 1..3 = "Only a few left")
//    - description (short editorial copy)
// ============================================================================

export const BRAND = {
  name: "ARCH & THREAD",
  tagline: "COUTURE / STYLE / STORIES",
  logo: "/Brand/arch_and_thread_logo.png",
};

export const HERO_VIDEOS = [
  {
    id: "HERO-001",
    section: "hero",
    category: "Shoes",
    video_url: "/Videos/Shoe video/ba78c209386f12ef656bce1d51badcfa_720w.mov",
  },
  {
    id: "HERO-002",
    section: "hero",
    category: "Sweatshirt",
    video_url:
      "/Videos/Sweatshirt video/4c17dfcca8776063b21372af37ae4c80_720w_f092b673_1080p.mp4",
  },
  {
    id: "HERO-003",
    section: "hero",
    category: "Sweatshirt",
    video_url:
      "/Videos/Sweatshirt video/Model_wearing_sweatshirt_in_video_1095a5f5_1080p.mp4",
  },
  {
    id: "HERO-004",
    section: "hero",
    category: "Watch",
    video_url: "/Videos/Watch video/c44dc32833354fc7b536734ae82c7ed4_t4_0718cb81_1080p.mp4",
  },
];

export const PRODUCTS = [
  {
    id: "PROD-001",
    product_name: "Beige Sports",
    category: "Shoes",
    discounted_price: 2413,
    original_price: 4413,
    discount_percent: "45%",
    image_url: "/Images/Shoe IMages/Biege_Sports.jpeg",
    gallery: [
      "/Images/Shoe IMages/Biege_Sports.jpeg",
      "/Images/Shoe IMages/Court_air.jpeg",
      "/Images/Shoe IMages/Court_low.jpeg",
    ],
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    stock: 8,
    description:
      "Architectural low-top runner sculpted in warm sand suede and breathable technical mesh with a hand-stitched heel counter.",
  },
  {
    id: "PROD-002",
    product_name: "Court Air",
    category: "Shoes",
    discounted_price: 2324,
    original_price: 4324,
    discount_percent: "46%",
    image_url: "/Images/Shoe IMages/Court_air.jpeg",
    gallery: [
      "/Images/Shoe IMages/Court_air.jpeg",
      "/Images/Shoe IMages/Court_low.jpeg",
    ],
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    stock: 2, // Triggers "Only a few left"
    description:
      "Minimalist court silhouette crafted from full-grain calfskin with concealed air cushioning and tonal waxed laces.",
  },
  {
    id: "PROD-003",
    product_name: "Court Low",
    category: "Shoes",
    discounted_price: 2580,
    original_price: 4580,
    discount_percent: "44%",
    image_url: "/Images/Shoe IMages/Court_low.jpeg",
    gallery: [
      "/Images/Shoe IMages/Court_low.jpeg",
      "/Images/Shoe IMages/Biege_Sports.jpeg",
    ],
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    stock: 6,
    description:
      "Clean profile sneaker resting on a vulcanized natural rubber cupsole, finished with subtle debossed atelier numbering.",
  },
  {
    id: "PROD-004",
    product_name: "Beige Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1261,
    original_price: 3261,
    discount_percent: "61%",
    image_url: "/Images/Sweatshirt images /Biege_sweathsirt.png",
    gallery: [
      "/Images/Sweatshirt images /Biege_sweathsirt.png",
      "/Images/Sweatshirt images /Black_sweathsirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 11,
    description:
      "480gsm organic French terry pullover in raw ecru, garment-washed for a quiet drape with dropped shoulders.",
  },
  {
    id: "PROD-005",
    product_name: "Black Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1256,
    original_price: 3256,
    discount_percent: "61%",
    image_url: "/Images/Sweatshirt images /Black_sweathsirt.png",
    gallery: [
      "/Images/Sweatshirt images /Black_sweathsirt.png",
      "/Images/Sweatshirt images /Burgundy_sweathsirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 3, // Triggers "Only a few left"
    description:
      "Deep night-dyed heavyweight crewneck with double-ribbed cuffs and subtle tonal chain-stitch seam detailing.",
  },
  {
    id: "PROD-006",
    product_name: "Burgundy Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1234,
    original_price: 3234,
    discount_percent: "62%",
    image_url: "/Images/Sweatshirt images /Burgundy_sweathsirt.png",
    gallery: [
      "/Images/Sweatshirt images /Burgundy_sweathsirt.png",
      "/Images/Sweatshirt images /Purple_sweatshirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 5,
    description:
      "Rich oxblood fleece tailored with an architectural boxy cut and reinforced collar binding.",
  },
  {
    id: "PROD-007",
    product_name: "Purple Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1387,
    original_price: 3387,
    discount_percent: "59%",
    image_url: "/Images/Sweatshirt images /Purple_sweatshirt.png",
    gallery: [
      "/Images/Sweatshirt images /Purple_sweatshirt.png",
      "/Images/Sweatshirt images /Biege_sweathsirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 0, // Triggers "Sold out"
    description:
      "Limited archive plum-dyed heavyweight cotton fleece, numbered and finished in small atelier batches.",
  },
  {
    id: "PROD-008",
    product_name: "Classic 1",
    category: "Watch",
    discounted_price: 4103,
    original_price: 6103,
    discount_percent: "33%",
    image_url: "/Images/Wacth images/Classic_1.jpeg",
    gallery: [
      "/Images/Wacth images/Classic_1.jpeg",
      "/Images/Wacth images/Phantom_1.jpeg",
    ],
    sizes: ["38mm", "40mm"],
    stock: 4,
    description:
      "Brushed stainless dress timepiece with sapphire crystal, sunray dial, and hand-stitched Italian calfskin strap.",
  },
  {
    id: "PROD-009",
    product_name: "Phantom 1",
    category: "Watch",
    discounted_price: 4691,
    original_price: 6691,
    discount_percent: "30%",
    image_url: "/Images/Wacth images/Phantom_1.jpeg",
    gallery: [
      "/Images/Wacth images/Phantom_1.jpeg",
      "/Images/Wacth images/Phantom_2.jpeg",
    ],
    sizes: ["40mm", "42mm"],
    stock: 2, // Triggers "Only a few left"
    description:
      "Matte PVD stealth chronograph with champagne gold baton indices and 50m water resistance.",
  },
  {
    id: "PROD-010",
    product_name: "Phantom 2",
    category: "Watch",
    discounted_price: 4757,
    original_price: 6757,
    discount_percent: "30%",
    image_url: "/Images/Wacth images/Phantom_2.jpeg",
    gallery: [
      "/Images/Wacth images/Phantom_2.jpeg",
      "/Images/Wacth images/Classic_1.jpeg",
    ],
    sizes: ["40mm", "42mm"],
    stock: 7,
    description:
      "Second-edition skeletonized dial watch pairing blackened steel links with a precision Japanese quartz movement.",
  },
];

export const CATEGORIES = ["All", "Shoes", "Sweatshirt", "Watch"];

export const CRAFT_STEPS = [
  {
    step: "01",
    title: "Sketch",
    subtitle: "Architectural Proportion",
    copy: "Every silhouette begins as a single continuous line on heavy cotton vellum—balancing negative space, posture, and quiet restraint.",
    image: "/Images/Wacth images/Classic_1.jpeg",
  },
  {
    step: "02",
    title: "Cut",
    subtitle: "Precision Patterning",
    copy: "480gsm French terry, full-grain hides, and brushed steel components are hand-marked and cut to millimeter tolerances.",
    image: "/Images/Sweatshirt images /Biege_sweathsirt.png",
  },
  {
    step: "03",
    title: "Stitch",
    subtitle: "The Thread Motif",
    copy: "High-tensile waxed thread binds each panel with reinforced lockstitching—built to soften with age without losing structure.",
    image: "/Images/Shoe IMages/Court_air.jpeg",
  },
  {
    step: "04",
    title: "Finish",
    subtitle: "Numbered & Inspected",
    copy: "Each garment, pair, and timepiece undergoes a 14-point atelier inspection before receiving its champagne-gold seal.",
    image: "/Images/Wacth images/Phantom_1.jpeg",
  },
];

export const JOURNAL_ARTICLES = [
  {
    id: "JRN-01",
    category: "Atelier Notes",
    date: "December 2026",
    title: "The Geometry of Quiet Luxury",
    excerpt:
      "Why we stripped away loud branding in favor of proportion, weight, and a single gold thread.",
    readTime: "4 min read",
    image: "/Images/Sweatshirt images /Black_sweathsirt.png",
    body: [
      "True luxury rarely announces itself across a room. At Arch & Thread, our design language begins with subtraction—removing extraneous hardware until only silhouette and material honesty remain.",
      "Our heavyweight 480gsm French terry is milled to hold an architectural drape, while our footwear lasts are sculpted to mirror natural movement without visual bulk.",
    ],
  },
  {
    id: "JRN-02",
    category: "Horology",
    date: "November 2026",
    title: "Inside the Phantom Chronograph",
    excerpt:
      "Pairing matte PVD steel with warm champagne baton indices for day-to-evening versatility.",
    readTime: "5 min read",
    image: "/Images/Wacth images/Phantom_2.jpeg",
    body: [
      "When designing the Phantom series, we wanted a timepiece that felt equally composed beneath a tailored cuff or a relaxed crewneck.",
      "By brushing the indices in antique gold against a deep obsidian dial, light catches the face only when you turn your wrist.",
    ],
  },
  {
    id: "JRN-03",
    category: "Craftsmanship",
    date: "October 2026",
    title: "From Vellum to Vulcanized Rubber",
    excerpt:
      "A look inside our footwear workshop where suede, calfskin, and natural rubber meet.",
    readTime: "3 min read",
    image: "/Images/Shoe IMages/Biege_Sports.jpeg",
    body: [
      "A sneaker should age like a leather dress shoe. We select unlined suede and full-grain calfskin that mold to the wearer over dozens of wears.",
      "Every pair is finished with tonal waxed cotton laces and a subtle heel stitch echoing our atelier needle.",
    ],
  },
];

export const STORES = [
  {
    city: "New Delhi",
    name: "Flagship Atelier — Mehrauli",
    address: "14 Ambawatta One, Mehrauli, New Delhi 110030",
    hours: "Tue – Sun · 11:00 AM – 8:00 PM",
    phone: "+91 11 4100 8820",
  },
  {
    city: "Mumbai",
    name: "Kala Ghoda Salon",
    address: "28 Rope Walk Lane, Fort, Mumbai 400001",
    hours: "Mon – Sun · 11:30 AM – 8:30 PM",
    phone: "+91 22 4902 3310",
  },
  {
    city: "Bengaluru",
    name: "Lavelle Road Studio",
    address: "9 Lavelle Road, Shanthala Nagar, Bengaluru 560001",
    hours: "Tue – Sun · 11:00 AM – 8:00 PM",
    phone: "+91 80 4122 7740",
  },
];
