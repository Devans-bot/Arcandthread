import React from "react";
import { Plus, Minus, Trash2 } from "lucide-react";

export default function CartPage({
  cart,
  updateQty,
  removeItem,
  navigate,
}) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="text-3xl font-light text-[#14120F]">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="mt-10 border border-[#14120F]/15 bg-white p-12 text-center">
          <p className="text-sm text-[#6E6C66]">Your cart is empty.</p>
          <button
            onClick={() => navigate("Sweatshirts")}
            className="mt-6 bg-[#14120F] px-7 py-3 text-xs font-medium uppercase tracking-widest text-[#F7F6F3]"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          <div className="divide-y divide-[#14120F]/15 border-y border-[#14120F]/15 bg-white">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.size}-${item.colour}`}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
              >
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="h-24 w-20 object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#14120F]">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs text-[#6E6C66]">
                    {item.colour} · {item.size}
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      updateQty(item.id, item.size, item.colour, -1)
                    }
                    aria-label="Decrease quantity"
                    className="border border-[#14120F]/25 p-1.5"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center text-xs">{item.qty}</span>
                  <button
                    onClick={() =>
                      updateQty(item.id, item.size, item.colour, 1)
                    }
                    aria-label="Increase quantity"
                    className="border border-[#14120F]/25 p-1.5"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() =>
                      removeItem(item.id, item.size, item.colour)
                    }
                    aria-label="Remove item"
                    className="ml-3 p-1.5 text-[#6E6C66] hover:text-[#14120F]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-end justify-between gap-4 sm:flex-row sm:items-center">
            <button
              onClick={() => navigate("home")}
              className="text-xs uppercase tracking-widest text-[#6E6C66] underline underline-offset-4 hover:text-[#14120F]"
            >
              Continue Shopping
            </button>

            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-xs text-[#6E6C66]">Subtotal</p>
                <p className="text-xl font-medium">
                  ₹{subtotal.toLocaleString("en-IN")}
                </p>
              </div>
              <button
                onClick={() => navigate("checkout")}
                className="bg-[#14120F] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F6F3] hover:bg-neutral-800"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
