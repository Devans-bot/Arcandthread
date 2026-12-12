import React, { useState } from "react";
import { Search, User, ShoppingBag, PanelLeft, X } from "lucide-react";
import LogoMark from "./LogoMark";

const CENTER_LINKS = [
  { label: "Shop All", type: "tab", target: "Shop" },
  { label: "Bestsellers", type: "tab", target: "Bestsellers" },
  { label: "Sale", type: "tab", target: "Discounted" },
  { label: "New Arrivals", type: "tab", target: "New In" },
  { label: "Bespoke", type: "section", target: "bespoke-section" },
  { label: "Journal", type: "section", target: "journal-section" },
];

export default function Header({
  onSelectTab,
  cartCount,
  onOpenBag,
  onOpenSearch,
  inVideoHero = true,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLinkClick = (item) => {
    setDrawerOpen(false);
    if (item.type === "tab") {
      onSelectTab(item.target);
      document
        .getElementById("catalog-tabs")
        ?.scrollIntoView({ behavior: "smooth" });
    } else {
      document
        .getElementById(item.target)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-out ${
          inVideoHero
            ? "bg-gradient-to-b from-[#14120F]/90 via-[#14120F]/45 to-transparent text-[#F5F0E6]"
            : "border-b border-[#14120F] bg-[#F5F0E6] text-[#14120F]"
        }`}
      >
        <div className="flex w-full items-center justify-between px-4 py-2 sm:px-6">
          <div className="flex items-center gap-3">
            {/* Drawer Icon at leftmost (-5px) */}
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open categories drawer"
              className="-ml-[5px] p-1 opacity-85 transition hover:opacity-100"
            >
              <PanelLeft className="h-5 w-5 stroke-[1.75]" />
            </button>

            <a href="#top" aria-label="Arch & Thread Home">
              <LogoMark darkBg={inVideoHero} />
            </a>
          </div>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {CENTER_LINKS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleLinkClick(item)}
                className={`text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-500 sm:text-sm ${
                  inVideoHero
                    ? "text-[#F5F0E6]/90 hover:text-white"
                    : "text-[#14120F]/85 hover:text-[#14120F]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div
            className={`flex items-center gap-3 sm:gap-5 ${
              inVideoHero ? "text-[#F5F0E6]" : "text-[#14120F]"
            }`}
          >
            <button
              onClick={onOpenSearch}
              aria-label="Search inventory"
              className="opacity-85 transition hover:opacity-100"
            >
              <Search className="h-5 w-5 stroke-[1.75]" />
            </button>
            <a
              href="#footer"
              aria-label="Account"
              className="opacity-85 transition hover:opacity-100"
            >
              <User className="h-5 w-5 stroke-[1.75]" />
            </a>
            <button
              onClick={onOpenBag}
              aria-label={`Shopping bag with ${cartCount} items`}
              className="flex items-center gap-1.5 opacity-90 transition hover:opacity-100"
            >
              <ShoppingBag className="h-5 w-5 stroke-[1.75]" />
              <span className="text-xs font-semibold tracking-widest">
                ({cartCount})
              </span>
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
          className="absolute inset-0 bg-[#14120F]/55"
        />
        <div
          className={`relative z-10 flex h-full w-80 flex-col border-r border-[#14120F]/20 bg-[#F5F0E6] p-7 text-[#14120F] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#14120F]/20 pb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.24em]">
              Categories
            </span>
            <button
              onClick={() => setDrawerOpen(false)}
              aria-label="Close drawer"
              className="p-1"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-6 flex flex-col gap-4">
            {["Shoes", "Sweatshirt", "Watch"].map((cat) => (
              <button
                key={cat}
                onClick={() =>
                  handleLinkClick({ type: "tab", target: "Shop" })
                }
                className="at2-serif text-left text-3xl font-light text-[#14120F] hover:opacity-65"
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 border-t border-[#14120F]/15 pt-6">
            {CENTER_LINKS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleLinkClick(item)}
                className="text-left text-xs font-semibold uppercase tracking-[0.2em] text-[#14120F]/80 hover:text-[#14120F]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
