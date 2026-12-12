import React, { useMemo, useState } from "react";
import { PRODUCTS } from "../data/inventory";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";

export default function CategoryPage({
  categoryKey,
  openProduct,
  quickAdd,
}) {
  const [priceRange, setPriceRange] = useState("all");
  const [colour, setColour] = useState("all");
  const [size, setSize] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const baseProducts = useMemo(() => {
    if (categoryKey === "Sale") {
      return PRODUCTS.filter((p) => p.compareAtPrice > p.price);
    }
    return PRODUCTS.filter((p) => p.category === categoryKey);
  }, [categoryKey]);

  const availableColours = useMemo(() => {
    const set = new Set();
    baseProducts.forEach((p) => p.colours.forEach((c) => set.add(c)));
    return Array.from(set);
  }, [baseProducts]);

  const availableSizes = useMemo(() => {
    const set = new Set();
    baseProducts.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [baseProducts]);

  const filtered = useMemo(() => {
    let list = baseProducts.filter((p) => {
      if (priceRange === "under1500" && p.price >= 1500) return false;
      if (priceRange === "1500to3000" && (p.price < 1500 || p.price > 3000))
        return false;
      if (priceRange === "above3000" && p.price <= 3000) return false;
      if (colour !== "all" && !p.colours.includes(colour)) return false;
      if (size !== "all" && !p.sizes.includes(size)) return false;
      return true;
    });

    if (sortBy === "newest") {
      list = [...list].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      );
    } else if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [baseProducts, priceRange, colour, size, sortBy]);

  return (
    <section className="mx-auto max-w-7xl px-6 py-14">
      <div className="pb-6">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#76746E]">
          Arch &amp; Thread / {categoryKey}
        </p>
        <h1 className="mt-2 text-4xl font-light text-[#14120F]">
          {categoryKey}
        </h1>
      </div>

      <Filters
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        colour={colour}
        setColour={setColour}
        size={size}
        setSize={setSize}
        sortBy={sortBy}
        setSortBy={setSortBy}
        availableColours={availableColours}
        availableSizes={availableSizes}
        resultCount={filtered.length}
      />

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-[#6E6C66]">
          No products match these filters.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenProduct={openProduct}
              onQuickAdd={quickAdd}
            />
          ))}
        </div>
      )}
    </section>
  );
}
