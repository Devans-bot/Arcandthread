import React from "react";
import { X, Plus, Minus } from "lucide-react";

export default function BagDrawer({ open, onClose, cart, onUpdateQty }) {
  if (!open) return null;

  const total = cart.reduce((s, i) => s + i.discounted_price * i.qty, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#14120F]/50"
      role="dialog"
      aria-label="Shopping Bag"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#14120F]/20 bg-[#F5F0E6] p-6 text-[#14120F]">
        <div className="flex items-center justify-between border-b border-[#14120F]/20 pb-4">
          <h2 className="at2-serif text-2xl font-light">Shopping Bag</h2>
          <button
            onClick={onClose}
            aria-label="Close bag"
            className="p-1 text-[#14120F]/75 hover:text-[#14120F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto py-6">
          {cart.length === 0 ? (
            <p className="text-sm font-light text-[#14120F]/65">
              Your bag is empty.
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.id}-${item.size || "default"}`}
                className="flex gap-4 border-b border-[#14120F]/15 pb-4"
              >
                <img
                  src={item.image_url}
                  alt={item.product_name}
                  className="h-20 w-16 rounded-[10px] object-cover"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <p className="at2-serif text-lg">{item.product_name}</p>
                    <p className="text-xs text-[#14120F]/75">
                      ₹{item.discounted_price.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onUpdateQty(item.id, -1)}
                      aria-label="Decrease quantity"
                      className="rounded border border-[#14120F]/30 p-1"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-xs">{item.qty}</span>
                    <button
                      onClick={() => onUpdateQty(item.id, 1)}
                      aria-label="Increase quantity"
                      className="rounded border border-[#14120F]/30 p-1"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#14120F]/20 pt-4">
            <div className="flex justify-between text-base">
              <span>Subtotal</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>
            <button className="at2-btn-fill mt-5 w-full rounded-[14px] border border-[#14120F] py-3.5 text-[11px] uppercase tracking-[0.24em] text-[#14120F]">
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
