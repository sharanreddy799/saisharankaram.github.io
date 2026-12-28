import JobBotsArchitecture from "@/components/JobBotsArchitecture";
import { projects } from "@/lib/profile";

export const metadata = {
  title: "Projects · Sai Sharan Karam",
  description:
    "JobBots multi-agent orchestration, Springer ACR'24 research, CelebLikeMe, and a learning management system.",
};

const Projects = () => {
  const [flagship, ...rest] = projects;

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <header className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          Projects
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Work you can inspect
        </h1>
        <p className="mt-3 text-base leading-relaxed text-mist">
          The flagship is a multi-agent system. The notes beside each node say
          what that piece is for.
        </p>
      </header>

      <article className="mt-10 grid gap-10 border-t border-ink/15 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:items-start">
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
          <p className="mt-4 text-sm leading-relaxed text-mist">
            {flagship.tags.join(" · ")}
          </p>
          <a
            href={flagship.href}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-accent"
          >
            {flagship.linkLabel}
          </a>
          <p className="mt-1 break-all font-mono text-[11px] text-mist">
            {flagship.href.replace("https://", "")}
          </p>
        </div>
        <JobBotsArchitecture />
      </article>

      <ol className="mt-12">
        {rest.map((project) => (
          <li
            key={project.num}
            className="grid gap-3 border-t border-ink/15 py-6 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-8"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              {project.num} · {project.kicker}
            </p>
            <div className="min-w-0">
              <h2 className="font-serif text-2xl leading-tight text-ink">
                {project.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                {project.description}
              </p>
              <p className="mt-2 text-sm text-ink">{project.tags.join(" · ")}</p>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-accent"
              >
                {project.linkLabel}
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Projects;
