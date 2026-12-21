"use client";

import { useState } from "react";

const nodes = [
  {
    id: "jobops",
    title: "JobOps",
    subtitle: "SAGA coordinator",
    group: "coordinator",
    role: "Coordinates the flow. JobOps sequences the long-lived agents, deduplicates shared work, and records the outcome of each step.",
  },
  {
    id: "early",
    title: "EarlySignal",
    subtitle: "Long-lived agent",
    group: "agents",
    role: "Long-lived agent. Watches sources early and hands matches to JobOps.",
  },
  {
    id: "careers",
    title: "CareersMapper",
    subtitle: "Long-lived agent",
    group: "agents",
    role: "Long-lived agent. Maps career pages and boards the rest of the flow can read.",
  },
  {
    id: "alerts",
    title: "AlertSubscriber",
    subtitle: "Long-lived agent",
    group: "agents",
    role: "Long-lived agent. Keeps alert subscriptions pointed at those career pages.",
  },
  {
    id: "apply",
    title: "ApplyEngine",
    subtitle: "Long-lived agent",
    group: "agents",
    role: "Long-lived agent. Carries a matched role through the lane JobOps selects.",
  },
  {
    id: "yaml",
    title: "Declarative YAML configs",
    subtitle: "Source of truth",
    group: "config",
    role: "Declarative YAML configs are the source of truth for every agent in the flow.",
  },
  {
    id: "gmail",
    title: "Gmail",
    subtitle: "MCP connector",
    group: "mcp",
    role: "MCP connector. Gives the agents a mailbox channel without hard-coding a provider.",
  },
  {
    id: "notion",
    title: "Notion",
    subtitle: "MCP connector",
    group: "mcp",
    role: "MCP connector. Shared workspace where JobOps can record what the flow did.",
  },
  {
    id: "github",
    title: "GitHub",
    subtitle: "MCP connector",
    group: "mcp",
    role: "MCP connector. The repository that holds the YAML configs the agents read.",
  },
  {
    id: "calendar",
    title: "Google Calendar",
    subtitle: "MCP connector",
    group: "mcp",
    role: "MCP connector. Calendar the agents can check from the same flow.",
  },
  {
    id: "models",
    title: "Model-agnostic",
    subtitle: "Grok · Claude · Codex · Gemini",
    group: "models",
    role: "The same orchestration runs across Grok, Claude, Codex, and Gemini.",
  },
];

function FlowArrow({ hot }) {
  return (
    <svg
      viewBox="0 0 24 18"
      className={`mx-auto h-4 w-6 ${hot ? "text-accent" : "text-mist/50"}`}
      aria-hidden="true"
    >
      <path d="M12 1 v10" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <path d="M6.5 9.5 L12 16 L17.5 9.5 Z" fill="currentColor" />
    </svg>
  );
}

function NodeButton({ node, active, onSelect }) {
  const selected = active === node.id;
  return (
    <button
      type="button"
      aria-pressed={selected}
      onMouseEnter={() => onSelect(node.id)}
      onFocus={() => onSelect(node.id)}
      onClick={() => onSelect(node.id)}
      className={`min-h-11 w-full min-w-0 rounded-xl border px-2 py-2 text-center transition duration-200 ${
        selected
          ? "border-accent bg-[#243044] text-ink shadow-[0_0_24px_rgba(213,226,255,0.28)]"
          : "border-[#5c6578] bg-[#1c2030] text-ink hover:border-accent/70"
      }`}
    >
      <span className="block text-sm font-semibold leading-tight">{node.title}</span>
      <span className="mt-0.5 block text-[11px] leading-tight text-mist">
        {node.subtitle}
      </span>
    </button>
  );
}

const JobBotsArchitecture = () => {
  const [active, setActive] = useState("jobops");
  const selected = nodes.find((node) => node.id === active) ?? nodes[0];
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));
  const stageHot = (group) => selected.group === group;

  return (
    <figure className="w-full min-w-0">
      <figcaption className="mb-3 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
        Select a node
      </figcaption>
      <div className="flex flex-col gap-1.5">
        <NodeButton node={byId.jobops} active={active} onSelect={setActive} />
        <FlowArrow hot={stageHot("agents") || stageHot("coordinator")} />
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
        <FlowArrow hot={stageHot("config") || stageHot("agents")} />
        <NodeButton node={byId.yaml} active={active} onSelect={setActive} />
        <FlowArrow hot={stageHot("mcp") || stageHot("config")} />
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
        <FlowArrow hot={stageHot("models") || stageHot("mcp")} />
        <NodeButton node={byId.models} active={active} onSelect={setActive} />
      </div>
      <p
        className="mt-3 min-h-[5.5rem] rounded-xl border border-white/10 bg-[#141820] px-3 py-3 text-sm leading-relaxed text-ink"
        aria-live="polite"
      >
        <span className="font-semibold">{selected.title}. </span>
        {selected.role}
      </p>
    </figure>
  );
};

export default JobBotsArchitecture;
