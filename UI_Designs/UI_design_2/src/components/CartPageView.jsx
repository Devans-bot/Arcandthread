import React, { useState } from "react";
import { ArrowLeft, Plus, Minus, Trash2 } from "lucide-react";

export default function CartPageView({
  cart,
  onUpdateQty,
  onRemove,
  onClear,
  onBack,
}) {
  const [ordered, setOrdered] = useState(false);
  const subtotal = cart.reduce((s, i) => s + i.discounted_price * i.qty, 0);
  const savings = cart.reduce(
    (s, i) => s + (i.original_price - i.discounted_price) * i.qty,
    0
  );

  if (ordered) {
    return (
      <section className="mx-auto max-w-3xl px-4 pb-24 pt-28 text-center sm:px-6">
        <p className="text-xs uppercase tracking-[0.26em] text-[#A67C3D]">
          Order Confirmed
        </p>
        <h1 className="at2-serif mt-3 text-4xl font-light text-[#14120F] sm:text-5xl">
          Thank you for your order.
        </h1>
        <button
          onClick={onBack}
          className="at2-btn-fill mt-8 rounded-[14px] border border-[#14120F] px-8 py-3.5 text-xs uppercase tracking-[0.22em]"
        >
          Return to Store
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 pt-24 sm:px-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#14120F]/75 hover:text-[#14120F]"
      >
        <ArrowLeft className="h-4 w-4" /> Continue Shopping
      </button>

      <h1 className="at2-serif mt-4 text-4xl font-light text-[#14120F] sm:text-5xl">
        Shopping Bag
      </h1>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-[20px] border border-[#14120F]/15 bg-[#EDE6D8]/40 p-12 text-center">
          <p className="text-sm text-[#14120F]/70">Your bag is empty.</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="divide-y divide-[#14120F]/15 border-y border-[#14120F]/15 lg:col-span-7">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.size || "std"}`}
                className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center"
              >
                <img
                  src={item.image_url}
                  alt={item.product_name}
                  className="h-28 w-24 rounded-[12px] object-cover"
                />
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#A67C3D]">
                    {item.category} · Size {item.size || "Std"}
                  </p>
                  <h2 className="at2-serif mt-1 text-2xl text-[#14120F]">
                    {item.product_name}
                  </h2>
                  <p className="mt-1 text-sm font-medium">
                    ₹{item.discounted_price.toLocaleString("en-IN")}{" "}
                    <span className="ml-2 text-xs text-[#14120F]/45 line-through">
                      ₹{item.original_price.toLocaleString("en-IN")}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onUpdateQty(item.id, item.size, -1)}
                    className="rounded border border-[#14120F]/30 p-1.5"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center text-xs font-medium">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => onUpdateQty(item.id, item.size, 1)}
                    className="rounded border border-[#14120F]/30 p-1.5"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => onRemove(item.id, item.size)}
                    className="ml-2 p-1.5 text-[#14120F]/55 hover:text-[#14120F]"
                    aria-label="Remove item"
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
              setOrdered(true);
              onClear();
            }}
            className="h-fit space-y-4 rounded-[22px] border border-[#14120F]/20 bg-[#EDE6D8]/50 p-6 sm:p-8 lg:col-span-5"
          >
            <h2 className="at2-serif text-2xl text-[#14120F]">Order Summary</h2>
            <input
              type="text"
              required
              placeholder="Full Name"
              className="w-full rounded-[12px] border border-[#14120F]/25 bg-[#F5F0E6] px-4 py-3 text-sm focus:border-[#14120F] focus:outline-none"
            />
            <input
              type="text"
              required
              placeholder="Delivery Address"
              className="w-full rounded-[12px] border border-[#14120F]/25 bg-[#F5F0E6] px-4 py-3 text-sm focus:border-[#14120F] focus:outline-none"
            />
            <div className="space-y-2 border-t border-[#14120F]/15 pt-4 text-xs">
              <div className="flex justify-between text-[#A67C3D]">
                <span>Total Savings</span>
                <span>-₹{savings.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-base font-medium">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
            </div>
            <button
              type="submit"
              className="at2-btn-fill w-full rounded-[14px] border border-[#14120F] py-3.5 text-xs font-semibold uppercase tracking-[0.22em]"
            >
              Place Order
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
