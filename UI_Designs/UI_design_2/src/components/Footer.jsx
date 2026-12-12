import React, { useState } from "react";
import LogoMark from "./LogoMark";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <footer
      id="footer"
      className="bg-[#14120F] px-6 pb-14 pt-20 text-[#F5F0E6]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F5F0E6]/15 pb-14 md:grid-cols-12">
          {/* Newsletter + Gold Wordmark */}
          <div className="md:col-span-5">
            <LogoMark darkBg />
            <p className="mt-6 max-w-sm text-sm font-light text-[#F5F0E6]/75">
              New drops and private notes.
            </p>
            {joined ? (
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#F5F0E6]">
                Subscribed.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setJoined(true);
                }}
                className="mt-5 flex max-w-md border border-[#F5F0E6]/35"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Newsletter email address"
                  className="flex-1 bg-transparent px-4 py-3 text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="at2-btn-fill-light border-l border-[#F5F0E6]/35 px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[#F5F0E6]"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          {/* Store Address */}
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#F5F0E6]/60">
              Flagship Store
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed text-[#F5F0E6]/85">
              Gorakhpur-Basharatpur Arc &amp; Thread
              <br />
              Tue – Sun · 11:00 – 20:00
            </p>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#F5F0E6]/60">
              Social
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-[#F5F0E6]/80">
              <li>
                <a
                  href="#instagram"
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-[#F5F0E6]"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#pinterest"
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-[#F5F0E6]"
                >
                  Pinterest
                </a>
              </li>
              <li>
                <a
                  href="#youtube"
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-[#F5F0E6]"
                >
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Small-print links */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-[#F5F0E6]/55 sm:flex-row">
          <span>© 2026 ARCH &amp; THREAD</span>
          <div className="flex flex-wrap gap-6">
            {["Shipping", "Returns", "Privacy", "Terms"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(e) => e.preventDefault()}
                className="transition hover:text-[#F5F0E6]"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
