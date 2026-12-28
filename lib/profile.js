export const profile = {
  name: "Sai Sharan Karam",
  positioning: "Systems & AI Engineer",
  bio: "I build the systems under model work: data pipelines, service contracts, and multi-agent flows that stay inspectable.",
  location: "Seattle, WA · Open to relocating across the US",
  github: "https://github.com/sharanreddy799",
  linkedin: "https://www.linkedin.com/in/saisharankaram",
  email: "saisharank2008@gmail.com",
  resumes: [
    {
      href: "/Sai_Sharan_Karam.pdf",
      file: "Sai_Sharan_Karam.pdf",
    },
    {
      href: "/SaiSharanKaram.pdf",
      file: "SaiSharanKaram.pdf",
    },
  ],
};

export const systems = [
  {
    id: "jobbots",
    name: "JobBots",
    summary: "Multi-agent pipeline",
    nodes: [
      {
        id: "jobops",
        title: "JobOps",
        architecture: "SAGA coordinator for the long-lived agents.",
        tradeoff:
          "A coordinator owns the sequence. Agents stay narrow instead of negotiating with each other.",
        stack: "YAML configs, SAGA orchestration",
        impact: "One place records the outcome of each step.",
      },
      {
        id: "agents",
        title: "Agents",
        architecture:
          "EarlySignal, CareersMapper, AlertSubscriber, and ApplyEngine run as long-lived agents.",
        tradeoff:
          "Each agent has one job, so a change in one lane does not rewrite the others.",
        stack: "Long-lived agents, model-agnostic across Grok, Claude, Codex, and Gemini",
        impact: "The same flow can change models without changing the agent split.",
      },
      {
        id: "yaml",
        title: "YAML",
        architecture: "Declarative configs are the source of truth.",
        tradeoff:
          "Behavior lives in files the agents read, not in a hidden prompt chain.",
        stack: "YAML",
        impact: "The repository stays the record of how the system is supposed to run.",
      },
      {
        id: "mcp",
        title: "MCP",
        architecture: "Connectors for Gmail, Notion, GitHub, and Google Calendar.",
        tradeoff:
          "Tools stay behind connectors, so an agent is not wired to one vendor SDK.",
        stack: "MCP",
        impact: "The pipeline can read mail, notes, code, and calendar from the same flow.",
      },
    ],
  },
  {
    id: "auger",
    name: "Auger",
    summary: "ML, data and RISK platforms for Agent ERP systems",
    nodes: [
      {
        id: "ml",
        title: "ML platform",
        architecture:
          "ML platform for Agent ERP systems: model work, container images, storage, and the APIs around them.",
        tradeoff:
          "Model delivery stayed on its own platform, separate from data ingestion and the Java services.",
        stack:
          "Azure ML, Azure Container Registry, Azure PEP, Azure Storage accounts, GitHub, Java APIs, MLflow, Terraform, CDKTF, Bash, Claude",
        impact: "Scientists could develop, test, train, run, and deploy models.",
      },
      {
        id: "risk",
        title: "RISK platform",
        architecture:
          "Risk platform for Agent ERP systems, centered on ingestion, connectors, and entity relationships.",
        tradeoff:
          "Risk data was acquired and related as its own platform, not folded into the ML training loop.",
        stack:
          "Data ingestion, third-party connectors, PySpark, data acquisitions, entity relationships, Fabric",
        impact: "Risk data could be ingested, connected, and related in Fabric.",
      },
      {
        id: "data",
        title: "Data platform",
        architecture:
          "Data platform for Agent ERP systems, built as Java services and microservices.",
        tradeoff:
          "The data platform stayed a service boundary, with its own containers and APIs.",
        stack:
          "Java, APIs, microservices, Docker, Azure Container Registry, Claude, Cursor (Grok Build)",
        impact: "Data services could be built and shipped as separate microservices.",
      },
    ],
  },
  {
    id: "quadrant",
    name: "Quadrant",
    summary: "Software Engineer",
    nodes: [
      {
        id: "role",
        title: "Software Engineer",
        architecture: "Software Engineer at Quadrant, Oct 2024 – Apr 2025.",
        tradeoff:
          "The public record for this role is the title and the dates. No further system detail is published here.",
        stack: "Not published",
        impact: "Dates only: Oct 2024 – Apr 2025.",
      },
    ],
  },
  {
    id: "infor",
    name: "Infor",
    summary: "Event-driven microservices",
    nodes: [
      {
        id: "services",
        title: "ION OneView",
        architecture:
          "Microservices in Core Java and Spring Boot for business-process visibility.",
        tradeoff:
          "Split the monitoring path into services instead of one process.",
        stack: "Java, Spring Boot",
        impact: "Clearer visibility into business processes.",
      },
      {
        id: "runtime",
        title: "Threaded runtime",
        architecture: "Multi-threaded microservices architecture.",
        tradeoff: "Spend complexity on concurrency where load required it.",
        stack: "Java",
        impact: "25% higher uptime and 20% lower response times.",
      },
      {
        id: "messaging",
        title: "Messaging",
        architecture:
          "RabbitMQ and Google Pub/Sub, with Amazon SQS used on this Infor work only.",
        tradeoff: "Hand work between services through queues instead of synchronous calls.",
        stack: "RabbitMQ, Google Pub/Sub, Amazon SQS",
        impact: "30% higher throughput.",
      },
    ],
  },
];

export const decisions = [
  {
    id: "jobbots",
    kicker: "JobBots",
    question: "Why a coordinator, instead of agents talking to each other?",
    why: "Long-lived agents stay narrow. JobOps, the SAGA coordinator, owns the sequence, deduplicates shared work, and records the outcome. Declarative YAML stays the source of truth, so the same flow can run on Grok, Claude, Codex, or Gemini.",
  },
  {
    id: "auger",
    kicker: "Auger",
    question: "Why keep the ML platform separate from the data platform?",
    why: "Scientists need a place to develop, test, train, run, and deploy models. The data platform moves records. Keeping those loops separate, then connecting them, let the 0-to-1 work proceed without one side blocking the other. Java service contracts did the same job across backend, data, and ML.",
  },
  {
    id: "infor",
    kicker: "Infor",
    question: "Why multi-threaded microservices on ION OneView?",
    why: "Business-process visibility had to stay up under load. The multi-threaded architecture is tied to 25% higher uptime and 20% lower response times. RabbitMQ and Google Pub/Sub raised throughput by 30%. Junior developers were mentored on that same delivery path, and feature timelines improved by 20%.",
  },
  {
    id: "paper",
    kicker: "Springer ACR'24",
    question: "Why put replication strategies in a tree?",
    why: "Replication methods are easy to name and hard to compare. The chapter, Unified Replication Model Using Trees, organizes those strategies so the choices can be inspected.",
  },
];

export const proofs = [
  {
    label: "0-to-1 ML platform & data pipelines at Auger",
    detail: "Microsoft Fabric, Python, Apache Spark, and MLflow",
  },
  {
    label: "High-throughput microservices at Infor",
    detail: "Java and Spring Boot services on ION OneView",
  },
  {
    label: "Springer ACR'24 publication",
    detail: "Unified Replication Model Using Trees",
    href: "https://link.springer.com/chapter/10.1007/978-3-031-56950-0_14",
  },
];

export const experience = [
  {
    company: "Auger Inc.",
    position: "Software Development Engineer",
    duration: "May 2025 – Aug 2026",
    note: "Contractor May–Nov 2025, Full-time Dec 2025–Aug 2026",
    points: [
      "Built ML, data, and RISK platforms for Agent ERP systems.",
      "ML platform stack: Azure ML, Azure Container Registry, Azure PEP, Azure Storage accounts, GitHub, Java APIs, MLflow, Terraform, CDKTF, Bash, and Claude.",
      "RISK platform: data ingestion, third-party connectors, PySpark, data acquisitions, entity relationships, and Fabric.",
      "Data platform stack: Java, APIs, microservices, Docker, Azure Container Registry, Claude, and Cursor (Grok Build).",
      "Shipped an MLflow platform so scientists can develop, test, train, run, and deploy models.",
      "Worked as a tactical generalist across the rest of the platform.",
    ],
  },
  {
    company: "Quadrant",
    position: "Software Engineer",
    duration: "Oct 2024 – Apr 2025",
    note: "",
    points: ["Software Engineer at Quadrant."],
  },
  {
    company: "Infor",
    position: "Software Engineer, Associate",
    duration: "Jul 2019 – Aug 2022",
    note: "",
    points: [
      "Led microservices in Core Java and Spring Boot for the Infor ION OneView platform, improving business-process visibility and monitoring.",
      "Architected a multi-threaded microservices architecture: 25% higher system uptime and 20% lower response times.",
      "Integrated messaging with RabbitMQ and Google Pub/Sub, increasing throughput by 30%.",
      "Amazon SQS for Infor messaging.",
      "Refined Agile delivery, improving feature timelines by 20%.",
      "Mentored junior developers and tightened CI/CD with Jenkins and Git.",
    ],
  },
  {
    company: "Wedigma",
    position: "Software Developer (freelance)",
    duration: "2022 – 2024",
    note: "",
    points: [
      "Built a Java Spring Boot and React application, with Node.js APIs, for portability as a service.",
      "Retrieved a COBOL object from the database, produced a JSON payload, and ran a MySQL trigger.",
    ],
  },
];

export const education = [
  {
    institution: "Troy University",
    degree: "MS Computer Science",
    detail: "Network and Information Security",
    duration: "Aug 2022 – May 2024",
    coursework:
      "Distributed Systems, Machine Learning, Advanced Computer Networks, Systems Design",
  },
  {
    institution: "Vasavi College of Engineering (Osmania University)",
    degree: "Bachelor of Engineering, Computer Science",
    detail: "",
    duration: "Aug 2015 – May 2019",
    coursework:
      "AI, Image Processing, Data Structures, Cloud Computing, Distributed Systems, OOP, DBMS",
  },
];

export const publication = {
  venue: "Springer",
  name: "Data Transfer Methods and Strategies: Unified Replication Model Using Trees",
  date: "March 2024 · ACR'24",
  href: "https://link.springer.com/chapter/10.1007/978-3-031-56950-0_14",
};

export const skillGroups = [
  {
    title: "Languages",
    items: [
      "Java",
      "Python",
      "SQL",
      "JavaScript",
      "TypeScript",
      "Scala",
      "C",
      "C++",
    ],
  },
  {
    title: "Data and ML platform",
    items: [
      "Microsoft Fabric",
      "Apache Spark",
      "PySpark",
      "Azure",
      "Azure Machine Learning",
      "MLflow",
      "MLOps",
      "Delta Lake",
      "Iceberg",
      "OneLake",
      "Snowflake",
      "Kafka",
      "Cosmos DB",
    ],
  },
  {
    title: "Backend and product",
    items: [
      "Spring Boot",
      "Microservices",
      "REST",
      "APIs",
      "API Gateway",
      "Flask",
      "Next.js",
      "React",
      "Angular",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Docker",
      "Kubernetes",
      "Elasticsearch",
      "Hibernate",
    ],
  },
  {
    title: "Messaging",
    items: ["Amazon SQS (Infor)"],
  },
  {
    title: "Practice",
    items: [
      "Distributed Systems",
      "Object-oriented programming",
      "Test-driven development",
      "Data structures",
      "CI/CD",
      "Git",
      "Agile",
      "SDLC",
    ],
  },
  {
    title: "Tools",
    items: [
      "Terraform",
      "Azure DevOps",
      "Azure Artifacts",
      "Jenkins",
      "Datadog",
      "Temporal",
      "Microsoft Entra ID",
      "OAuth",
      "OIDC",
      "IAM",
      "OpenAPI",
      "Swagger",
      "YAML",
      "Gradle",
      "Maven",
      "SFTP",
      "Unix/Linux",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Vercel",
      "Cursor",
      "Claude",
      "Codex",
      "LLM",
    ],
  },
];

export const projects = [
  {
    num: "01",
    kicker: "Flagship",
    title: "JobBots — Multi-Agent Orchestration",
    href: "https://github.com/sharanreddy799/JobBots",
    linkLabel: "View on GitHub",
    description:
      "JobOps, a SAGA coordinator, runs long-lived agents: EarlySignal, CareersMapper, AlertSubscriber, and ApplyEngine. Declarative YAML configs are the source of truth. MCP connectors cover Gmail, Notion, GitHub, and Google Calendar. The agents are model-agnostic across Grok, Claude, Codex, and Gemini.",
    tags: ["SAGA", "YAML", "MCP", "Multi-agent"],
    flagship: true,
  },
  {
    num: "02",
    kicker: "Research",
    title: "Springer ACR'24 Research — Unified Replication Model Using Trees",
    href: "https://link.springer.com/chapter/10.1007/978-3-031-56950-0_14",
    linkLabel: "Read the chapter",
    description:
      "Published chapter, Data Transfer Methods and Strategies: Unified Replication Model Using Trees, at ACR'24. The work compares replication strategies and organizes them in a tree model.",
    tags: ["ACR'24", "Distributed systems", "Springer"],
  },
  {
    num: "03",
    kicker: "Machine learning",
    title: "CelebLikeMe",
    href: "https://github.com/sharanreddy799/CelebLikeMe",
    linkLabel: "View on GitHub",
    description:
      "Web application that uses machine learning to detect skin tone, recognize faces, and predict the closest celebrity match from facial features.",
    tags: ["Python", "Flask", "TensorFlow", "OpenCV"],
  },
  {
    num: "04",
    kicker: "Product",
    title: "Learning Management System",
    href: "https://github.com/sharanreddy799/Online-Learning-Management",
    linkLabel: "View on GitHub",
    description:
      "Online platform for courses, registration, and authentication, with a React client and a Spring Boot API.",
    tags: ["React", "Spring Boot", "Spring Security", "Hibernate"],
  },
];
