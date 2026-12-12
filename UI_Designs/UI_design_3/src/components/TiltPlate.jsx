import React, { useRef, useState } from "react";
import { Heart, Plus } from "lucide-react";

export default function TiltPlate({
  product,
  isWished,
  onToggleWish,
  onAdd,
  reducedMotion,
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hover: false });

  const handleMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 10,
      ry: nx * 12,
      hover: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, hover: false });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: reducedMotion
          ? "none"
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
              tilt.hover ? 1.02 : 1
            })`,
        transformStyle: "preserve-3d",
        transition: tilt.hover
          ? "transform 0.12s ease-out"
          : "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="group bg-[#F5F1EA] p-4 shadow-[0_12px_36px_rgba(27,24,21,0.06)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#E2DBD0]">
        <img
          src={product.image_url}
          alt={product.product_name}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Floating 3D-depth metadata bar */}
      <div
        style={{
          transform:
            !reducedMotion && tilt.hover
              ? "translateZ(22px)"
              : "translateZ(0px)",
          transition: "transform 0.4s ease-out",
        }}
        className="mt-4 flex items-end justify-between gap-3"
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#8C5E3C]">
            {product.category} · -{product.discount_percent}
          </p>
          <h3 className="at3-serif mt-1 text-2xl font-normal text-[#1B1815]">
            {product.product_name}
          </h3>
          <div className="mt-1.5 flex items-baseline gap-2.5">
            <span className="text-sm font-medium text-[#1B1815]">
              ₹{product.discounted_price.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-[#1B1815]/40 line-through">
              ₹{product.original_price.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleWish(product.id)}
            aria-label="Toggle wishlist"
            className="border border-[#1B1815]/20 p-2 text-[#1B1815] transition hover:border-[#1B1815]"
          >
            <Heart
              className={`h-3.5 w-3.5 ${
                isWished ? "fill-[#8C5E3C] text-[#8C5E3C]" : ""
              }`}
            />
          </button>
          <button
            onClick={() => onAdd(product)}
            aria-label={`Add ${product.product_name} to bag`}
            className="flex items-center gap-1 bg-[#1B1815] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#EDE8DF] transition hover:bg-[#8C5E3C]"
          >
            <Plus className="h-3 w-3" /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
