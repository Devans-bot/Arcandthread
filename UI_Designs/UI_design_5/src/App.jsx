import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  User,
  Heart,
  Store,
  ShoppingBag,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Plus,
  Minus,
  X,
  ArrowRight,
  Sparkles,
  Shirt,
  ShieldCheck,
  ListFilter,
  ArrowLeft,
  Trash2,
  Check,
} from "lucide-react";
import { BRAND, HERO_VIDEOS, PRODUCTS } from "./data/inventory";
import BrandLogo from "../../../logo/BrandLogo.jsx";

const NAV_CATEGORIES = [
  { label: "ALL", key: "All" },
  { label: "SHOES", key: "Shoes" },
  { label: "SWEATSHIRTS", key: "Sweatshirt" },
  { label: "WATCHES", key: "Watch" },
];

const SIZES_BY_CAT = {
  Shoes: ["UK 7", "UK 8", "UK 9", "UK 10"],
  Sweatshirt: ["S", "M", "L", "XL"],
  Watch: ["38mm", "40mm"],
};

export default function App() {
  const [category, setCategory] = useState("All");
  const [view, setView] = useState("home"); // "home" | "product" | "cart"
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [detailSize, setDetailSize] = useState("M");
  const [detailQty, setDetailQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [filterOpen, setFilterOpen] = useState(false);
  const [priceListOpen, setPriceListOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    const onPopState = () => {
      const parts = window.location.hash.replace("#", "").split("/");
      const sub = parts[0]?.startsWith("UI_design_") ? parts[1] : parts[0];
      setView(sub || "home");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateView = (nextView) => {
    if (nextView === view) return;
    const prefix = window.location.hash.replace("#", "").split("/")[0];
    const base = prefix.startsWith("UI_design_") ? `#${prefix}` : "#";
    const nextHash = nextView === "home" ? base : `${base}/${nextView}`;
    window.history.pushState({ view: nextView }, "", nextHash);
    setView(nextView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    const sizes = SIZES_BY_CAT[product.category] || ["One Size"];
    setDetailSize(sizes[0]);
    setDetailQty(1);
    setAddedFeedback(false);
    navigateView("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (product, size = "Std", qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.size === size
            ? { ...i, qty: i.qty + qty }
            : i
        );
      }
      return [...prev, { ...product, size, qty }];
    });
  };

  const updateQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id && i.size === size ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (id, size) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.size === size)));
  };

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (
        searchQuery.trim() &&
        !p.product_name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.discounted_price - b.discounted_price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.discounted_price - a.discounted_price);
    }
    return list;
  }, [category, searchQuery, sortBy]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.discounted_price * i.qty, 0);

  return (
    <div
      className="min-h-screen bg-white text-neutral-900"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Top Announcement Bar (Screenshot 1) */}
      <div className="bg-[#111111] px-4 py-2 text-center text-[11px] font-medium tracking-wider text-white uppercase">
        FLAT ₹2,000 OFF ACROSS ALL ARCHIVE DROPS · NEW ARRIVALS LIVE NOW
      </div>

      {/* Sticky White Header (Screenshots 1–4) */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
        <div className="flex w-full items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-3.5">
          {/* Left Drawer Icon (-5px) + Category Links */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open categories drawer"
              className="-ml-[5px] p-1 text-neutral-800 hover:text-black"
            >
              <ListFilter className="h-5 w-5" />
            </button>
            <nav className="hidden items-center gap-6 lg:flex">
              {NAV_CATEGORIES.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setCategory(item.key)}
                  className={`flex items-center gap-1 text-xs font-medium tracking-wider uppercase transition ${
                    category === item.key
                      ? "text-black underline underline-offset-4"
                      : "text-neutral-700 hover:text-black"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              ))}
            </nav>
          </div>

          {/* Center Brand Logo */}
          <a href="#top" aria-label={BRAND.name}>
            <BrandLogo
              iconColor="#111111"
              textColor="#111111"
              taglineColor="#666666"
              fontFamily="'Cormorant Garamond', Georgia, serif"
            />
          </a>

          {/* Right Search Box + Icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden items-center border border-neutral-800 px-3 py-1.5 sm:flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                aria-label="Search products"
                className="w-40 bg-transparent text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none lg:w-52"
              />
              <Search className="h-4 w-4 text-neutral-700" />
            </div>

            <button aria-label="Account" className="p-1 text-neutral-800 hover:text-black">
              <User className="h-5 w-5 stroke-[1.5]" />
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("catalog-grid")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              aria-label="Wishlist"
              className="relative p-1 text-neutral-800 hover:text-black"
            >
              <Heart className="h-5 w-5 stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute -right-1 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#C93B2B] text-[9px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button aria-label="Stores" className="hidden p-1 text-neutral-800 hover:text-black sm:block">
              <Store className="h-5 w-5 stroke-[1.5]" />
            </button>
            <button
              onClick={() => {
                setOrderDone(false);
                navigateView("cart");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="Shopping Bag"
              className="relative p-1 text-neutral-800 hover:text-black"
            >
              <ShoppingBag className="h-5 w-5 stroke-[1.5]" />
              <span className="absolute -right-1.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-black px-1 text-[9px] font-semibold text-white">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {view === "product" ? (
        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <button
            onClick={() => navigateView("home")}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-700 hover:text-black"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Catalog
          </button>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EFEFEF]">
                <img
                  src={selectedProduct.image_url}
                  alt={selectedProduct.product_name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded bg-[#C93B2B] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                  SAVE {selectedProduct.discount_percent}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6 lg:pl-6">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                {selectedProduct.category} · {selectedProduct.id}
              </p>
              <h1 className="mt-2 text-3xl font-bold uppercase tracking-tight text-black sm:text-4xl">
                {selectedProduct.product_name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#C93B2B]">
                  Rs.{selectedProduct.discounted_price.toLocaleString("en-IN")}.00
                </span>
                <span className="text-sm text-neutral-400 line-through">
                  Rs.{selectedProduct.original_price.toLocaleString("en-IN")}.00
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-neutral-600">
                Heavyweight, effortless streetwear silhouette by Arch &amp; Thread.
                Flat ₹2,000 off original price.
              </p>

              <div className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-black">
                  Select Size
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(SIZES_BY_CAT[selectedProduct.category] || ["One Size"]).map(
                    (s) => (
                      <button
                        key={s}
                        onClick={() => setDetailSize(s)}
                        className={`border px-4 py-2 text-xs font-medium uppercase transition ${
                          detailSize === s
                            ? "border-black bg-black text-white"
                            : "border-neutral-300 text-neutral-800 hover:border-black"
                        }`}
                      >
                        {s}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="flex items-center border border-neutral-300">
                  <button
                    onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-semibold">
                    {detailQty}
                  </span>
                  <button
                    onClick={() => setDetailQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-3"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    addToCart(selectedProduct, detailSize, detailQty);
                    setAddedFeedback(true);
                    setTimeout(() => setAddedFeedback(false), 1800);
                  }}
                  className="flex-1 bg-[#111111] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#C93B2B]"
                >
                  {addedFeedback ? (
                    <span className="inline-flex items-center gap-2">
                      <Check className="h-4 w-4" /> Added to Cart
                    </span>
                  ) : (
                    "Add to Cart"
                  )}
                </button>
              </div>

              <button
                onClick={() => navigateView("cart")}
                className="mt-5 self-start text-xs font-semibold uppercase tracking-wider text-black underline underline-offset-4 hover:text-[#C93B2B]"
              >
                Go to Cart Page →
              </button>
            </div>
          </div>
        </main>
      ) : view === "cart" ? (
        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <button
            onClick={() => navigateView("home")}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-700 hover:text-black"
          >
            <ArrowLeft className="h-4 w-4" /> Continue Shopping
          </button>

          <h1 className="mt-4 text-3xl font-bold uppercase tracking-tight text-black">
            Shopping Cart ({cartCount})
          </h1>

          {orderDone ? (
            <div className="mt-8 border border-neutral-200 bg-neutral-50 p-10 text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#C93B2B]">
                Order Confirmed
              </p>
              <p className="mt-2 text-xs text-neutral-600">
                Dispatched from Gorakhpur-Basharatpur Arc &amp; Thread.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="mt-8 border border-neutral-200 bg-neutral-50 p-12 text-center">
              <p className="text-sm text-neutral-500">Your cart is empty.</p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="divide-y divide-neutral-200 border-y border-neutral-200 lg:col-span-7">
                {cart.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center"
                  >
                    <img
                      src={item.image_url}
                      alt={item.product_name}
                      className="h-28 w-24 object-cover"
                    />
                    <div className="flex-1">
                      <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                        {item.category} · Size {item.size}
                      </p>
                      <h2 className="mt-1 text-base font-semibold uppercase text-black">
                        {item.product_name}
                      </h2>
                      <p className="mt-1 text-sm font-bold text-[#C93B2B]">
                        Rs.{item.discounted_price.toLocaleString("en-IN")}.00
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQty(item.id, item.size, -1)}
                        className="border border-neutral-300 p-1.5"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.size, 1)}
                        className="border border-neutral-300 p-1.5"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id, item.size)}
                        className="ml-2 p-1.5 text-neutral-400 hover:text-black"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setOrderDone(true);
                  setCart([]);
                }}
                className="h-fit space-y-4 border border-neutral-200 bg-neutral-50 p-6 lg:col-span-5"
              >
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Checkout
                </h2>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  className="w-full border border-neutral-300 bg-white px-4 py-3 text-sm focus:border-black focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="Shipping Address"
                  className="w-full border border-neutral-300 bg-white px-4 py-3 text-sm focus:border-black focus:outline-none"
                />
                <div className="flex justify-between border-t border-neutral-200 pt-4 text-base font-bold">
                  <span>Total</span>
                  <span>Rs.{cartTotal.toLocaleString("en-IN")}.00</span>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#111111] py-3.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#C93B2B]"
                >
                  Place Order
                </button>
              </form>
            </div>
          )}
        </main>
      ) : (
        <>
      {/* Hero Banner (Screenshot 1) */}
      <section id="top" className="relative h-[420px] w-full overflow-hidden bg-neutral-900 sm:h-[480px]">
        <video
          src={HERO_VIDEOS[1].video_url}
          autoPlay
          muted
          loop
          playsInline
          webkit-playsinline="true"
          preload="auto"
          disablePictureInPicture
          className="h-full w-full object-cover opacity-80"
        />

        {/* Breadcrumb */}
        <div className="absolute left-6 top-5 text-[11px] text-white/90">
          <span className="underline underline-offset-2">Home</span> /{" "}
          <span className="underline underline-offset-2">Shop</span> / New
          Arrivals
        </div>

        {/* Centered Title */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl font-semibold tracking-wide text-white uppercase sm:text-5xl">
            NEW ARRIVALS
          </h1>
        </div>

        {/* Bottom Feature Bar */}
        <div className="absolute inset-x-0 bottom-0 bg-black/45 px-6 py-3.5 backdrop-blur-sm">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-6 text-xs text-white sm:gap-12">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" /> All-Day Comfort Fit
            </span>
            <span className="flex items-center gap-2">
              <Shirt className="h-4 w-4" /> Effortless Fresh Look
            </span>
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> Easy To Style Silhouettes
            </span>
          </div>
        </div>
      </section>

      {/* Filter & Sort Toolbar (Screenshot 1) */}
      <section className="mx-auto max-w-[1440px] px-6 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-900 uppercase"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>FILTER AND SORT</span>
          </button>

          <div className="flex items-center gap-6">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="bg-transparent text-xs font-medium tracking-wider text-neutral-800 uppercase focus:outline-none"
            >
              <option value="featured">FEATURED</option>
              <option value="price-asc">PRICE: LOW TO HIGH</option>
              <option value="price-desc">PRICE: HIGH TO LOW</option>
            </select>
            <span className="text-xs tracking-wider text-neutral-500 uppercase">
              {filteredProducts.length} PRODUCTS
            </span>
          </div>
        </div>

        {/* Expandable Category Filter Chips */}
        {filterOpen && (
          <div className="flex flex-wrap gap-2 border-b border-neutral-200 py-4">
            {NAV_CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => setCategory(c.key)}
                className={`px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition ${
                  category === c.key
                    ? "bg-black text-white"
                    : "border border-neutral-300 bg-white text-neutral-700 hover:border-black"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 4-Column Product Grid (Screenshots 1–3) */}
      <section
        id="catalog-grid"
        className="mx-auto max-w-[1440px] px-6 py-8"
      >
        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const wished = wishlist.includes(product.id);
            return (
              <article key={product.id} className="group flex flex-col">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EFEFEF]">
                  <button
                    onClick={() => openProduct(product)}
                    className="block h-full w-full"
                    aria-label={`View ${product.product_name}`}
                  >
                    <img
                      src={product.image_url}
                      alt={product.product_name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </button>

                  {/* Top-left Red SAVE Badge */}
                  <span className="absolute left-3 top-3 rounded bg-[#C93B2B] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase">
                    SAVE {product.discount_percent}
                  </span>

                  {/* Top-right Wishlist Heart */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className="absolute right-3 top-3 p-1 text-neutral-800 transition hover:scale-110"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        wished ? "fill-[#C93B2B] text-[#C93B2B]" : ""
                      }`}
                    />
                  </button>

                  {/* Hover Left/Right Arrows (Screenshots 2 & 3) */}
                  <span className="pointer-events-none absolute left-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/75 text-white opacity-0 transition group-hover:opacity-100">
                    <ChevronLeft className="h-4 w-4" />
                  </span>
                  <span className="pointer-events-none absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/75 text-white opacity-0 transition group-hover:opacity-100">
                    <ChevronRight className="h-4 w-4" />
                  </span>

                  {/* Hover Dark ADD TO CART Bar (Screenshots 2 & 3) */}
                  <button
                    onClick={() => addToCart(product)}
                    className="absolute inset-x-0 bottom-0 bg-[#2A2A2A] py-3 text-[11px] font-medium tracking-widest text-white uppercase opacity-0 transition duration-300 hover:bg-black group-hover:opacity-100"
                  >
                    ADD TO CART
                  </button>
                </div>

                {/* Product Title & Price */}
                <div className="mt-3">
                  <button
                    onClick={() => openProduct(product)}
                    className="block text-left text-xs font-medium tracking-wide text-neutral-900 uppercase hover:underline"
                  >
                    {product.product_name}
                  </button>
                  <div className="mt-1 flex items-center gap-2.5 text-xs">
                    <span className="text-neutral-400 line-through">
                      Rs.{product.original_price.toLocaleString("en-IN")}.00
                    </span>
                    <span className="font-medium text-[#C93B2B]">
                      Rs.{product.discounted_price.toLocaleString("en-IN")}.00
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bestsellers, Sale & Shop All Highlights */}
      <section className="mx-auto max-w-[1440px] space-y-12 px-6 py-10">
        {[
          { title: "BESTSELLERS", items: PRODUCTS.slice(0, 4) },
          { title: "SALE — FLAT ₹2,000 OFF", items: PRODUCTS.slice(4, 8) },
        ].map((band) => (
          <div key={band.title}>
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <h2 className="text-lg font-bold tracking-wider text-black uppercase">
                {band.title}
              </h2>
              <button
                onClick={() => {
                  setCategory("All");
                  document
                    .getElementById("catalog-grid")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-xs font-semibold uppercase tracking-wider text-black underline underline-offset-4"
              >
                SHOP ALL
              </button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {band.items.map((p) => (
                <div key={`${band.title}-${p.id}`} className="group flex flex-col">
                  <div
                    onClick={() => openProduct(p)}
                    className="relative aspect-[3/4] cursor-pointer overflow-hidden bg-[#EFEFEF]"
                  >
                    <img
                      src={p.image_url}
                      alt={p.product_name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <button
                      onClick={() => addToCart(p)}
                      className="absolute inset-x-0 bottom-0 bg-[#2A2A2A] py-2.5 text-[10px] font-medium tracking-widest text-white uppercase opacity-0 transition group-hover:opacity-100"
                    >
                      ADD TO CART
                    </button>
                  </div>
                  <p className="mt-2 text-xs font-medium uppercase">{p.product_name}</p>
                  <p className="text-xs font-semibold text-[#C93B2B]">
                    Rs.{p.discounted_price.toLocaleString("en-IN")}.00
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Collapsible Price List Accordion (Screenshot 4) */}
      <section className="mx-auto max-w-[1440px] px-6 pb-12 pt-4">
        <div className="border-y border-neutral-200">
          <button
            onClick={() => setPriceListOpen(!priceListOpen)}
            className="flex w-full items-center justify-between py-4 text-xs font-medium tracking-wider text-neutral-800 uppercase"
          >
            <span>NEW ARRIVALS PRICE LIST</span>
            {priceListOpen ? (
              <Minus className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
          </button>

          {priceListOpen && (
            <div className="grid grid-cols-1 gap-2 pb-6 text-xs text-neutral-700 sm:grid-cols-2">
              {PRODUCTS.map((p) => (
                <div
                  key={p.id}
                  className="flex justify-between border-b border-neutral-100 py-1.5"
                >
                  <span>{p.product_name}</span>
                  <span className="font-medium text-[#C93B2B]">
                    Rs.{p.discounted_price.toLocaleString("en-IN")}.00
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      </>
      )}

      {/* Dark #111111 Footer (Screenshot 4) */}
      <footer className="bg-[#111111] px-6 pb-14 pt-14 text-neutral-300">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Left Brand + Socials + Explore */}
            <div className="space-y-8 md:col-span-3">
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white uppercase">
                  {BRAND.name}
                </p>
                <p className="mt-1 text-[10px] tracking-[0.24em] text-neutral-400">
                  {BRAND.tagline}
                </p>
                <p className="mt-2 text-xs text-neutral-400">
                  Gorakhpur-Basharatpur Arc &amp; Thread
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-white">Explore</p>
                <ul className="mt-3 space-y-2 text-xs text-neutral-400">
                  <li>Search</li>
                  <li>Return</li>
                  <li>About Us</li>
                  <li>HTML Sitemap</li>
                </ul>
              </div>
            </div>

            {/* SHOP */}
            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold tracking-widest text-white uppercase">
                SHOP
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-neutral-400">
                <li>BEST SELLERS</li>
                <li>Special Prices</li>
                <li>Shoes</li>
                <li>Sweatshirts</li>
                <li>Watches</li>
                <li>NEW ARRIVALS</li>
              </ul>
            </div>

            {/* TRENDING */}
            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold tracking-widest text-white uppercase">
                TRENDING
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-neutral-400">
                <li>Court Air</li>
                <li>Court Low</li>
                <li>Heavyweight Fleece</li>
                <li>Phantom Series</li>
                <li>Classic Timepieces</li>
              </ul>
            </div>

            {/* INFO */}
            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold tracking-widest text-white uppercase">
                INFO
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-neutral-400">
                <li>Terms &amp; Conditions</li>
                <li>Stores Near Me</li>
                <li>Blogs</li>
                <li>FAQs</li>
                <li>Contact</li>
                <li>Privacy Policy</li>
                <li>Returns and Exchange Policy</li>
              </ul>
            </div>
          </div>

          {/* Newsletter Row */}
          <div className="mt-12 max-w-md border-t border-neutral-800 pt-8">
            <p className="text-[11px] font-semibold tracking-widest text-white uppercase">
              WE&apos;VE GOT YOU COVERED:
            </p>
            <p className="mt-2 text-xs text-neutral-400">
              Beyond the Outfit: Be the first to know about new arrivals, sales
              &amp; exclusive drops.
            </p>
            {subscribed ? (
              <p className="mt-3 text-xs text-white">Subscribed.</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) setSubscribed(true);
                }}
                className="mt-4 flex border border-neutral-700"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email"
                  className="flex-1 bg-transparent px-4 py-2.5 text-xs text-white placeholder:text-neutral-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="px-4 text-white hover:bg-neutral-800"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </footer>

      {/* Category Drawer — highest z-index, smooth left-to-right slide */}
      <div
        className={`fixed inset-0 z-[9999] flex transition-opacity duration-500 ${
          drawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-black/50"
        />
        <div
          className={`relative z-10 flex h-full w-72 flex-col bg-white p-6 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
            <span className="text-xs font-bold tracking-wider uppercase">
              Categories
            </span>
            <button onClick={() => setDrawerOpen(false)} aria-label="Close drawer">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-6 flex flex-col gap-4">
            {NAV_CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => {
                  setCategory(c.key);
                  setDrawerOpen(false);
                  document
                    .getElementById("catalog-grid")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left text-xs font-semibold tracking-wider uppercase text-neutral-800 hover:text-[#C93B2B]"
              >
                {c.key === "All" ? "SHOP ALL" : c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bag Drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
          <div className="flex h-full w-full max-w-md flex-col bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
              <h3 className="text-sm font-bold tracking-wider uppercase">
                Shopping Bag ({cartCount})
              </h3>
              <button onClick={() => setBagOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto py-5">
              {cart.length === 0 ? (
                <p className="text-xs text-neutral-500">Your bag is empty.</p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 border-b border-neutral-100 pb-3"
                  >
                    <img
                      src={item.image_url}
                      alt={item.product_name}
                      className="h-20 w-16 object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <p className="text-xs font-medium uppercase">
                          {item.product_name}
                        </p>
                        <p className="text-xs font-semibold text-[#C93B2B]">
                          Rs.{item.discounted_price.toLocaleString("en-IN")}.00
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="border border-neutral-300 p-1"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="border border-neutral-300 p-1"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="border-t border-neutral-200 pt-4">
                <div className="flex justify-between text-sm font-bold">
                  <span>Total</span>
                  <span>Rs.{cartTotal.toLocaleString("en-IN")}.00</span>
                </div>
                <button className="mt-4 w-full bg-[#111111] py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#C93B2B]">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
