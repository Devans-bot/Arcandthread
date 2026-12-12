import React, { useState } from "react";
import { BRAND } from "../data/inventory";

export default function Footer({ navigate }) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <footer className="border-t border-[#14120F]/15 bg-[#F7F6F3] px-6 pb-10 pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 border-b border-[#14120F]/10 pb-12 md:grid-cols-12">
          {/* Newsletter */}
          <div className="md:col-span-5">
            <p className="text-xs font-bold tracking-[0.2em] text-[#14120F] uppercase">
              {BRAND.name}
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#6E6C66]">
              Subscribe for new archive drops and private studio releases.
            </p>
            {joined ? (
              <p className="mt-4 text-xs font-medium text-[#14120F]">
                Subscribed.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setJoined(true);
                }}
                className="mt-4 flex max-w-sm border border-[#14120F]/25 bg-white"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Newsletter email"
                  className="flex-1 bg-transparent px-3.5 py-2.5 text-xs text-[#14120F] focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#14120F] px-5 py-2.5 text-[11px] font-medium uppercase tracking-widest text-[#F7F6F3] hover:bg-neutral-800"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#14120F]">
              Explore
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs text-[#6E6C66]">
              {[
                ["home", "Home"],
                ["Sweatshirts", "Sweatshirts"],
                ["Shoes", "Shoes"],
                ["Watches", "Watches"],
                ["Sale", "Sale"],
                ["contact", "Contact"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => navigate(key)}
                  className="text-left hover:text-[#14120F]"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#14120F]">
              Contact &amp; Social
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#6E6C66]">
              studio@archandthread.com
              <br />
              Gorakhpur-Basharatpur Arc &amp; Thread
            </p>
            <div className="mt-4 flex gap-4 text-[11px] font-medium uppercase tracking-wider text-[#14120F]">
              <a href="#email" onClick={(e) => e.preventDefault()}>
                EMAIL
              </a>
              <a href="#instagram" onClick={(e) => e.preventDefault()}>
                INSTAGRAM
              </a>
              <a href="#twitter" onClick={(e) => e.preventDefault()}>
                TWITTER
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-[11px] text-[#76746E] sm:flex-row">
          <span>© All rights reserved. 2026</span>
          <span>{BRAND.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
