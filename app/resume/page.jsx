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
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-8">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-base text-ink">{profile.positioning}</p>
        <p className="mt-2 font-mono text-sm text-mist">{profile.location}</p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {profile.resumes.map((resume, index) => (
            <a
              key={resume.href}
              href={resume.href}
              download={resume.file}
              className="text-sm font-medium text-accent hover:text-accent-hover"
            >
              {index === 0 ? "Download Resume" : "Download alternate PDF"}
              <span className="sr-only"> {resume.file}</span>
            </a>
          ))}
        </div>
        <ul className="mt-2 space-y-1">
          {profile.resumes.map((resume) => (
            <li key={resume.file}>
              <a
                href={resume.href}
                download={resume.file}
                className="break-all font-mono text-xs text-mist hover:text-ink"
              >
                {resume.file}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <section className="mt-12" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="text-2xl font-semibold tracking-tight">
          Experience
        </h2>
        <div className="mt-4">
          {experience.map((role) => (
            <article
              key={`${role.company}-${role.duration}`}
              className="grid gap-3 border-t border-white/[0.08] py-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs text-mist">{role.duration}</p>
                {role.note ? (
                  <p className="mt-2 text-sm leading-snug text-mist">{role.note}</p>
                ) : null}
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-medium text-ink">{role.position}</h3>
                <p className="mt-1 text-sm text-mist">{role.company}</p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="education-heading">
        <h2 id="education-heading" className="text-2xl font-semibold tracking-tight">
          Education
        </h2>
        <div className="mt-4">
          {education.map((school) => (
            <article
              key={school.institution}
              className="grid gap-3 border-t border-white/[0.08] py-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8"
            >
              <p className="font-mono text-xs text-mist">{school.duration}</p>
              <div className="min-w-0">
                <h3 className="text-lg font-medium text-ink">{school.degree}</h3>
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
        <h2 id="publication-heading" className="text-2xl font-semibold tracking-tight">
          Publication
        </h2>
        <article className="mt-4 grid gap-3 border-t border-white/[0.08] py-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8">
          <p className="font-mono text-xs text-mist">{publication.date}</p>
          <div className="min-w-0">
            <h3 className="text-lg font-medium text-ink">{publication.name}</h3>
            <p className="mt-1 text-sm text-mist">{publication.venue}</p>
            <a
              href={publication.href}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex text-sm font-medium text-accent hover:text-accent-hover"
            >
              Springer chapter
            </a>
          </div>
        </article>
      </section>

      <section className="mt-8" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="text-2xl font-semibold tracking-tight">
          Skills
        </h2>
        <div className="mt-4">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="grid gap-2 border-t border-white/[0.08] py-4 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8"
            >
              <h3 className="font-mono text-xs text-mist">{group.title}</h3>
              <p className="min-w-0 text-sm leading-relaxed text-ink">
                {group.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
};

export default Resume;
