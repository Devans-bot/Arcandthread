import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS, PRODUCTS } from "../data/inventory";

export const TAB_NAMES = [
  "Shop",
  "Bestsellers",
  "Discounted",
  "New In",
  "Collections",
];

export default function ProductTabs({
  activeTab,
  setActiveTab,
  onAddToBag,
  onOpenProduct,
}) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [underline, setUnderline] = useState({ left: 0, width: 0 });
  const tabRefs = useRef([]);

  useEffect(() => {
    const idx = TAB_NAMES.indexOf(activeTab);
    const el = tabRefs.current[idx];
    if (el) {
      setUnderline({ left: el.offsetLeft, width: el.offsetWidth });
    }
  }, [activeTab]);

  const handleKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === "ArrowRight") {
      nextIdx = (idx + 1) % TAB_NAMES.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + TAB_NAMES.length) % TAB_NAMES.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = TAB_NAMES.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(TAB_NAMES[nextIdx]);
      setSelectedCategory(null);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const displayedProducts = useMemo(() => {
    if (
      (activeTab === "Shop" || activeTab === "Collections") &&
      selectedCategory
    ) {
      return PRODUCTS.filter((p) => p.category === selectedCategory);
    }
    switch (activeTab) {
      case "Bestsellers":
        return PRODUCTS.filter((p) => p.bestseller);
      case "Discounted":
        return PRODUCTS.filter((p) => p.onSale);
      case "New In":
        return PRODUCTS.filter((p) => p.isNew);
      case "Shop":
      default:
        return PRODUCTS;
    }
  }, [activeTab, selectedCategory]);

  const getStatusLabel = (product) => {
    if (product.stock === 0) return "Sold out";
    if (product.stock > 0 && product.stock <= 3) return "Only a few left";
    if (product.onSale) return "Sale";
    return null;
  };

  return (
    <section
      id="catalog-tabs"
      className="mx-auto max-w-7xl border-b border-[#14120F]/15 px-6 py-20"
    >
      {/* Accessible Tab Bar */}
      <div className="relative border-b border-[#14120F]/20">
        <div
          role="tablist"
          aria-label="Product catalog views"
          className="relative flex flex-wrap justify-center gap-6 sm:gap-10"
        >
          {TAB_NAMES.map((tab, idx) => {
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                ref={(el) => (tabRefs.current[idx] = el)}
                role="tab"
                id={`tab-${tab.replace(/\s+/g, "-")}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.replace(/\s+/g, "-")}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => {
                  setActiveTab(tab);
                  setSelectedCategory(null);
                }}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`pb-4 text-xs uppercase tracking-[0.24em] transition-colors duration-500 focus:outline-none focus-visible:underline ${
                  isSelected
                    ? "font-semibold text-[#14120F]"
                    : "text-[#14120F]/50 hover:text-[#14120F]/85"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Sliding Black Underline */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 h-[1.5px] bg-[#14120F] transition-all duration-700 ease-out"
          style={{
            left: `${underline.left}px`,
            width: `${underline.width}px`,
          }}
        />
      </div>

      {/* Tab Panel */}
      <div
        key={`${activeTab}-${selectedCategory || "all"}`}
        role="tabpanel"
        id={`panel-${activeTab.replace(/\s+/g, "-")}`}
        aria-labelledby={`tab-${activeTab.replace(/\s+/g, "-")}`}
        className="at2-panel-enter mt-12"
      >
        {activeTab === "Shop" && !selectedCategory ? (
          /* Shop Tab: Vertical list of categories */
          <div className="mx-auto max-w-4xl divide-y divide-[#14120F]/20 border-y border-[#14120F]/20">
            {COLLECTIONS.map((col, idx) => (
              <button
                key={col.name}
                onClick={() => setSelectedCategory(col.name)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:bg-[#EDE6D8]/50 sm:px-4"
              >
                <div className="flex items-center gap-6">
                  <span className="text-xs font-medium tracking-[0.2em] text-[#14120F]/50">
                    0{idx + 1}
                  </span>
                  <div className="h-20 w-16 overflow-hidden rounded-[12px] border border-[#14120F]/15 bg-[#EDE6D8]">
                    <img
                      src={col.image}
                      alt={`${col.name} category`}
                      className="at2-img-fade h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="at2-serif text-3xl font-light text-[#14120F] sm:text-4xl">
                      {col.name}
                    </h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#14120F]/60">
                      {col.count} Pieces
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#14120F]">
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </div>
        ) : activeTab === "Collections" && !selectedCategory ? (
          /* Collections Grid */
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {COLLECTIONS.map((col) => (
              <button
                key={col.name}
                onClick={() => setSelectedCategory(col.name)}
                className="group overflow-hidden rounded-[22px] border border-[#14120F]/20 bg-[#F5F0E6] text-left transition-colors duration-700 hover:border-[#14120F]"
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#EDE6D8]">
                  <img
                    src={col.image}
                    alt={`${col.name} collection`}
                    className="at2-img-fade h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between border-t border-[#14120F]/15 p-5">
                  <h3 className="at2-serif text-3xl font-light text-[#14120F]">
                    {col.name}
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#14120F]/65">
                    {col.count} Pieces
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div>
            {(activeTab === "Shop" || activeTab === "Collections") &&
              selectedCategory && (
                <div className="mb-8 flex items-center justify-between border-b border-[#14120F]/15 pb-4">
                  <h2 className="at2-serif text-3xl font-light text-[#14120F]">
                    {selectedCategory}
                  </h2>
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="text-[11px] uppercase tracking-[0.22em] text-[#14120F]/75 underline underline-offset-4 hover:text-[#14120F]"
                  >
                    ← All Categories
                  </button>
                </div>
              )}

            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {displayedProducts.map((product) => {
                const statusLabel = getStatusLabel(product);
                const isSoldOut = product.stock === 0;
                const showDiscount =
                  activeTab === "Discounted" || product.onSale;

                return (
                  <article key={product.id} className="group flex flex-col">
                    {/* Clean image frame — click opens Product Detail page */}
                    <button
                      onClick={() => onOpenProduct?.(product)}
                      className="aspect-[4/5] w-full overflow-hidden rounded-[20px] border border-[#14120F]/15 bg-[#EDE6D8] text-left"
                    >
                      <img
                        src={product.image_url}
                        alt={`${product.product_name} — ${product.category}`}
                        className="at2-img-fade h-full w-full object-cover"
                      />
                    </button>

                    <div className="mt-4 flex items-baseline justify-between gap-2">
                      <button
                        onClick={() => onOpenProduct?.(product)}
                        className="at2-serif text-left text-xl font-light text-[#14120F] hover:underline"
                      >
                        {product.product_name}
                      </button>
                      <div className="text-right text-sm text-[#14120F]">
                        <span>
                          ₹{product.discounted_price.toLocaleString("en-IN")}
                        </span>
                        {showDiscount && (
                          <span className="ml-2 text-xs text-[#14120F]/45 line-through">
                            ₹{product.original_price.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#14120F]/65">
                        {statusLabel || product.category}
                        {activeTab === "Discounted"
                          ? ` · ${product.discount_percent} Off`
                          : ""}
                      </span>

                      <button
                        disabled={isSoldOut}
                        onClick={() => onAddToBag(product)}
                        className={`at2-btn-fill rounded-[12px] border border-[#14120F] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#14120F] ${
                          isSoldOut ? "cursor-not-allowed opacity-40" : ""
                        }`}
                      >
                        {isSoldOut ? "Sold Out" : "Add to Bag"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
