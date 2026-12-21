import JobBotsArchitecture from "@/components/JobBotsArchitecture";
import { projects } from "@/lib/profile";

export const metadata = {
  title: "Projects · Sai Sharan Karam",
  description:
    "JobBots multi-agent orchestration, Springer ACR'24 research, CelebLikeMe, and a learning management system.",
};

const ProjectLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="mt-5 inline-flex text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
  >
    {children}
  </a>
);

const Projects = () => {
  const [flagship, ...rest] = projects;

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <header className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
          Projects
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Architecture and research
        </h1>
        <p className="mt-3 text-base leading-relaxed text-mist">
          A multi-agent system, a published replication model, and two earlier
          product builds.
        </p>
      </header>

      <article className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-surface transition duration-200 hover:border-accent/40">
        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:items-center">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              {flagship.num} · {flagship.kicker}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
              {flagship.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink">
              {flagship.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {flagship.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-mist"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <ProjectLink href={flagship.href}>{flagship.linkLabel}</ProjectLink>
            <p className="mt-2 break-all font-mono text-[11px] text-mist">
              {flagship.href.replace("https://", "")}
            </p>
          </div>
          <div className="-mx-2 min-w-0 rounded-xl bg-primary p-2 sm:mx-0 sm:p-4">
            <JobBotsArchitecture />
          </div>
        </div>
      </article>

      <ol className="mt-4 grid gap-4 lg:grid-cols-3">
        {rest.map((project) => (
          <li
            key={project.num}
            className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/50"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              {project.num} · {project.kicker}
            </p>
            <h2 className="mt-3 font-serif text-2xl leading-tight text-ink">
              {project.title}
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">
              {project.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-mist"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <ProjectLink href={project.href}>{project.linkLabel}</ProjectLink>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Projects;
