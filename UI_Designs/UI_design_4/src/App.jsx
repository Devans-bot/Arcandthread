import React, { useEffect, useState } from "react";
import {
  Menu,
  Search,
  ShoppingBag,
  Heart,
  User,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  X,
  Store,
  ArrowUp,
  ArrowLeft,
  Trash2,
  Check,
} from "lucide-react";
import {
  BRAND,
  HERO_VIDEOS,
  PRODUCTS,
  CATEGORY_CARDS,
} from "./data/inventory";
import BrandLogo from "../../../logo/BrandLogo.jsx";

const TRENDING_TABS = ["ALL", "SHOES", "SWEATSHIRTS", "WATCHES"];

const TAB_TO_CAT = {
  ALL: "All",
  SHOES: "Shoes",
  SWEATSHIRTS: "Sweatshirt",
  WATCHES: "Watch",
};

const SIZES_BY_CAT = {
  Shoes: ["UK 7", "UK 8", "UK 9", "UK 10"],
  Sweatshirt: ["S", "M", "L", "XL"],
  Watch: ["38mm", "40mm"],
};

export default function App() {
  const [trackIdx, setTrackIdx] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const videoRefs = React.useRef([]);

  const [view, setView] = useState("home"); // "home" | "product" | "cart"
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [detailSize, setDetailSize] = useState("M");
  const [detailQty, setDetailQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  const MOBILE_PORTRAIT_VIDEOS = [
    {
      id: "MOB-1",
      video_url:
        "/Videos/Sweatshirt video/4c17dfcca8776063b21372af37ae4c80_720w_f092b673_1080p.mp4",
    },
    {
      id: "MOB-2",
      video_url:
        "/Videos/Sweatshirt video/Untitled_Scene_12-12_09_48_07_94529eb7_t0-5.7.mp4",
    },
    {
      id: "MOB-3",
      video_url:
        "/Videos/Watch video/cinematic_motion_zoom_cut_video_bac48c3a.mp4",
    },
  ];

  const activeVideos = isMobile ? MOBILE_PORTRAIT_VIDEOS : HERO_VIDEOS;
  const slides = [...activeVideos, activeVideos[0]];

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  const [activeTab, setActiveTab] = useState("ALL");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [storesOpen, setStoresOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  const advanceFromRight = React.useCallback(() => {
    setTransitionEnabled(true);
    setTrackIdx((prev) =>
      prev >= activeVideos.length ? activeVideos.length : prev + 1
    );
  }, [activeVideos.length]);

  // Play only the active video from start; pause others
  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === trackIdx) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [trackIdx, isMobile]);

  // Seamless infinite loop reset after sliding onto cloned first slide
  const handleTrackTransitionEnd = () => {
    if (trackIdx === activeVideos.length) {
      setTransitionEnabled(false);
      setTrackIdx(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setTransitionEnabled(true));
      });
    }
  };

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const selectedCat = TAB_TO_CAT[activeTab];
  const filteredProducts =
    selectedCat === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCat);

  const selectCategoryAndScroll = (catKey) => {
    const match = Object.entries(TAB_TO_CAT).find(([, v]) => v === catKey);
    setActiveTab(match ? match[0] : "ALL");
    document
      .getElementById("trending-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.discounted_price * i.qty, 0);

  const searchResults = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.product_name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div
      className="min-h-screen bg-white text-neutral-900"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Header (White, Left Hamburger, Center Wordmark, Right 4 Icons) */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
        <div className="flex w-full items-center justify-between px-4 py-3.5 sm:px-6">
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="-ml-[5px] p-1 text-neutral-800 hover:text-black"
          >
            <Menu className="h-5 w-5 stroke-[1.5]" />
          </button>

          <a href="#top" aria-label={BRAND.name}>
            <BrandLogo
              iconColor="#14120F"
              textColor="#14120F"
              taglineColor="#737373"
              fontFamily="'Cormorant Garamond', Georgia, serif"
            />
          </a>

          <div className="flex items-center gap-2 sm:gap-4 text-neutral-800">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="p-1 hover:text-black"
            >
              <Search className="h-5 w-5 stroke-[1.5]" />
            </button>
            <button
              onClick={() => {
                setOrderDone(false);
                navigateView("cart");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="Shopping Bag"
              className="relative p-1 hover:text-black"
            >
              <ShoppingBag className="h-5 w-5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#D94E34] text-[9px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("trending-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              aria-label="Wishlist"
              className="relative p-1 hover:text-black"
            >
              <Heart className="h-5 w-5 stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute -right-1 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[9px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setStoresOpen(true)}
              aria-label="Stores & Account"
              className="p-1 hover:text-black"
            >
              <User className="h-5 w-5 stroke-[1.5]" />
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
            <ArrowLeft className="h-4 w-4" /> Back to Store
          </button>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="aspect-[3/4] overflow-hidden bg-neutral-100">
                <img
                  src={selectedProduct.image_url}
                  alt={selectedProduct.product_name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6 lg:pl-6">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                {selectedProduct.category} · {selectedProduct.id}
              </p>
              <h1 className="mt-2 text-3xl font-bold text-black sm:text-4xl">
                {selectedProduct.product_name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#D94E34]">
                  ₹{selectedProduct.discounted_price.toLocaleString("en-IN")}
                </span>
                <span className="text-sm text-neutral-400 line-through">
                  ₹{selectedProduct.original_price.toLocaleString("en-IN")}
                </span>
                <span className="bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700">
                  {selectedProduct.discount_percent.toLowerCase()} off
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-neutral-600">
                Crafted in small batches by Arch &amp; Thread. Flat ₹2,000 off
                retail price.
              </p>

              <div className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-black">
                  Size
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
                  className="flex-1 bg-black px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#D94E34]"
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
                className="mt-5 self-start text-xs font-semibold uppercase tracking-wider text-black underline underline-offset-4 hover:text-[#D94E34]"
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
            Shopping Bag ({cartCount})
          </h1>

          {orderDone ? (
            <div className="mt-8 border border-neutral-200 bg-neutral-50 p-10 text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#D94E34]">
                Order Confirmed
              </p>
              <p className="mt-2 text-xs text-neutral-600">
                Dispatched from Gorakhpur-Basharatpur Arc &amp; Thread.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="mt-8 border border-neutral-200 bg-neutral-50 p-12 text-center">
              <p className="text-sm text-neutral-500">Your bag is empty.</p>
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
                      <h2 className="mt-1 text-base font-semibold text-black">
                        {item.product_name}
                      </h2>
                      <p className="mt-1 text-sm font-bold text-[#D94E34]">
                        ₹{item.discounted_price.toLocaleString("en-IN")}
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
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <button
                  type="submit"
                  className="w-full bg-black py-3.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#D94E34]"
                >
                  Place Order
                </button>
              </form>
            </div>
          )}
        </main>
      ) : (
        <>
      {/* 1. HERO SECTION — Infinite Horizontal Scroll Videos from Right (Advances on Video End) */}
      <section id="top" className="relative w-full overflow-hidden bg-neutral-100">
        <div
          onTransitionEnd={handleTrackTransitionEnd}
          className={`flex ${
            transitionEnabled
              ? "transition-transform duration-700 ease-out"
              : ""
          }`}
          style={{ transform: `translateX(-${trackIdx * 100}%)` }}
        >
          {slides.map((vid, idx) => (
            <div key={`${vid.id}-${idx}`} className="w-full flex-shrink-0">
              <video
                ref={(el) => (videoRefs.current[idx] = el)}
                src={vid.video_url}
                muted
                playsInline
                webkit-playsinline="true"
                preload="auto"
                disablePictureInPicture
                data-autoplay={idx === trackIdx ? "true" : "false"}
                onEnded={idx === trackIdx ? advanceFromRight : undefined}
                className="h-[70vh] w-full object-cover md:h-[78vh]"
              />
            </div>
          ))}
        </div>

        {/* Minimal Left/Right Carousel Arrows */}
        <button
          onClick={() => {
            setTransitionEnabled(true);
            setTrackIdx((prev) =>
              prev === 0 ? activeVideos.length - 1 : prev - 1
            );
          }}
          aria-label="Previous video"
          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 text-neutral-700 transition hover:text-black"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={advanceFromRight}
          aria-label="Next video"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-neutral-700 transition hover:text-black"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </section>

      {/* 2. SHOP BY CATEGORY (Screenshot 2) */}
      <section className="mx-auto max-w-[1440px] px-6 py-12">
        <div className="mb-8 inline-block border-b-2 border-[#C86446] pb-2 pr-12">
          <p className="text-2xl font-light leading-none tracking-tight text-neutral-800 sm:text-3xl">
            SHOP BY
          </p>
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-black sm:text-3xl">
            CATEGORY
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {CATEGORY_CARDS.map((card) => (
            <div
              key={card.label}
              className="group flex flex-col items-center text-center"
            >
              <h3 className="mb-4 text-sm font-medium tracking-wider text-neutral-900 uppercase">
                {card.label}
              </h3>
              <button
                onClick={() => selectCategoryAndScroll(card.key)}
                className="w-full overflow-hidden bg-neutral-50"
              >
                <img
                  src={card.image}
                  alt={card.label}
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </button>
              <button
                onClick={() => selectCategoryAndScroll(card.key)}
                className="mt-4 text-xs font-medium tracking-wider text-neutral-900 underline underline-offset-4 hover:text-[#D94E34]"
              >
                SHOP ALL
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. LAST FEW BESTSELLERS LEFT · UP TO 62% OFF BANNER (Screenshot 2 & 3) */}
      <section className="w-full bg-[#F4F4F4]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 px-6 py-10 md:grid-cols-12">
          <div className="text-center md:col-span-4 md:text-right">
            <p className="text-3xl font-light leading-tight tracking-tight text-black sm:text-4xl">
              LAST FEW
            </p>
            <p className="text-3xl font-normal leading-tight tracking-tight text-black sm:text-4xl">
              BESTSELLERS
            </p>
            <p className="text-3xl font-light leading-tight tracking-tight text-black sm:text-4xl">
              LEFT
            </p>
          </div>

          <div className="flex justify-center md:col-span-4">
            <img
              src="/Images/Sweatshirt images /Burgundy_sweathsirt.png"
              alt="Bestsellers Archive"
              className="h-64 w-64 object-cover"
            />
          </div>

          <div className="text-center md:col-span-4 md:text-left">
            <p className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
              UP TO 62% OFF
            </p>
          </div>
        </div>

        {/* 4-column editorial strip below banner (Screenshot 3 bottom) */}
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-2 px-2 pb-4 md:grid-cols-4">
          {[
            "/Images/Shoe IMages/Biege_Sports.jpeg",
            "/Images/Sweatshirt images /Black_sweathsirt.png",
            "/Images/Wacth images/Phantom_1.jpeg",
            "/Images/Shoe IMages/Court_low.jpeg",
          ].map((src, i) => (
            <button
              key={i}
              onClick={() => selectCategoryAndScroll("All")}
              className="overflow-hidden bg-neutral-200"
            >
              <img
                src={src}
                alt={`Editorial look ${i + 1}`}
                className="aspect-[3/4] w-full object-cover transition duration-500 hover:scale-105"
              />
            </button>
          ))}
        </div>
      </section>

      {/* 4. NEW ARRIVALS, SALE & SHOP ALL STRIPS */}
      <section className="mx-auto max-w-[1440px] space-y-12 px-6 pt-12">
        {[
          { title: "NEW ARRIVALS", items: PRODUCTS.slice(0, 5) },
          { title: "SALE — FLAT ₹2,000 OFF", items: PRODUCTS.slice(5, 10) },
        ].map((strip) => (
          <div key={strip.title}>
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <h2 className="text-xl font-bold tracking-tight text-black uppercase sm:text-2xl">
                {strip.title}
              </h2>
              <button
                onClick={() => selectCategoryAndScroll("All")}
                className="text-xs font-semibold uppercase tracking-wider text-black underline underline-offset-4 hover:text-[#D94E34]"
              >
                SHOP ALL
              </button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
              {strip.items.map((p) => (
                <article key={`${strip.title}-${p.id}`} className="group flex flex-col">
                  <div
                    onClick={() => openProduct(p)}
                    className="aspect-[3/4] cursor-pointer overflow-hidden bg-neutral-100"
                  >
                    <img
                      src={p.image_url}
                      alt={p.product_name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <button
                    onClick={() => openProduct(p)}
                    className="mt-2 truncate text-left text-xs text-neutral-900 hover:underline"
                  >
                    {p.product_name}
                  </button>
                  <div className="mt-0.5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#D94E34]">₹{p.discounted_price}</span>
                    <button
                      onClick={() => addToCart(p)}
                      aria-label={`Add ${p.product_name}`}
                      className="p-1 text-neutral-800 hover:text-black"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* 5. TRENDING 5-COLUMN PRODUCT GRID (SHOP ALL) */}
      <section
        id="trending-section"
        className="mx-auto max-w-[1440px] px-6 py-14"
      >
        <h2 className="text-2xl font-bold tracking-tight text-black uppercase sm:text-3xl">
          TRENDING
        </h2>

        {/* Filter Tabs */}
        <div className="mt-5 flex flex-wrap gap-6 border-b border-neutral-200">
          {TRENDING_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-xs tracking-wider uppercase transition ${
                activeTab === tab
                  ? "border-b-2 border-black font-semibold text-black"
                  : "text-neutral-500 hover:text-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 5-Column Grid */}
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
          {filteredProducts.map((product) => {
            const wished = wishlist.includes(product.id);
            return (
              <article key={product.id} className="group flex flex-col">
                <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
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
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className="absolute right-2.5 top-2.5 p-1 text-neutral-800 transition hover:scale-110"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        wished ? "fill-[#D94E34] text-[#D94E34]" : ""
                      }`}
                    />
                  </button>
                </div>

                <div className="mt-2.5">
                  <button
                    onClick={() => openProduct(product)}
                    className="block w-full truncate text-left text-xs font-normal text-neutral-900 hover:underline"
                  >
                    {product.product_name}
                  </button>
                  <div className="mt-1 flex items-center justify-between gap-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="font-semibold text-[#D94E34]">
                        ₹{product.discounted_price}
                      </span>
                      <span className="text-[11px] text-neutral-400 line-through">
                        ₹{product.original_price}
                      </span>
                      <span className="bg-neutral-100 px-1.5 py-0.5 text-[10px] text-neutral-700">
                        {product.discount_percent.toLowerCase()} off
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      aria-label={`Add ${product.product_name} to bag`}
                      className="p-1 text-neutral-800 hover:text-black"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      </>
      )}

      {/* Minimal Footer */}
      <footer className="border-t border-neutral-200 bg-neutral-50 px-6 py-10 text-center text-xs text-neutral-500">
        <p className="font-semibold tracking-[0.25em] text-black uppercase">
          {BRAND.name}
        </p>
        <p className="mt-2">Gorakhpur-Basharatpur Arc &amp; Thread</p>
        <p className="mt-1">{BRAND.tagline}</p>
      </footer>

      {/* Floating Scroll-to-Top + Stores Button (Screenshots 1–6) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="flex h-9 w-9 items-center justify-center rounded bg-[#D94E34] text-white shadow-md hover:bg-black"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
        <button
          onClick={() => setStoresOpen(true)}
          className="flex flex-col items-center justify-center rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-[10px] font-medium text-neutral-800 shadow-lg hover:border-neutral-400"
        >
          <Store className="mb-0.5 h-4 w-4" />
          <span>Stores</span>
        </button>
      </div>

      {/* Category Drawer — highest z-index, smooth left-to-right slide */}
      <div
        className={`fixed inset-0 z-[9999] flex transition-opacity duration-500 ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0 bg-black/40"
        />
        <div
          className={`relative z-10 flex h-full w-72 flex-col bg-white p-6 shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
            <span className="text-sm font-bold tracking-[0.22em] uppercase">
              {BRAND.name}
            </span>
            <button onClick={() => setMenuOpen(false)} aria-label="Close drawer">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-6 flex flex-col gap-4">
            {[
              { label: "Shop All", tab: "ALL" },
              { label: "Shoes", tab: "SHOES" },
              { label: "Sweatshirts", tab: "SWEATSHIRTS" },
              { label: "Watches", tab: "WATCHES" },
              { label: "Bestsellers", tab: "ALL" },
              { label: "Sale", tab: "ALL" },
              { label: "New Arrivals", tab: "ALL" },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  setActiveTab(item.tab);
                  setMenuOpen(false);
                  document
                    .getElementById("trending-section")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left text-xs font-medium tracking-wider uppercase text-neutral-800 hover:text-[#D94E34]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 p-6 pt-20">
          <div className="w-full max-w-xl rounded-lg bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full text-sm focus:outline-none"
              />
              <button onClick={() => setSearchOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 max-h-64 space-y-3 overflow-y-auto">
              {searchResults.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between border-b border-neutral-100 pb-2"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={p.image_url}
                      alt={p.product_name}
                      className="h-12 w-10 object-cover"
                    />
                    <div>
                      <p className="text-xs font-medium">{p.product_name}</p>
                      <p className="text-xs text-[#D94E34]">
                        ₹{p.discounted_price}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      addToCart(p);
                      setSearchOpen(false);
                    }}
                    className="bg-black px-3 py-1 text-[10px] font-medium text-white uppercase"
                  >
                    Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bag Drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45">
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
                        <p className="text-xs font-medium">
                          {item.product_name}
                        </p>
                        <p className="text-xs font-semibold text-[#D94E34]">
                          ₹{item.discounted_price}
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
                  <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <button className="mt-4 w-full bg-black py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#D94E34]">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Stores Modal */}
      {storesOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-6">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <h3 className="text-sm font-bold uppercase tracking-wider">
                Arch &amp; Thread Stores
              </h3>
              <button onClick={() => setStoresOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs text-neutral-700">
              <p>
                <strong>Flagship:</strong> Gorakhpur-Basharatpur Arc &amp; Thread
              </p>
              <p>
                <strong>New Delhi:</strong> 14 Ambawatta One, Mehrauli
              </p>
              <p>
                <strong>Mumbai:</strong> 28 Rope Walk Lane, Kala Ghoda
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
