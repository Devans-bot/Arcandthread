import React, { useState } from "react";

export default function BespokeSection() {
  const [showForm, setShowForm] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <section
      id="bespoke-section"
      className="mx-auto max-w-7xl border-b border-[#14120F]/15 px-6 py-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="aspect-[4/5] overflow-hidden rounded-[24px] border border-[#14120F]/20 bg-[#EDE6D8]">
            <img
              src="/Images/Sweatshirt images /Burgundy_sweathsirt.png"
              alt="Arch & Thread Bespoke Tailoring"
              className="at2-img-fade h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-10">
          <h2 className="at2-serif text-5xl font-light text-[#14120F] sm:text-6xl">
            Bespoke
          </h2>
          <p className="mt-5 max-w-md text-base font-light leading-relaxed text-[#14120F]/80">
            Custom fits. Archival fabrics. Made for you.
          </p>

          {!showForm ? (
            <div className="mt-8">
              <button
                onClick={() => setShowForm(true)}
                className="at2-btn-fill rounded-[16px] border border-[#14120F] px-8 py-3.5 text-[11px] uppercase tracking-[0.24em] text-[#14120F]"
              >
                Enquire
              </button>
            </div>
          ) : sent ? (
            <p className="mt-8 rounded-[16px] border border-[#14120F]/25 p-5 text-sm text-[#14120F]">
              Thank you. Our atelier concierge will reply within 24 hours.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-8 max-w-md space-y-4 border-t border-[#14120F]/20 pt-6"
            >
              <input
                type="text"
                required
                placeholder="Full Name"
                className="w-full rounded-[14px] border border-[#14120F]/30 bg-transparent px-4 py-3 text-sm text-[#14120F] placeholder:text-[#14120F]/45 focus:border-[#14120F] focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                className="w-full rounded-[14px] border border-[#14120F]/30 bg-transparent px-4 py-3 text-sm text-[#14120F] placeholder:text-[#14120F]/45 focus:border-[#14120F] focus:outline-none"
              />
              <button
                type="submit"
                className="at2-btn-fill rounded-[14px] border border-[#14120F] px-7 py-3 text-[11px] uppercase tracking-[0.22em] text-[#14120F]"
              >
                Send Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
