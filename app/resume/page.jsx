import HowIWork from "@/components/HowIWork";
import {
  education,
  experience,
  profile,
  publication,
  skillGroups,
} from "@/lib/profile";

export const metadata = {
  title: "Resume · Sai Sharan Karam",
  description:
    "Experience at Auger, Quadrant, and Infor. MS Computer Science, Troy University. Seattle, WA.",
};

const Resume = () => {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <header className="max-w-3xl border-b border-white/10 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
          Resume
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg leading-snug text-ink">{profile.positioning}</p>
        <p className="mt-2 font-mono text-sm text-mist">{profile.location}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {profile.resumes.map((resume, index) => (
            <a
              key={resume.href}
              href={resume.href}
              download={resume.file}
              className={`inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold ${
                index === 0
                  ? "bg-accent text-primary hover:bg-accent-hover"
                  : "border border-white/20 text-ink hover:border-white/50"
              }`}
            >
              {index === 0 ? "Download Resume" : "Download alternate PDF"}
              <span className="sr-only"> {resume.file}</span>
            </a>
          ))}
        </div>
        <ul className="mt-3 space-y-1">
          {profile.resumes.map((resume) => (
            <li key={resume.file}>
              <a
                href={resume.href}
                download={resume.file}
                className="break-all font-mono text-xs text-mist underline decoration-white/20 underline-offset-4 hover:text-ink"
              >
                {resume.file}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <section className="mt-10" aria-labelledby="experience-heading">
        <h2
          id="experience-heading"
          className="font-serif text-3xl tracking-tight text-ink"
        >
          Experience
        </h2>
        <div className="mt-4">
          {experience.map((role) => (
            <article
              key={`${role.company}-${role.duration}`}
              className="grid gap-3 border-t border-white/10 py-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8"
            >
              <div className="min-w-0">
                <p className="font-mono text-sm text-accent">{role.duration}</p>
                {role.note ? (
                  <p className="mt-2 text-sm leading-snug text-mist">{role.note}</p>
                ) : null}
              </div>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold leading-tight text-ink">
                  {role.position}
                </h3>
                <p className="mt-1 text-sm text-mist">{role.company}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink marker:text-accent">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <HowIWork />

      <section className="mt-8" aria-labelledby="education-heading">
        <h2
          id="education-heading"
          className="font-serif text-3xl tracking-tight text-ink"
        >
          Education
        </h2>
        <div className="mt-4">
          {education.map((school) => (
            <article
              key={school.institution}
              className="grid gap-3 border-t border-white/10 py-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8"
            >
              <p className="font-mono text-sm text-accent">{school.duration}</p>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold leading-tight text-ink">
                  {school.degree}
                </h3>
                <p className="mt-1 text-sm text-mist">{school.institution}</p>
                {school.detail ? (
                  <p className="mt-1 text-sm text-mist">{school.detail}</p>
                ) : null}
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {school.coursework}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="publication-heading">
        <h2
          id="publication-heading"
          className="font-serif text-3xl tracking-tight text-ink"
        >
          Publication
        </h2>
        <article className="mt-4 grid gap-3 border-t border-white/10 py-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8">
          <p className="font-mono text-sm text-accent">{publication.date}</p>
          <div className="min-w-0">
            <h3 className="text-xl font-semibold leading-tight text-ink">
              {publication.name}
            </h3>
            <p className="mt-1 text-sm text-mist">{publication.venue}</p>
            <a
              href={publication.href}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4"
            >
              Springer chapter
            </a>
          </div>
        </article>
      </section>

      <section className="mt-8" aria-labelledby="skills-heading">
        <h2
          id="skills-heading"
          className="font-serif text-3xl tracking-tight text-ink"
        >
          Skills
        </h2>
        <div className="mt-6 space-y-6">
          {skillGroups.map((group) => (
            <div key={group.title} className="min-w-0">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
                {group.title}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-surface px-3 py-1 text-sm text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
};

export default Resume;
