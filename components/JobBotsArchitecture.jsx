function Box({ x, y, width, height, title, subtitle, accent = false }) {
  const titleY = subtitle ? y + height / 2 - 9 : y + height / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="10"
        fill="#1c2030"
        stroke={accent ? "#d5e2ff" : "#9aa3b8"}
        strokeWidth={accent ? 1.6 : 1}
      />
      <text
        x={x + width / 2}
        y={titleY}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#f4f2ec"
        fontSize={subtitle ? 15 : 14}
        fontWeight="600"
      >
        {title}
      </text>
      {subtitle ? (
        <text
          x={x + width / 2}
          y={y + height / 2 + 11}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#c7cbd6"
          fontSize="11.5"
        >
          {subtitle}
        </text>
      ) : null}
    </g>
  );
}

function Arrow({ x, y1, y2 }) {
  return (
    <line
      x1={x}
      y1={y1}
      x2={x}
      y2={y2}
      stroke="#d5e2ff"
      strokeWidth="1.5"
      markerEnd="url(#jobbots-arrow)"
    />
  );
}

const JobBotsArchitecture = () => {
  const mid = 170;
  return (
    <figure className="w-full min-w-0">
      <svg
        viewBox="0 0 340 528"
        role="img"
        aria-labelledby="jobbots-arch-title jobbots-arch-desc"
        className="h-auto w-full"
        style={{
          fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
        }}
      >
        <title id="jobbots-arch-title">JobBots architecture</title>
        <desc id="jobbots-arch-desc">
          JobOps, a SAGA coordinator, directs the long-lived agents
          EarlySignal, CareersMapper, AlertSubscriber, and ApplyEngine. Those
          agents use declarative YAML configs and MCP connectors for Gmail,
          Notion, GitHub, and Google Calendar. The system is model-agnostic
          across Grok, Claude, Codex, and Gemini.
        </desc>
        <defs>
          <marker
            id="jobbots-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#d5e2ff" />
          </marker>
        </defs>

        <Box
          x={46}
          y={4}
          width={248}
          height={62}
          title="JobOps"
          subtitle="SAGA coordinator"
          accent
        />
        <Arrow x={mid} y1={66} y2={84} />

        <Box x={8} y={90} width={156} height={46} title="EarlySignal" />
        <Box x={176} y={90} width={156} height={46} title="CareersMapper" />
        <Box x={8} y={144} width={156} height={46} title="AlertSubscriber" />
        <Box x={176} y={144} width={156} height={46} title="ApplyEngine" />
        <Arrow x={mid} y1={190} y2={208} />

        <Box
          x={8}
          y={214}
          width={324}
          height={62}
          title="Declarative YAML configs"
          subtitle="Source of truth for each agent"
        />
        <Arrow x={mid} y1={276} y2={294} />

        <text
          x={mid}
          y={312}
          textAnchor="middle"
          fill="#c7cbd6"
          fontSize="11"
          fontFamily="var(--font-mono), ui-monospace, monospace"
        >
          MCP connectors
        </text>
        <Box x={8} y={324} width={156} height={40} title="Gmail" />
        <Box x={176} y={324} width={156} height={40} title="Notion" />
        <Box x={8} y={372} width={156} height={40} title="GitHub" />
        <Box x={176} y={372} width={156} height={40} title="Google Calendar" />

        <Box
          x={8}
          y={432}
          width={324}
          height={64}
          title="Model-agnostic"
          subtitle="Grok · Claude · Codex · Gemini"
          accent
        />
      </svg>
      <figcaption className="mt-3 text-center font-mono text-[11px] leading-relaxed text-mist">
        JobOps → long-lived agents → YAML configs and MCP connectors
      </figcaption>
    </figure>
  );
};

export default JobBotsArchitecture;
