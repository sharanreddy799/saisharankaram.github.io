"use client";

import { useMemo, useState } from "react";
import { systems } from "@/lib/profile";

const SystemsExplorer = () => {
  const [systemId, setSystemId] = useState(systems[0].id);
  const system = systems.find((item) => item.id === systemId) ?? systems[0];
  const [nodeId, setNodeId] = useState(system.nodes[0].id);
  const node = useMemo(
    () => system.nodes.find((item) => item.id === nodeId) ?? system.nodes[0],
    [system, nodeId]
  );

  const selectSystem = (id) => {
    const next = systems.find((item) => item.id === id) ?? systems[0];
    setSystemId(next.id);
    setNodeId(next.nodes[0].id);
  };

  return (
    <section
      id="systems"
      className="mt-16 border-t border-white/[0.08] pt-10"
      aria-labelledby="systems-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-accent">How I build</p>
          <h2
            id="systems-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            Systems explorer
          </h2>
        </div>
        <p className="flex items-center gap-2 font-mono text-xs text-mist">
          <span className="h-1.5 w-1.5 rounded-full bg-live" aria-hidden="true" />
          Select a system, then a node
        </p>
      </div>

      <div
        className="mt-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Systems"
      >
        {systems.map((item) => {
          const selected = item.id === system.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => selectSystem(item.id)}
              className={`shrink-0 rounded-md border px-3 py-2 text-left transition-colors ${
                selected
                  ? "border-accent bg-surface text-ink"
                  : "border-white/[0.08] text-mist hover:border-white/20 hover:text-ink"
              }`}
            >
              <span className="block text-sm font-medium">{item.name}</span>
              <span className="mt-0.5 block font-mono text-[11px]">{item.summary}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="min-w-0 rounded-lg border border-white/[0.08] bg-surface p-3 sm:p-4">
          <div className="flex flex-col gap-2">
            {system.nodes.map((item, index) => {
              const selected = item.id === node.id;
              return (
                <div key={item.id} className="min-w-0">
                  {index > 0 ? (
                    <div className="mx-auto h-3 w-px bg-white/15" aria-hidden="true" />
                  ) : null}
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setNodeId(item.id)}
                    className={`flex w-full min-w-0 items-center justify-between rounded-md border px-3 py-3 text-left transition-colors ${
                      selected
                        ? "border-accent bg-primary text-ink"
                        : "border-white/[0.08] text-mist hover:border-white/20 hover:text-ink"
                    }`}
                  >
                    <span className="text-sm font-medium">{item.title}</span>
                    <span className="font-mono text-[11px] text-mist">Inspect</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <aside
          className="min-w-0 rounded-lg border border-white/[0.08] bg-surface p-4"
          aria-live="polite"
        >
          <p className="font-mono text-xs text-accent">{system.name}</p>
          <h3 className="mt-2 text-xl font-semibold text-ink">{node.title}</h3>
          <dl className="mt-4 space-y-4">
            {[
              ["Architecture", node.architecture],
              ["Trade-off", node.tradeoff],
              ["Stack", node.stack],
              ["Impact", node.impact],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-mist">
                  {label}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
};

export default SystemsExplorer;
