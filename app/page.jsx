import Link from "next/link";
import HowIWork from "@/components/HowIWork";
import Portrait from "@/components/Portrait";
import { profile } from "@/lib/profile";

const ctaClass =
  "inline-flex h-11 w-full items-center justify-center rounded-full px-5 text-sm font-semibold transition duration-200 sm:w-auto";

const cardHover =
  "transition duration-200 hover:-translate-y-0.5 hover:border-accent/50";

const Home = () => {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-14">
      <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:grid-rows-[auto_auto] lg:gap-x-12 lg:gap-y-6">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <span className="block h-px w-12 bg-accent" aria-hidden="true" />
          <h1 className="mt-5 max-w-4xl text-balance font-serif text-[2.5rem] leading-[0.95] tracking-[-0.03em] text-ink sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 max-w-3xl text-balance font-serif text-xl italic leading-snug text-ink sm:text-2xl">
            {profile.positioning}
          </p>
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Portrait />
        </div>

        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <p className="font-mono text-sm text-mist">{profile.location}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={profile.resumes[0].href}
              download={profile.resumes[0].file}
              className={`${ctaClass} bg-accent text-primary hover:bg-accent-hover`}
            >
              Download Resume
            </a>
            <Link
              href="/projects"
              className={`${ctaClass} border border-white/20 text-ink hover:border-white/50 hover:bg-white/5`}
            >
              View Projects
            </Link>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className={`${ctaClass} border border-white/20 text-ink hover:border-white/50 hover:bg-white/5`}
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`${ctaClass} border border-white/20 text-ink hover:border-white/50 hover:bg-white/5`}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="proof-heading">
        <h2 id="proof-heading" className="sr-only">
          Selected proof
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li className="min-w-0 sm:col-span-2 lg:row-span-2">
            <Link
              href="/resume#experience-heading"
              className={`flex h-full min-w-0 flex-col rounded-2xl border border-white/10 bg-surface/80 p-5 ${cardHover}`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Auger
              </p>
              <p className="mt-4 font-serif text-5xl leading-none text-ink">0→1</p>
              <p className="mt-4 text-lg font-semibold leading-snug text-ink">
                0-to-1 ML platform & data pipelines at Auger
              </p>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Microsoft Fabric, Python, Apache Spark, and MLflow, taken from
                scratch to production with the scientists who train the models.
              </p>
            </Link>
          </li>
          <li className="min-w-0 sm:col-span-2">
            <Link
              href="/resume#experience-heading"
              className={`block h-full min-w-0 rounded-2xl border border-white/10 bg-surface/80 p-5 ${cardHover}`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Infor
              </p>
              <p className="mt-2 text-sm font-semibold leading-snug text-ink">
                High-throughput microservices at Infor
              </p>
              <ul className="mt-4 grid grid-cols-3 gap-2">
                {[
                  ["+25%", "uptime"],
                  ["+30%", "throughput"],
                  ["−20%", "latency"],
                ].map(([value, label]) => (
                  <li key={label} className="min-w-0">
                    <p className="font-serif text-2xl leading-none text-ink sm:text-3xl">
                      {value}
                    </p>
                    <p className="mt-1 text-xs leading-tight text-mist">{label}</p>
                  </li>
                ))}
              </ul>
            </Link>
          </li>
          <li className="min-w-0">
            <a
              href="https://link.springer.com/chapter/10.1007/978-3-031-56950-0_14"
              target="_blank"
              rel="noreferrer"
              className={`flex h-full min-w-0 flex-col rounded-2xl border border-white/10 bg-surface/80 p-5 ${cardHover}`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Research
              </p>
              <p className="mt-3 text-sm font-semibold leading-snug text-ink">
                Springer ACR&apos;24 publication
              </p>
              <p className="mt-2 text-sm leading-snug text-mist">
                Unified Replication Model Using Trees
              </p>
            </a>
          </li>
          <li className="min-w-0">
            <Link
              href="/projects"
              className={`flex h-full min-w-0 flex-col rounded-2xl border border-white/10 bg-surface/80 p-5 ${cardHover}`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Systems
              </p>
              <p className="mt-3 text-sm font-semibold leading-snug text-ink">
                JobBots multi-agent systems
              </p>
              <p className="mt-2 text-sm leading-snug text-mist">
                JobOps coordinates four long-lived agents.
              </p>
            </Link>
          </li>
        </ul>
      </section>

      <HowIWork />
    </div>
  );
};

export default Home;
