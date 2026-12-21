import Link from "next/link";
import { profile, proofs } from "@/lib/profile";

const ctaClass =
  "inline-flex h-11 w-full items-center justify-center rounded-full px-5 text-sm font-semibold sm:w-auto";

const Home = () => {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-14">
      <span className="block h-px w-12 bg-accent" aria-hidden="true" />
      <h1 className="mt-5 max-w-4xl text-balance font-serif text-[2.5rem] leading-[0.95] tracking-[-0.03em] text-ink sm:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-4 max-w-3xl text-balance font-serif text-xl italic leading-snug text-ink sm:text-2xl">
        {profile.positioning}
      </p>
      <p className="mt-4 font-mono text-sm text-mist">{profile.location}</p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-3">
        {proofs.map((proof, index) => {
          const body = (
            <>
              <span className="font-mono text-[11px] text-accent">
                0{index + 1}
              </span>
              <span className="mt-2 block text-sm font-semibold leading-snug text-ink">
                {proof.label}
              </span>
              <span className="mt-2 block text-sm leading-snug text-mist">
                {proof.detail}
              </span>
            </>
          );
          const className =
            "block h-full min-w-0 rounded-2xl border border-white/10 bg-surface px-4 py-4";
          return (
            <li key={proof.label} className="min-w-0">
              {proof.href ? (
                <a
                  href={proof.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${className} hover:border-accent/60`}
                >
                  {body}
                </a>
              ) : (
                <div className={className}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={profile.resumes[0].href}
          download={profile.resumes[0].file}
          className={`${ctaClass} bg-accent text-primary hover:bg-accent-hover`}
        >
          Download Resume
        </a>
        <Link
          href="/projects"
          className={`${ctaClass} border border-white/20 text-ink hover:border-white/50`}
        >
          View Projects
        </Link>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className={`${ctaClass} border border-white/20 text-ink hover:border-white/50`}
        >
          GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className={`${ctaClass} border border-white/20 text-ink hover:border-white/50`}
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
};

export default Home;
