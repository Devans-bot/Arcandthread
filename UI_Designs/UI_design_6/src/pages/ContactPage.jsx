import React, { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-light text-[#14120F]">Contact</h1>
      <p className="mt-3 text-sm text-[#6E6C66]">
        studio@archandthread.com · Gorakhpur-Basharatpur Arc &amp; Thread
      </p>

      {sent ? (
        <p className="mt-8 border border-[#14120F]/20 bg-white p-6 text-sm text-[#14120F]">
          Message received. We will reply shortly.
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-8 space-y-4 border border-[#14120F]/15 bg-white p-8"
        >
          <input
            type="text"
            required
            placeholder="Name"
            className="w-full border border-[#14120F]/25 px-4 py-3 text-sm focus:border-[#14120F] focus:outline-none"
          />
          <input
            type="email"
            required
            placeholder="Email"
            className="w-full border border-[#14120F]/25 px-4 py-3 text-sm focus:border-[#14120F] focus:outline-none"
          />
          <textarea
            rows={4}
            required
            placeholder="Message"
            className="w-full border border-[#14120F]/25 px-4 py-3 text-sm focus:border-[#14120F] focus:outline-none"
          />
          <button
            type="submit"
            className="bg-[#14120F] px-8 py-3 text-xs font-medium uppercase tracking-widest text-[#F7F6F3] hover:bg-neutral-800"
          >
            Send
          </button>
        </form>
      )}
    </section>
  );
}
