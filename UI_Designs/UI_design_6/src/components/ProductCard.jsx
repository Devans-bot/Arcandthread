import React from "react";

export default function ProductCard({
  product,
  onOpenProduct,
  onQuickAdd,
  tiltDeg = 0,
}) {
  const isSoldOut = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock < 5;

  const badgeText = isSoldOut
    ? "Sold out"
    : isLowStock
    ? "Only a few left"
    : product.tags.includes("New")
    ? "New"
    : product.tags.includes("Sale")
    ? "Sale"
    : null;

  return (
    <article
      style={tiltDeg ? { transform: `rotate(${tiltDeg}deg)` } : undefined}
      className="group flex w-[250px] flex-shrink-0 flex-col sm:w-[275px]"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#ECEAE4]">
        <button
          onClick={() => onOpenProduct(product)}
          className="block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14120F]"
          aria-label={`View ${product.name}`}
        >
          {/* Primary Image */}
          <img
            src={product.images[0]}
            alt={`${product.name} — ${product.category}`}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </button>

        {badgeText && (
          <span
            className={`pointer-events-none absolute left-3 top-3 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider ${
              isSoldOut
                ? "bg-neutral-300 text-neutral-700"
                : "bg-[#14120F] text-[#F7F6F3]"
            }`}
          >
            {badgeText}
          </span>
        )}

        {/* Quick Add to Cart on hover */}
        <button
          disabled={isSoldOut}
          onClick={(e) => {
            e.stopPropagation();
            onQuickAdd(product);
          }}
          className={`absolute inset-x-3 bottom-3 translate-y-3 bg-[#14120F] py-2.5 text-[11px] font-medium uppercase tracking-widest text-[#F7F6F3] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 ${
            isSoldOut ? "cursor-not-allowed opacity-50" : "hover:bg-neutral-800"
          }`}
        >
          {isSoldOut ? "Sold out" : "Add to Cart"}
        </button>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <button
          onClick={() => onOpenProduct(product)}
          className="text-left text-sm font-medium text-[#14120F] hover:underline"
        >
          {product.name}
        </button>
        <div className="shrink-0 text-sm">
          <span className="font-medium text-[#14120F]">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.compareAtPrice > product.price && (
            <span className="ml-2 text-xs text-[#76746E] line-through">
              ₹{product.compareAtPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
