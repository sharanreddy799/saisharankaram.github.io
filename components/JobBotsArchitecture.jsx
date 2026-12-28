"use client";

import { useState } from "react";

const nodes = [
  {
    id: "jobops",
    title: "JobOps",
    subtitle: "SAGA coordinator",
    role: "Coordinates the flow. JobOps sequences the long-lived agents, deduplicates shared work, and records the outcome of each step.",
  },
  {
    id: "early",
    title: "EarlySignal",
    subtitle: "Long-lived agent",
    role: "Watches sources early and hands matches to JobOps.",
  },
  {
    id: "careers",
    title: "CareersMapper",
    subtitle: "Long-lived agent",
    role: "Maps career pages and boards the rest of the flow can read.",
  },
  {
    id: "alerts",
    title: "AlertSubscriber",
    subtitle: "Long-lived agent",
    role: "Keeps alert subscriptions pointed at those career pages.",
  },
  {
    id: "apply",
    title: "ApplyEngine",
    subtitle: "Long-lived agent",
    role: "Carries a matched role through the lane JobOps selects.",
  },
  {
    id: "yaml",
    title: "Declarative YAML configs",
    subtitle: "Source of truth",
    role: "The YAML configs are the source of truth for every agent in the flow.",
  },
  {
    id: "gmail",
    title: "Gmail",
    subtitle: "MCP connector",
    role: "Gives the agents a mailbox channel.",
  },
  {
    id: "notion",
    title: "Notion",
    subtitle: "MCP connector",
    role: "Shared workspace where the flow can record what it did.",
  },
  {
    id: "github",
    title: "GitHub",
    subtitle: "MCP connector",
    role: "The repository that holds the YAML configs the agents read.",
  },
  {
    id: "calendar",
    title: "Google Calendar",
    subtitle: "MCP connector",
    role: "Calendar the agents can check from the same flow.",
  },
  {
    id: "models",
    title: "Model-agnostic",
    subtitle: "Grok · Claude · Codex · Gemini",
    role: "The same orchestration runs across Grok, Claude, Codex, and Gemini.",
  },
];

function NodeButton({ node, active, onSelect }) {
  const selected = active === node.id;
  return (
    <button
      type="button"
      aria-pressed={selected}
      onMouseEnter={() => onSelect(node.id)}
      onFocus={() => onSelect(node.id)}
      onClick={() => onSelect(node.id)}
      className={`min-h-11 w-full min-w-0 border px-2 py-2 text-center transition duration-150 ${
        selected
          ? "border-ink bg-ink text-primary"
          : "border-ink/25 bg-primary text-ink hover:border-ink"
      }`}
    >
      <span className="block text-sm font-semibold leading-tight">{node.title}</span>
      <span
        className={`mt-0.5 block text-[11px] leading-tight ${
          selected ? "text-primary/80" : "text-mist"
        }`}
      >
        {node.subtitle}
      </span>
    </button>
  );
}

const JobBotsArchitecture = () => {
  const [active, setActive] = useState("jobops");
  const selected = nodes.find((node) => node.id === active) ?? nodes[0];
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));

  return (
    <figure className="w-full min-w-0">
      <figcaption className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
        Inspect a node
      </figcaption>
      <div className="flex flex-col gap-2">
        <NodeButton node={byId.jobops} active={active} onSelect={setActive} />
        <p className="text-center font-mono text-xs text-accent" aria-hidden="true">
          ↓
        </p>
        <div className="grid grid-cols-2 gap-2">
          {["early", "careers", "alerts", "apply"].map((id) => (
            <NodeButton
              key={id}
              node={byId[id]}
              active={active}
              onSelect={setActive}
            />
          ))}
        </div>
        <p className="text-center font-mono text-xs text-accent" aria-hidden="true">
          ↓
        </p>
        <NodeButton node={byId.yaml} active={active} onSelect={setActive} />
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
          MCP connectors
        </p>
        <div className="grid grid-cols-2 gap-2">
          {["gmail", "notion", "github", "calendar"].map((id) => (
            <NodeButton
              key={id}
              node={byId[id]}
              active={active}
              onSelect={setActive}
            />
          ))}
        </div>
        <p className="text-center font-mono text-xs text-accent" aria-hidden="true">
          ↓
        </p>
        <NodeButton node={byId.models} active={active} onSelect={setActive} />
      </div>
      <p
        className="mt-4 border-t border-ink/15 pt-3 text-sm leading-relaxed text-ink"
        aria-live="polite"
      >
        <span className="font-semibold">{selected.title}. </span>
        {selected.role}
      </p>
    </figure>
  );
};

export default JobBotsArchitecture;
