"use client";

import { useState } from "react";
import { decisions } from "@/lib/profile";

const DecisionNotes = () => {
  const [open, setOpen] = useState(decisions[0].id);
  const active = decisions.find((item) => item.id === open) ?? decisions[0];

  return (
    <section className="mt-16 border-t border-ink/15 pt-10" aria-labelledby="think-heading">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
        How I think
      </p>
      <h2
        id="think-heading"
        className="mt-3 max-w-2xl font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl"
      >
        Four decisions, and the reason beside each one.
      </h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <ol className="min-w-0">
          {decisions.map((item, index) => {
            const selected = item.id === open;
            return (
              <li key={item.id} className="border-t border-ink/15">
                <button
                  type="button"
                  aria-expanded={selected}
                  onMouseEnter={() => setOpen(item.id)}
                  onFocus={() => setOpen(item.id)}
                  onClick={() => setOpen(item.id)}
                  className="flex w-full min-w-0 items-start gap-4 py-4 text-left"
                >
                  <span className="mt-1 font-mono text-xs text-accent">
                    0{index + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
                      {item.kicker}
                    </span>
                    <span
                      className={`mt-1 block font-serif text-xl leading-snug ${
                        selected ? "text-ink" : "text-mist"
                      }`}
                    >
                      {item.question}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div
          className="min-w-0 border-t border-ink/15 pt-4 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0"
          aria-live="polite"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            {active.kicker}
          </p>
          <p className="mt-3 font-serif text-2xl leading-snug text-ink">
            {active.question}
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink">{active.why}</p>
        </div>
      </div>
    </section>
  );
};

export default DecisionNotes;
