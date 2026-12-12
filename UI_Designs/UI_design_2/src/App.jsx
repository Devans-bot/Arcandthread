import React, { useEffect, useState } from "react";
import "./styles/minimal.css";
import { PRODUCTS } from "./data/inventory";
import Header from "./components/Header";
import VideoHero from "./components/VideoHero";
import Hero from "./components/Hero";
import ProductTabs from "./components/ProductTabs";
import BespokeSection from "./components/BespokeSection";
import JournalSection from "./components/JournalSection";
import Footer from "./components/Footer";
import ProductDetailView from "./components/ProductDetailView";
import CartPageView from "./components/CartPageView";
import { X } from "lucide-react";

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inVideoHero, setInVideoHero] = useState(true);
  const [activeTab, setActiveTab] = useState("Shop");
  const [view, setView] = useState("home"); // "home" | "product" | "cart"
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [cart, setCart] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleAddToBag = (product, size = "Std", qty = 1) => {
    if (product.stock === 0) return;
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === product.id && i.size === size);
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, size, qty }];
    });
  };

  const handleUpdateQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id && i.size === size ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const handleRemove = (id, size) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.size === size)));
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    navigateView("product");
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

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

  const searchResults = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.product_name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="at2-root min-h-screen bg-[#F5F0E6] text-[#14120F]">
      <Header
        onSelectTab={(t) => {
          setActiveTab(t);
          navigateView("home");
        }}
        cartCount={cartCount}
        onOpenBag={() => navigateView("cart")}
        onOpenSearch={() => setSearchOpen(true)}
        inVideoHero={view === "home" ? inVideoHero : false}
      />

      {view === "product" ? (
        <ProductDetailView
          product={selectedProduct}
          onBack={() => navigateView("home")}
          onAddToBag={handleAddToBag}
          onOpenCart={() => navigateView("cart")}
        />
      ) : view === "cart" ? (
        <CartPageView
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
          onClear={() => setCart([])}
          onBack={() => navigateView("home")}
        />
      ) : (
        <main>
          <VideoHero
            reducedMotion={reducedMotion}
            onVideoPhaseChange={setInVideoHero}
          />

          <Hero
            reducedMotion={reducedMotion}
            onShopNow={() => {
              setActiveTab("Shop");
              document
                .getElementById("catalog-tabs")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          />

          <ProductTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onAddToBag={handleAddToBag}
            onOpenProduct={openProduct}
          />

          <BespokeSection />
          <JournalSection />
        </main>
      )}

      <Footer />

      {/* Minimal Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#14120F]/55 p-6 pt-24"
          role="dialog"
          aria-label="Search inventory"
        >
          <div className="w-full max-w-2xl rounded-[20px] border border-[#14120F]/25 bg-[#F5F0E6] p-6 text-[#14120F]">
            <div className="flex items-center justify-between border-b border-[#14120F]/25 pb-3">
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pieces or categories..."
                className="w-full bg-transparent text-base text-[#14120F] placeholder:text-[#14120F]/45 focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1 text-[#14120F]/75 hover:text-[#14120F]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto">
              {searchResults.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between border-b border-[#14120F]/10 pb-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={p.image_url}
                      alt={p.product_name}
                      className="h-12 w-10 rounded object-cover"
                    />
                    <div>
                      <p className="at2-serif text-lg">{p.product_name}</p>
                      <p className="text-[10px] uppercase tracking-widest text-[#14120F]/55">
                        {p.category}
                      </p>
                    </div>
                  </div>
                  <button
                    disabled={p.stock === 0}
                    onClick={() => {
                      handleAddToBag(p);
                      setSearchOpen(false);
                    }}
                    className="at2-btn-fill rounded-[10px] border border-[#14120F] px-4 py-1.5 text-[10px] uppercase tracking-widest"
                  >
                    {p.stock === 0 ? "Sold out" : "Add"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
