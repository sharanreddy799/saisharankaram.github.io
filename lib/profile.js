export const profile = {
  name: "Sai Sharan Karam",
  positioning:
    "Software Engineer · ML Infrastructure, Distributed Systems & Gen AI",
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

export const waysOfWorking = [
  {
    title: "0-to-1 Ownership & Ambiguity",
    body: "Took Auger's ML platform (MLflow) and data pipelines from scratch to production, partnering directly with ML scientists to bridge research and infrastructure.",
  },
  {
    title: "Cross-Functional Collaboration",
    body: "Defined clear Java service and API contracts across backend, data, and ML teams so parallel workstreams stayed unblocked.",
  },
  {
    title: "Mentorship & Process Craft",
    body: "Mentored junior developers at Infor, refined Agile delivery (20% faster feature timelines), and strengthened CI/CD reliability with Jenkins and Git.",
  },
  {
    title: "High-Agency Systems Thinking",
    body: "Designs autonomous multi-agent developer workflows in JobBots, and published peer-reviewed distributed systems research at Springer ACR'24.",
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
      "Owned 0-to-1 delivery of the data and ML platform on Microsoft Fabric, using Python, Apache Spark, and Azure.",
      "Built Java services and APIs, including service contracts.",
      "Shipped an MLflow platform so scientists can develop, test, train, run, and deploy models, separate from the data platform.",
      "Integrated that ML platform into the data-pipeline infrastructure.",
      "Ran data-processing pipelines over millions of records.",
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
