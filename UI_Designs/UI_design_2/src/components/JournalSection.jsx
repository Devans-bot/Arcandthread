import React from "react";
import { JOURNAL_ARTICLES } from "../data/inventory";

export default function JournalSection() {
  return (
    <section
      id="journal-section"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="mb-12 flex items-baseline justify-between border-b border-[#14120F]/15 pb-5">
        <h2 className="at2-serif text-4xl font-light text-[#14120F] sm:text-5xl">
          Journal
        </h2>
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#14120F]/60">
          Three Stories
        </span>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {JOURNAL_ARTICLES.map((article) => (
          <article key={article.id} className="group flex flex-col">
            <div className="aspect-[4/3] overflow-hidden rounded-[20px] border border-[#14120F]/15 bg-[#EDE6D8]">
              <img
                src={article.image}
                alt={article.title}
                className="at2-img-fade h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-[#14120F]/60">
              {article.date}
            </p>
            <h3 className="at2-serif mt-1.5 text-2xl font-light text-[#14120F]">
              {article.title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
