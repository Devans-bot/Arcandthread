import React from "react";

export default function Filters({
  priceRange,
  setPriceRange,
  colour,
  setColour,
  size,
  setSize,
  sortBy,
  setSortBy,
  availableColours,
  availableSizes,
  resultCount,
}) {
  return (
    <div className="flex flex-col justify-between gap-4 border-y border-[#14120F]/15 py-5 lg:flex-row lg:items-center">
      <div className="flex flex-wrap items-center gap-3">
        {/* Price Range */}
        <select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          aria-label="Filter by price range"
          className="border border-[#14120F]/25 bg-white px-3 py-2 text-xs text-[#14120F] focus:border-[#14120F] focus:outline-none"
        >
          <option value="all">All Prices</option>
          <option value="under1500">Under ₹1,500</option>
          <option value="1500to3000">₹1,500 – ₹3,000</option>
          <option value="above3000">Above ₹3,000</option>
        </select>

        {/* Colour */}
        <select
          value={colour}
          onChange={(e) => setColour(e.target.value)}
          aria-label="Filter by colour"
          className="border border-[#14120F]/25 bg-white px-3 py-2 text-xs text-[#14120F] focus:border-[#14120F] focus:outline-none"
        >
          <option value="all">All Colours</option>
          {availableColours.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Size (where it applies) */}
        {availableSizes.length > 0 && (
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            aria-label="Filter by size"
            className="border border-[#14120F]/25 bg-white px-3 py-2 text-xs text-[#14120F] focus:border-[#14120F] focus:outline-none"
          >
            <option value="all">All Sizes</option>
            {availableSizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="flex items-center justify-between gap-6">
        <span className="text-xs text-[#6E6C66]">
          {resultCount} {resultCount === 1 ? "result" : "results"}
        </span>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort products"
          className="border border-[#14120F]/25 bg-white px-3 py-2 text-xs text-[#14120F] focus:border-[#14120F] focus:outline-none"
        >
          <option value="newest">Sort: Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}
