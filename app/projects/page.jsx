import SystemsExplorer from "@/components/SystemsExplorer";
import { projects } from "@/lib/profile";

export const metadata = {
  title: "Projects · Sai Sharan Karam",
  description:
    "JobBots multi-agent pipeline, Springer ACR'24 research, CelebLikeMe, and a learning management system.",
};

const Projects = () => {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-8">
      <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Projects
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">
        JobBots is the flagship. The other entries are the published paper and
        two earlier builds.
      </p>
      <SystemsExplorer />
      <ol className="mt-12">
        {projects.map((project) => (
          <li
            key={project.num}
            className="border-t border-white/[0.08] py-6"
          >
            <p className="font-mono text-xs text-mist">{project.kicker}</p>
            <h2 className="mt-2 text-xl font-semibold text-ink">{project.title}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist">
              {project.description}
            </p>
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex text-sm font-medium text-accent hover:text-accent-hover"
            >
              {project.linkLabel}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Projects;
