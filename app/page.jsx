import Link from "next/link";
import DecisionNotes from "@/components/DecisionNotes";
import Portrait from "@/components/Portrait";
import { profile } from "@/lib/profile";

const linkClass =
  "inline-flex min-h-11 items-center text-sm font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-accent";

const Home = () => {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-12">
      <section className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Software engineer
          </p>
          <h1 className="mt-4 max-w-3xl text-balance font-serif text-[2.7rem] leading-[0.92] tracking-[-0.03em] text-ink sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-5 max-w-2xl text-balance font-serif text-xl italic leading-snug text-ink sm:text-2xl">
            {profile.positioning}
          </p>
          <p className="mt-4 font-mono text-sm text-mist">{profile.location}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
            <a
              href={profile.resumes[0].href}
              download={profile.resumes[0].file}
              className={linkClass}
            >
              Download Resume
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              LinkedIn
            </a>
            <Link href="/contact" className={linkClass}>
              Contact
            </Link>
          </div>
        </div>
        <Portrait />
      </section>

      <section className="mt-12 border-y border-ink/15 py-5" aria-label="Selected proof">
        <ul className="grid gap-4 sm:grid-cols-3">
          <li className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Auger
            </p>
            <p className="mt-1 text-sm leading-snug text-ink">
              0-to-1 ML platform and data pipelines, from scratch to production.
            </p>
          </li>
          <li className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Infor
            </p>
            <p className="mt-1 text-sm leading-snug text-ink">
              +25% uptime, +30% throughput, −20% response time.
            </p>
          </li>
          <li className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Springer ACR&apos;24
            </p>
            <p className="mt-1 text-sm leading-snug text-ink">
              <a
                href="https://link.springer.com/chapter/10.1007/978-3-031-56950-0_14"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-ink/30 underline-offset-4 hover:decoration-accent"
              >
                Unified Replication Model Using Trees
              </a>
            </p>
          </li>
        </ul>
      </section>

      <DecisionNotes />
    </div>
  );
};

export default Home;
