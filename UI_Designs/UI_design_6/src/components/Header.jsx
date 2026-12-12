import React, { useState } from "react";
import { Search, User, ShoppingBag, Grip, X } from "lucide-react";
import { BRAND } from "../data/inventory";
import BrandLogo from "../../../../logo/BrandLogo.jsx";

const NAV_LINKS = [
  { key: "Sweatshirts", label: "Sweatshirts" },
  { key: "Shoes", label: "Shoes" },
  { key: "Watches", label: "Watches" },
  { key: "Sale", label: "Sale" },
];

export default function Header({
  currentPage,
  navigate,
  cartCount,
  onOpenSearch,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNav = (key) => {
    setDrawerOpen(false);
    navigate(key);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#14120F]/10 bg-[#F7F6F3]/95 backdrop-blur-md">
        <div className="flex w-full items-center justify-between px-3 py-2.5 sm:px-6">
          {/* Left: Drawer Icon (-5px) + Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open categories drawer"
              className="-ml-[5px] p-1.5 text-[#14120F] transition hover:opacity-65"
            >
              <Grip className="h-5 w-5" />
            </button>

            <button
              onClick={() => handleNav("home")}
              className="flex shrink-0 items-center text-left"
              aria-label={BRAND.name}
            >
              <BrandLogo
                iconColor="#A67C3D"
                textColor="#14120F"
                taglineColor="#A67C3D"
                fontFamily="'Cormorant Garamond', Georgia, serif"
                size="lg"
              />
            </button>
          </div>

          {/* Center: Main Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.key}
                onClick={() => handleNav(link.key)}
                className={`text-xs font-medium uppercase tracking-[0.18em] transition ${
                  currentPage === link.key
                    ? "text-[#14120F] underline underline-offset-8"
                    : "text-[#6E6C66] hover:text-[#14120F]"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right: Search, Account, Cart */}
          <div className="flex items-center gap-2.5 text-[#14120F] sm:gap-5">
            <button
              onClick={onOpenSearch}
              aria-label="Search products"
              className="p-1 opacity-75 transition hover:opacity-100"
            >
              <Search className="h-4 w-4 stroke-[1.75]" />
            </button>
            <button
              onClick={() => handleNav("contact")}
              aria-label="Account and Contact"
              className="p-1 opacity-75 transition hover:opacity-100"
            >
              <User className="h-4 w-4 stroke-[1.75]" />
            </button>
            <button
              onClick={() => handleNav("cart")}
              aria-label={`Cart with ${cartCount} items`}
              className="flex items-center gap-1.5 p-1 font-medium transition hover:opacity-75"
            >
              <ShoppingBag className="h-4 w-4 stroke-[1.75]" />
              <span className="text-xs">({cartCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Category Drawer — outside header, highest z-index, smooth left-to-right slide */}
      <div
        className={`fixed inset-0 z-[9999] flex transition-opacity duration-500 ${
          drawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-black/40"
        />
        <div
          className={`relative z-10 flex h-full w-72 flex-col bg-[#F7F6F3] p-6 shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#14120F]/15 pb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em]">
              Categories
            </span>
            <button onClick={() => setDrawerOpen(false)} aria-label="Close drawer">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-6 flex flex-col gap-4">
            {[
              { key: "Sweatshirts", label: "Sweatshirts" },
              { key: "Shoes", label: "Shoes" },
              { key: "Watches", label: "Watches" },
              { key: "Sale", label: "Sale" },
              { key: "Sweatshirts", label: "Shop All" },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.key)}
                className="text-left text-sm font-medium uppercase tracking-widest text-[#14120F] hover:opacity-65"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
