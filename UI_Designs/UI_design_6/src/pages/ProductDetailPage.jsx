import React, { useEffect, useState } from "react";
import { ArrowLeft, Plus, Minus, Check } from "lucide-react";
import { PRODUCTS } from "../data/inventory";
import ScrollRow from "../components/ScrollRow";
import ProductCard from "../components/ProductCard";

export default function ProductDetailPage({
  product,
  navigate,
  openProduct,
  addToCart,
  reducedMotion,
}) {
  const [selectedImg, setSelectedImg] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "One Size");
  const [selectedColour, setSelectedColour] = useState(product.colours[0] || "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setSelectedImg(product.images[0]);
    setSelectedSize(product.sizes[0] || "One Size");
    setSelectedColour(product.colours[0] || "");
    setQty(1);
    setAdded(false);
  }, [product]);

  const isSoldOut = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock < 5;

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 5);

  const handleAdd = () => {
    if (isSoldOut) return;
    addToCart(product, selectedSize, selectedColour, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <button
          onClick={() => navigate(product.category)}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#6E6C66] hover:text-[#14120F]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to {product.category}
        </button>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Image Gallery with Thumbnails */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/5] overflow-hidden bg-[#ECEAE4]">
              <img
                src={selectedImg}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(img)}
                    className={`border p-0.5 transition ${
                      selectedImg === img
                        ? "border-[#14120F]"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      className="h-20 w-16 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#76746E]">
              {product.category} · {product.id}
            </p>
            <h1 className="mt-2 text-3xl font-light text-[#14120F] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-xl font-medium text-[#14120F]">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.compareAtPrice > product.price && (
                <span className="text-sm text-[#76746E] line-through">
                  ₹{product.compareAtPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {/* Stock state */}
            <div className="mt-3">
              {isSoldOut ? (
                <span className="inline-block bg-neutral-200 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-neutral-700">
                  Sold out
                </span>
              ) : isLowStock ? (
                <span className="inline-block bg-[#14120F] px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#F7F6F3]">
                  Only a few left ({product.stock} left)
                </span>
              ) : (
                <span className="text-xs text-[#6E6C66]">In stock</span>
              )}
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#4A4843]">
              {product.description}
            </p>

            {/* Colour Options */}
            {product.colours.length > 0 && (
              <div className="mt-6">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#14120F]">
                  Colour: {selectedColour}
                </p>
                <div className="mt-2 flex gap-2">
                  {product.colours.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColour(c)}
                      className={`border px-3.5 py-1.5 text-xs transition ${
                        selectedColour === c
                          ? "border-[#14120F] bg-[#14120F] text-[#F7F6F3]"
                          : "border-[#14120F]/25 bg-white text-[#14120F]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector (for sweatshirts and shoes) */}
            {product.sizes.length > 0 && (
              <div className="mt-6">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#14120F]">
                  Size
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      disabled={isSoldOut}
                      onClick={() => setSelectedSize(s)}
                      className={`border px-4 py-2 text-xs transition ${
                        selectedSize === s
                          ? "border-[#14120F] bg-[#14120F] text-[#F7F6F3]"
                          : "border-[#14120F]/25 bg-white text-[#14120F]"
                      } ${isSoldOut ? "cursor-not-allowed opacity-40" : ""}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center border border-[#14120F]/25 bg-white">
                <button
                  disabled={isSoldOut}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3 text-[#14120F]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-medium">
                  {qty}
                </span>
                <button
                  disabled={isSoldOut}
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-3 text-[#14120F]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                disabled={isSoldOut}
                onClick={handleAdd}
                className={`flex-1 bg-[#14120F] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F6F3] transition ${
                  isSoldOut
                    ? "cursor-not-allowed opacity-40"
                    : "hover:bg-neutral-800"
                }`}
              >
                {isSoldOut ? (
                  "Sold out"
                ) : added ? (
                  <span className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4" /> Added to Cart
                  </span>
                ) : (
                  "Add to Cart"
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* "You may also like" Row — opposing-direction scroll effect */}
      <section className="border-t border-[#14120F]/10 py-16">
        <div className="mx-auto max-w-7xl px-6 pb-8">
          <h2 className="text-2xl font-light text-[#14120F]">
            You may also like
          </h2>
        </div>

        <ScrollRow direction={1} reducedMotion={reducedMotion}>
          {related.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onOpenProduct={openProduct}
              onQuickAdd={(p) =>
                addToCart(p, p.sizes[0] || "One Size", p.colours[0] || "", 1)
              }
            />
          ))}
        </ScrollRow>
      </section>
    </div>
  );
}
