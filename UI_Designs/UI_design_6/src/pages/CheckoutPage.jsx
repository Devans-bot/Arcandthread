import React, { useState } from "react";

export default function CheckoutPage({ cart, clearCart, navigate }) {
  const [placed, setPlaced] = useState(false);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (placed) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-20 text-center">
        <h1 className="text-3xl font-light text-[#14120F]">Order Placed</h1>
        <p className="mt-3 text-sm text-[#6E6C66]">
          Thank you for shopping with Arch &amp; Thread.
        </p>
        <button
          onClick={() => navigate("home")}
          className="mt-8 bg-[#14120F] px-8 py-3 text-xs font-medium uppercase tracking-widest text-[#F7F6F3]"
        >
          Return Home
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="text-3xl font-light text-[#14120F]">Checkout</h1>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Shipping & Payment Placeholder */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPlaced(true);
            clearCart();
          }}
          className="space-y-5 border border-[#14120F]/15 bg-white p-8 lg:col-span-7"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider">
            Shipping Details
          </h2>
          <input
            type="text"
            required
            placeholder="Full Name"
            className="w-full border border-[#14120F]/25 px-4 py-3 text-sm focus:border-[#14120F] focus:outline-none"
          />
          <input
            type="email"
            required
            placeholder="Email Address"
            className="w-full border border-[#14120F]/25 px-4 py-3 text-sm focus:border-[#14120F] focus:outline-none"
          />
          <input
            type="text"
            required
            placeholder="Street Address"
            className="w-full border border-[#14120F]/25 px-4 py-3 text-sm focus:border-[#14120F] focus:outline-none"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="City"
              className="w-full border border-[#14120F]/25 px-4 py-3 text-sm focus:border-[#14120F] focus:outline-none"
            />
            <input
              type="text"
              required
              placeholder="Postal Code"
              className="w-full border border-[#14120F]/25 px-4 py-3 text-sm focus:border-[#14120F] focus:outline-none"
            />
          </div>

          <div className="border-t border-[#14120F]/10 pt-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              Payment (Placeholder)
            </h2>
            <p className="mt-2 text-xs text-[#6E6C66]">
              Demo checkout — connect Stripe or Razorpay here.
            </p>
            <input
              type="text"
              placeholder="Card Number (Demo)"
              className="mt-3 w-full border border-[#14120F]/25 px-4 py-3 text-sm focus:border-[#14120F] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={cart.length === 0}
            className="w-full bg-[#14120F] py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F6F3] hover:bg-neutral-800 disabled:opacity-40"
          >
            Place Order
          </button>
        </form>

        {/* Order Summary */}
        <div className="h-fit border border-[#14120F]/15 bg-white p-8 lg:col-span-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider">
            Order Summary
          </h2>
          <div className="mt-4 space-y-3 border-b border-[#14120F]/10 pb-4">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.size}-${item.colour}`}
                className="flex justify-between text-xs"
              >
                <span>
                  {item.name} × {item.qty}
                </span>
                <span>₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between text-base font-medium">
            <span>Total</span>
            <span>₹{subtotal.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
