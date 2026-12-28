import Link from "next/link";
import Portrait from "@/components/Portrait";
import SystemsExplorer from "@/components/SystemsExplorer";
import { experience, profile } from "@/lib/profile";

const actionClass =
  "inline-flex h-10 items-center rounded-md border border-white/[0.08] px-3 text-sm font-medium text-ink transition-colors hover:border-white/20 hover:bg-surface";

const Home = () => {
  const roles = experience.filter((role) => role.company !== "Wedigma");

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
      <section className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <p className="text-sm font-medium text-accent">{profile.positioning}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            {profile.bio}
          </p>
          <p className="mt-4 font-mono text-sm text-mist">{profile.location}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className={actionClass}
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className={actionClass}
            >
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className={actionClass}>
              Email
            </a>
            <a
              href={profile.resumes[0].href}
              download={profile.resumes[0].file}
              className="inline-flex h-10 items-center rounded-md bg-ink px-3 text-sm font-medium text-primary hover:bg-white"
            >
              Resume
            </a>
          </div>
        </div>
        <Portrait />
      </section>

      <SystemsExplorer />

      <section className="mt-16 border-t border-white/[0.08] pt-10" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="text-2xl font-semibold tracking-tight">
          Experience
        </h2>
        <ol className="mt-6">
          {roles.map((role) => (
            <li
              key={role.company}
              className="grid gap-2 border-t border-white/[0.08] py-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8"
            >
              <p className="font-mono text-xs text-mist">{role.duration}</p>
              <div className="min-w-0">
                <p className="font-medium text-ink">
                  {role.position}
                  <span className="text-mist"> · {role.company}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {role.points[0]}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <Link
          href="/resume"
          className="mt-2 inline-flex text-sm font-medium text-accent hover:text-accent-hover"
        >
          Full resume
        </Link>
      </section>

      <section className="mt-16 border-t border-white/[0.08] pt-10" aria-labelledby="stack-heading">
        <h2 id="stack-heading" className="text-2xl font-semibold tracking-tight">
          Stack and principles
        </h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2">
          <div>
            <p className="font-mono text-xs text-mist">Stack</p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink">
              <li>ML platform: Azure ML, MLflow, Terraform, CDKTF, Azure Container Registry</li>
              <li>RISK platform: PySpark, Fabric, data ingestion, third-party connectors</li>
              <li>Data platform: Java, APIs, microservices, Docker</li>
              <li>RabbitMQ, Google Pub/Sub, Amazon SQS (Infor)</li>
              <li>YAML, MCP, GitHub</li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs text-mist">Principles</p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink">
              <li>Keep the model loop separate from the data loop, then connect them.</li>
              <li>Put the sequence in a coordinator, not in chatter between agents.</li>
              <li>Write the service contract before parallel work starts.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
