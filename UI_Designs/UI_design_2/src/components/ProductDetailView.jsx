import React, { useState } from "react";
import { ArrowLeft, Plus, Minus, Check } from "lucide-react";

const SIZES_BY_CAT = {
  Shoes: ["UK 7", "UK 8", "UK 9", "UK 10"],
  Sweatshirt: ["S", "M", "L", "XL"],
  Watch: ["38mm", "40mm"],
};

export default function ProductDetailView({
  product,
  onBack,
  onAddToBag,
  onOpenCart,
}) {
  const sizes = SIZES_BY_CAT[product.category] || ["One Size"];
  const [size, setSize] = useState(sizes[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const isSoldOut = product.stock === 0;
  const isLow = product.stock > 0 && product.stock < 5;

  const handleAdd = () => {
    if (isSoldOut) return;
    onAddToBag(product, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#14120F]/75 hover:text-[#14120F]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Store
      </button>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="aspect-[4/5] overflow-hidden rounded-[24px] border border-[#14120F]/15 bg-[#EDE6D8]">
            <img
              src={product.image_url}
              alt={product.product_name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6 lg:pl-6">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#A67C3D]">
            {product.category} · {product.id}
          </p>
          <h1 className="at2-serif mt-2 text-4xl font-light text-[#14120F] sm:text-5xl">
            {product.product_name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-medium text-[#14120F]">
              ₹{product.discounted_price.toLocaleString("en-IN")}
            </span>
            <span className="text-sm text-[#14120F]/45 line-through">
              ₹{product.original_price.toLocaleString("en-IN")}
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-[#A67C3D]">
              Save {product.discount_percent}
            </span>
          </div>

          <div className="mt-3">
            {isSoldOut ? (
              <span className="inline-block border border-[#14120F]/25 px-3 py-1 text-[11px] uppercase tracking-widest text-[#14120F]/60">
                Sold out
              </span>
            ) : isLow ? (
              <span className="inline-block border border-[#14120F] px-3 py-1 text-[11px] uppercase tracking-widest text-[#14120F]">
                Only a few left ({product.stock} remaining)
              </span>
            ) : (
              <span className="text-xs text-[#14120F]/65">
                In stock · Ready to ship
              </span>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#14120F]/80">
            Crafted in small batches by Arch &amp; Thread. Includes ₹2,000
            seasonal archive markdown.
          </p>

          {/* Size selector */}
          <div className="mt-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#14120F]">
              Select Size
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {sizes.map((s) => (
                <button
                  key={s}
                  disabled={isSoldOut}
                  onClick={() => setSize(s)}
                  className={`rounded-[12px] border px-4 py-2 text-xs uppercase transition ${
                    size === s
                      ? "border-[#14120F] bg-[#14120F] text-[#F5F0E6]"
                      : "border-[#14120F]/25 text-[#14120F]"
                  } ${isSoldOut ? "cursor-not-allowed opacity-40" : ""}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-[12px] border border-[#14120F]/30">
              <button
                disabled={isSoldOut}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center text-xs font-medium">{qty}</span>
              <button
                disabled={isSoldOut}
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="p-3"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              disabled={isSoldOut}
              onClick={handleAdd}
              className={`at2-btn-fill flex-1 rounded-[14px] border border-[#14120F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#14120F] ${
                isSoldOut ? "cursor-not-allowed opacity-40" : ""
              }`}
            >
              {isSoldOut ? (
                "Sold out"
              ) : added ? (
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4" /> Added to Bag
                </span>
              ) : (
                "Add to Bag"
              )}
            </button>
          </div>

          <button
            onClick={onOpenCart}
            className="mt-5 self-start text-xs font-medium uppercase tracking-[0.2em] text-[#14120F] underline underline-offset-8"
          >
            Go to Cart Page →
          </button>
        </div>
      </div>
    </section>
  );
}
