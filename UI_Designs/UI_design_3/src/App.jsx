import React, { useEffect, useState } from "react";
import {
  ShoppingBag,
  Plus,
  Minus,
  X,
  ArrowUpRight,
  Compass,
  ArrowLeft,
  Trash2,
  Check,
} from "lucide-react";
import "./styles/exhibition.css";
import BrandLogo from "../../../logo/BrandLogo.jsx";
import { BRAND, PRODUCTS, CATEGORIES } from "./data/inventory";
import VideoCurtain from "./components/VideoCurtain";
import Carousel3DStage from "./components/Carousel3DStage";

const SIZES_BY_CAT = {
  Shoes: ["UK 7", "UK 8", "UK 9", "UK 10"],
  Sweatshirt: ["S", "M", "L", "XL"],
  Watch: ["38mm", "40mm"],
};

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [view, setView] = useState("home"); // "home" | "product" | "cart"
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [detailSize, setDetailSize] = useState("M");
  const [detailQty, setDetailQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const newArrivals = PRODUCTS.filter((p) => p.isNew);
  const bestsellers = PRODUCTS.filter((p) => p.bestseller);
  const saleItems = PRODUCTS.filter((p) => p.onSale).slice(0, 4);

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

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.discounted_price * i.qty, 0);

  return (
    <div className="at3-root min-h-screen bg-[#070709] text-[#F2EFE9]">
      {/* Fixed Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#F2EFE9]/10 bg-[#070709]/95 backdrop-blur-md">
        <div className="flex w-full items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open categories drawer"
              className="-ml-[5px] border border-[#F2EFE9]/25 p-2 text-[#D4B478] transition hover:border-[#D4B478]"
            >
              <Compass className="h-4 w-4" />
            </button>
            <BrandLogo
              iconColor="#D4B478"
              textColor="#F2EFE9"
              taglineColor="#D4B478"
              fontFamily="'Playfair Display', Georgia, serif"
              size="sm"
            />
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            <a
              href="#stage-3d"
              className="text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9]/70 transition hover:text-[#D4B478]"
            >
              3D Stage
            </a>
            <a
              href="#new-arrivals"
              className="text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9]/70 transition hover:text-[#D4B478]"
            >
              New Arrivals
            </a>
            <a
              href="#bestsellers"
              className="text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9]/70 transition hover:text-[#D4B478]"
            >
              Bestsellers
            </a>
            <a
              href="#seasonal-sale"
              className="text-[11px] uppercase tracking-[0.22em] text-[#D4B478] transition hover:text-[#F2EFE9]"
            >
              Sale
            </a>
            <a
              href="#archive-index"
              className="text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9]/70 transition hover:text-[#D4B478]"
            >
              Shop All
            </a>
          </nav>

          <button
            onClick={() => {
              setOrderDone(false);
              navigateView("cart");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-1.5 border border-[#F2EFE9]/25 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#F2EFE9] transition hover:border-[#D4B478] hover:text-[#D4B478] sm:gap-2 sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.2em]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </header>

      {view === "product" ? (
        <main className="mx-auto max-w-6xl px-4 pb-24 pt-24 sm:px-6">
          <button
            onClick={() => navigateView("home")}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#D4B478] hover:text-[#F2EFE9]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Runway
          </button>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="aspect-[4/5] overflow-hidden border border-[#F2EFE9]/15 bg-[#0E0E12]">
                <img
                  src={selectedProduct.image_url}
                  alt={selectedProduct.product_name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6 lg:pl-6">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D4B478]">
                {selectedProduct.category} · {selectedProduct.id}
              </p>
              <h1 className="at3-serif mt-2 text-4xl text-[#F2EFE9] sm:text-5xl">
                {selectedProduct.product_name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-medium text-[#F2EFE9]">
                  ₹{selectedProduct.discounted_price.toLocaleString("en-IN")}
                </span>
                <span className="text-sm text-[#F2EFE9]/40 line-through">
                  ₹{selectedProduct.original_price.toLocaleString("en-IN")}
                </span>
                <span className="text-xs uppercase tracking-wider text-[#D4B478]">
                  Save {selectedProduct.discount_percent}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#F2EFE9]/75">
                Limited Arch &amp; Thread archive release with ₹2,000 seasonal
                markdown.
              </p>

              <div className="mt-7">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4B478]">
                  Select Size
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(SIZES_BY_CAT[selectedProduct.category] || ["One Size"]).map(
                    (s) => (
                      <button
                        key={s}
                        onClick={() => setDetailSize(s)}
                        className={`border px-4 py-2 text-xs uppercase transition ${
                          detailSize === s
                            ? "border-[#D4B478] bg-[#D4B478] font-medium text-[#070709]"
                            : "border-[#F2EFE9]/25 text-[#F2EFE9]/80 hover:border-[#D4B478]"
                        }`}
                      >
                        {s}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="flex items-center border border-[#F2EFE9]/25">
                  <button
                    onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs">{detailQty}</span>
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
                  className="flex-1 bg-[#D4B478] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#070709] transition hover:bg-[#F2EFE9]"
                >
                  {addedFeedback ? (
                    <span className="inline-flex items-center gap-2">
                      <Check className="h-4 w-4" /> Added to Bag
                    </span>
                  ) : (
                    "Add to Bag"
                  )}
                </button>
              </div>

              <button
                onClick={() => navigateView("cart")}
                className="mt-5 self-start text-xs uppercase tracking-[0.22em] text-[#D4B478] underline underline-offset-8"
              >
                Go to Cart Page →
              </button>
            </div>
          </div>
        </main>
      ) : view === "cart" ? (
        <main className="mx-auto max-w-6xl px-4 pb-24 pt-24 sm:px-6">
          <button
            onClick={() => navigateView("home")}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#D4B478] hover:text-[#F2EFE9]"
          >
            <ArrowLeft className="h-4 w-4" /> Continue Shopping
          </button>

          <h1 className="at3-serif mt-4 text-4xl text-[#F2EFE9] sm:text-5xl">
            Shopping Bag
          </h1>

          {orderDone ? (
            <div className="mt-8 border border-[#D4B478]/35 bg-[#0E0E12] p-10 text-center">
              <p className="text-xs uppercase tracking-[0.25em] text-[#D4B478]">
                Order Confirmed
              </p>
              <p className="mt-3 text-sm text-[#F2EFE9]/75">
                Your order is confirmed for dispatch from Gorakhpur-Basharatpur
                Arc &amp; Thread.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="mt-8 border border-[#F2EFE9]/15 bg-[#0E0E12] p-12 text-center">
              <p className="text-sm text-[#F2EFE9]/60">Your bag is empty.</p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="divide-y divide-[#F2EFE9]/15 border-y border-[#F2EFE9]/15 lg:col-span-7">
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
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4B478]">
                        {item.category} · Size {item.size}
                      </p>
                      <h2 className="at3-serif mt-1 text-2xl">
                        {item.product_name}
                      </h2>
                      <p className="mt-1 text-sm">
                        ₹{item.discounted_price.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQty(item.id, item.size, -1)}
                        className="border border-[#F2EFE9]/25 p-1.5"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.size, 1)}
                        className="border border-[#F2EFE9]/25 p-1.5"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id, item.size)}
                        className="ml-2 p-1.5 text-[#F2EFE9]/50 hover:text-[#D4B478]"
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
                className="h-fit space-y-4 border border-[#F2EFE9]/15 bg-[#0E0E12] p-6 sm:p-8 lg:col-span-5"
              >
                <h2 className="at3-serif text-2xl text-[#D4B478]">Checkout</h2>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  className="w-full border border-[#F2EFE9]/20 bg-[#070709] px-4 py-3 text-sm focus:border-[#D4B478] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="Shipping Address"
                  className="w-full border border-[#F2EFE9]/20 bg-[#070709] px-4 py-3 text-sm focus:border-[#D4B478] focus:outline-none"
                />
                <div className="flex justify-between border-t border-[#F2EFE9]/15 pt-4 text-base font-medium">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#D4B478] py-3.5 text-xs font-medium uppercase tracking-widest text-[#070709] hover:bg-[#F2EFE9]"
                >
                  Place Order
                </button>
              </form>
            </div>
          )}
        </main>
      ) : (
        <>

      {/* 1. 3D Split Cinema Hero (Unique to Design 3) */}
      <VideoCurtain reducedMotion={reducedMotion} />

      {/* 2. Interactive 3D Revolving Carousel Stage */}
      <section id="stage-3d" className="bg-[#070709] py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-[#D4B478]">
              01 / 3D Spatial Stage
            </p>
            <h2 className="at3-serif mt-2 text-4xl font-normal text-[#F2EFE9] sm:text-5xl">
              Rotate the Archive
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition ${
                  activeCategory === cat
                    ? "bg-[#D4B478] font-medium text-[#070709]"
                    : "border border-[#F2EFE9]/20 text-[#F2EFE9]/70 hover:border-[#F2EFE9]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <Carousel3DStage
          products={filtered}
          onAdd={(p) => {
            addToCart(p);
            navigateView("cart");
          }}
          onInspect={openProduct}
          reducedMotion={reducedMotion}
        />
      </section>

      {/* 3. New Arrivals Section */}
      <section
        id="new-arrivals"
        className="border-t border-[#F2EFE9]/10 bg-[#0A0A0D] px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between border-b border-[#F2EFE9]/12 pb-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-[#D4B478]">
                02 / Fresh Drops
              </p>
              <h2 className="at3-serif mt-2 text-4xl text-[#F2EFE9] sm:text-5xl">
                New Arrivals
              </h2>
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#F2EFE9]/50">
              {newArrivals.length} Pieces
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.slice(0, 4).map((product) => (
              <article
                key={product.id}
                className="group flex flex-col border border-[#F2EFE9]/12 bg-[#0E0E12] p-3 transition hover:border-[#D4B478]/60"
              >
                <div
                  onClick={() => openProduct(product)}
                  className="aspect-[4/5] cursor-pointer overflow-hidden bg-[#141418]"
                >
                  <img
                    src={product.image_url}
                    alt={product.product_name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4B478]">
                      New · {product.category}
                    </span>
                    <h3 className="at3-serif mt-1 text-2xl text-[#F2EFE9]">
                      {product.product_name}
                    </h3>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    aria-label={`Add ${product.product_name}`}
                    className="border border-[#F2EFE9]/25 p-2 text-[#F2EFE9] transition hover:border-[#D4B478] hover:bg-[#D4B478] hover:text-[#070709]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="text-sm font-medium text-[#F2EFE9]">
                    ₹{product.discounted_price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-[#F2EFE9]/35 line-through">
                    ₹{product.original_price.toLocaleString("en-IN")}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bestsellers Section */}
      <section
        id="bestsellers"
        className="border-t border-[#F2EFE9]/10 bg-[#070709] px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between border-b border-[#F2EFE9]/12 pb-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-[#D4B478]">
                03 / Most Requested
              </p>
              <h2 className="at3-serif mt-2 text-4xl text-[#F2EFE9] sm:text-5xl">
                Bestsellers
              </h2>
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#F2EFE9]/50">
              {bestsellers.length} Icons
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Spotlight Bestseller */}
            {bestsellers[0] && (
              <div className="group flex flex-col justify-between border border-[#F2EFE9]/15 bg-[#0E0E12] p-6 lg:col-span-5">
                <div
                  onClick={() => openProduct(bestsellers[0])}
                  className="aspect-[4/5] cursor-pointer overflow-hidden"
                >
                  <img
                    src={bestsellers[0].image_url}
                    alt={bestsellers[0].product_name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#D4B478]">
                      #1 Bestseller · {bestsellers[0].category}
                    </span>
                    <h3 className="at3-serif mt-1 text-3xl text-[#F2EFE9]">
                      {bestsellers[0].product_name}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#F2EFE9]">
                      ₹{bestsellers[0].discounted_price.toLocaleString("en-IN")}{" "}
                      <span className="ml-2 text-xs text-[#F2EFE9]/35 line-through">
                        ₹{bestsellers[0].original_price.toLocaleString("en-IN")}
                      </span>
                    </p>
                  </div>
                  <button
                    onClick={() => addToCart(bestsellers[0])}
                    className="bg-[#D4B478] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#070709] hover:bg-[#F2EFE9]"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            )}

            {/* Remaining Bestsellers */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {bestsellers.slice(1, 5).map((product) => (
                <div
                  key={product.id}
                  className="group flex flex-col justify-between border border-[#F2EFE9]/12 bg-[#0E0E12] p-4 transition hover:border-[#D4B478]/60"
                >
                  <div
                    onClick={() => openProduct(product)}
                    className="aspect-[4/4] cursor-pointer overflow-hidden"
                  >
                    <img
                      src={product.image_url}
                      alt={product.product_name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4B478]">
                        Bestseller
                      </span>
                      <h3 className="at3-serif text-xl text-[#F2EFE9]">
                        {product.product_name}
                      </h3>
                      <p className="text-xs text-[#F2EFE9]/85">
                        ₹{product.discounted_price.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="border border-[#F2EFE9]/25 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] hover:border-[#D4B478] hover:text-[#D4B478]"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Seasonal Sale Section */}
      <section
        id="seasonal-sale"
        className="border-t border-[#F2EFE9]/10 bg-[#120E0D] px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D4B478]/30 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-[#D4B478]">
                04 / Archive Markdown
              </p>
              <h2 className="at3-serif mt-2 text-4xl text-[#F2EFE9] sm:text-5xl">
                Seasonal Sale — Flat ₹2,000 Off
              </h2>
            </div>
            <span className="border border-[#D4B478] px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[#D4B478]">
              Up to 62% Off
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {saleItems.map((product) => (
              <article
                key={product.id}
                className="group border border-[#D4B478]/25 bg-[#070709] p-4 transition hover:border-[#D4B478]"
              >
                <div
                  onClick={() => openProduct(product)}
                  className="aspect-[4/5] cursor-pointer overflow-hidden"
                >
                  <img
                    src={product.image_url}
                    alt={product.product_name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#D4B478]">
                    Save {product.discount_percent}
                  </span>
                  <h3 className="at3-serif mt-1 text-2xl text-[#F2EFE9]">
                    {product.product_name}
                  </h3>
                  <div className="mt-2 flex items-center justify-between">
                    <div>
                      <span className="text-base font-medium text-[#D4B478]">
                        ₹{product.discounted_price.toLocaleString("en-IN")}
                      </span>
                      <span className="ml-2 text-xs text-[#F2EFE9]/35 line-through">
                        ₹{product.original_price.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-[#D4B478] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#070709] hover:bg-[#F2EFE9]"
                    >
                      Claim
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Cursor-Preview Architectural Index */}
      <section
        id="archive-index"
        onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
        className="relative border-t border-[#F2EFE9]/10 bg-[#0B0B0E] px-6 py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-baseline justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-[#D4B478]">
                05 / Full Catalog
              </p>
              <h2 className="at3-serif mt-2 text-3xl text-[#F2EFE9] sm:text-4xl">
                Complete Index
              </h2>
            </div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#F2EFE9]/50">
              Hover to preview
            </span>
          </div>

          <div className="divide-y divide-[#F2EFE9]/12 border-y border-[#F2EFE9]/12">
            {filtered.map((product, idx) => (
              <div
                key={product.id}
                onMouseEnter={() => setHoveredProduct(product)}
                onMouseLeave={() => setHoveredProduct(null)}
                onClick={() => openProduct(product)}
                className="group flex cursor-pointer items-center justify-between gap-4 py-5 transition-colors hover:bg-[#F2EFE9]/[0.03] sm:px-4"
              >
                <div className="flex items-center gap-6">
                  <span className="font-mono text-xs text-[#D4B478]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="at3-serif text-2xl text-[#F2EFE9] transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                    {product.product_name}
                  </h3>
                </div>

                <div className="flex items-center gap-6">
                  <span className="hidden text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9]/50 sm:inline">
                    {product.category}
                  </span>
                  <div className="text-right">
                    <span className="text-sm font-medium text-[#F2EFE9]">
                      ₹{product.discounted_price.toLocaleString("en-IN")}
                    </span>
                    <span className="ml-2 text-xs text-[#F2EFE9]/35 line-through">
                      ₹{product.original_price.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#D4B478] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Cursor-Following Preview Photo */}
        {!reducedMotion && hoveredProduct && (
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${cursorPos.x + 24}px, ${
                cursorPos.y - 120
              }px, 0) rotate(2.5deg)`,
            }}
            className="pointer-events-none fixed left-0 top-0 z-30 hidden w-48 overflow-hidden border border-[#F2EFE9]/20 bg-[#070709] shadow-2xl lg:block"
          >
            <img
              src={hoveredProduct.image_url}
              alt=""
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
        )}
      </section>

        </>
      )}

      {/* Footer */}
      <footer className="border-t border-[#F2EFE9]/10 bg-[#070709] px-6 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="at3-serif text-3xl text-[#F2EFE9]">{BRAND.name}</p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-[#D4B478]">
              {BRAND.tagline}
            </p>
            {subscribed ? (
              <p className="mt-5 text-xs text-[#D4B478]">
                Subscribed to the Midnight Runway dispatch.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
                className="mt-5 flex max-w-sm border border-[#F2EFE9]/20"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="flex-1 bg-transparent px-4 py-2.5 text-xs text-[#F2EFE9] placeholder:text-[#F2EFE9]/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#D4B478] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#070709]"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D4B478]">
              Flagship
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#F2EFE9]/70">
              Gorakhpur-Basharatpur Arc &amp; Thread
              <br />
              Tue – Sun · 11:00 – 20:00
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D4B478]">
              Sections
            </p>
            <div className="mt-3 flex flex-col gap-2 text-xs text-[#F2EFE9]/70">
              <a href="#new-arrivals" className="hover:text-[#F2EFE9]">
                New Arrivals
              </a>
              <a href="#bestsellers" className="hover:text-[#F2EFE9]">
                Bestsellers
              </a>
              <a href="#seasonal-sale" className="hover:text-[#F2EFE9]">
                Seasonal Sale
              </a>
              <a href="#archive-index" className="hover:text-[#F2EFE9]">
                Shop All
              </a>
            </div>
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
          className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        />
        <div
          className={`relative z-10 flex h-full w-80 flex-col border-r border-[#F2EFE9]/15 bg-[#0E0E12] p-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#F2EFE9]/15 pb-4">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#D4B478]">
              Categories
            </span>
            <button
              onClick={() => setDrawerOpen(false)}
              aria-label="Close drawer"
              className="p-1 text-[#F2EFE9]/70 hover:text-[#D4B478]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-6 flex flex-col gap-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setDrawerOpen(false);
                  document
                    .getElementById("archive-index")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="at3-serif text-left text-3xl text-[#F2EFE9] hover:text-[#D4B478]"
              >
                {cat === "All" ? "Shop All" : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

          </div>
  );
}
