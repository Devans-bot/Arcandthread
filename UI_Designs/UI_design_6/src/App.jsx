import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { PRODUCTS } from "./data/inventory";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [page, setPage] = useState("home");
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

  useEffect(() => {
    const onPopState = () => {
      const parts = window.location.hash.replace("#", "").split("/");
      const sub = parts[0]?.startsWith("UI_design_") ? parts[1] : parts[0];
      setPage(sub || "home");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (target) => {
    if (target === page) return;
    const prefix = window.location.hash.replace("#", "").split("/")[0];
    const base = prefix.startsWith("UI_design_") ? `#${prefix}` : "#";
    const nextHash = target === "home" ? base : `${base}/${target}`;
    window.history.pushState({ page: target }, "", nextHash);
    setPage(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    navigate("product");
  };

  const addToCart = (product, size, colour, qty = 1) => {
    if (product.stock === 0) return;
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.id === product.id && i.size === size && i.colour === colour
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, size, colour, qty }];
    });
  };

  const quickAdd = (product) => {
    addToCart(
      product,
      product.sizes[0] || "One Size",
      product.colours[0] || "",
      1
    );
  };

  const updateQty = (id, size, colour, delta) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id && i.size === size && i.colour === colour
            ? { ...i, qty: i.qty + delta }
            : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (id, size, colour) => {
    setCart((prev) =>
      prev.filter(
        (i) => !(i.id === id && i.size === size && i.colour === colour)
      )
    );
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const searchResults = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div
      className="min-h-screen bg-[#F7F6F3] text-[#14120F]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <Header
        currentPage={page}
        navigate={navigate}
        cartCount={cartCount}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main>
        {page === "home" && (
          <HomePage
            navigate={navigate}
            openProduct={openProduct}
            quickAdd={quickAdd}
            reducedMotion={reducedMotion}
          />
        )}

        {(page === "Sweatshirts" ||
          page === "Shoes" ||
          page === "Watches" ||
          page === "Sale") && (
          <CategoryPage
            categoryKey={page}
            openProduct={openProduct}
            quickAdd={quickAdd}
          />
        )}

        {page === "product" && (
          <ProductDetailPage
            product={selectedProduct}
            navigate={navigate}
            openProduct={openProduct}
            addToCart={addToCart}
            reducedMotion={reducedMotion}
          />
        )}

        {page === "cart" && (
          <CartPage
            cart={cart}
            updateQty={updateQty}
            removeItem={removeItem}
            navigate={navigate}
          />
        )}

        {page === "checkout" && (
          <CheckoutPage
            cart={cart}
            clearCart={() => setCart([])}
            navigate={navigate}
          />
        )}

        {page === "contact" && <ContactPage />}
      </main>

      <Footer navigate={navigate} />

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-6 pt-24"
          role="dialog"
          aria-label="Search products"
        >
          <div className="w-full max-w-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#14120F]/20 pb-3">
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sweatshirts, shoes, watches..."
                className="w-full text-sm focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 max-h-64 space-y-3 overflow-y-auto">
              {searchResults.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    openProduct(p);
                    setSearchOpen(false);
                  }}
                  className="flex w-full items-center justify-between border-b border-neutral-100 pb-2 text-left hover:bg-neutral-50"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="h-12 w-10 object-cover"
                    />
                    <div>
                      <p className="text-xs font-medium">{p.name}</p>
                      <p className="text-xs text-[#6E6C66]">{p.category}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium">
                    ₹{p.price.toLocaleString("en-IN")}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
