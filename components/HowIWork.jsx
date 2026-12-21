import { waysOfWorking } from "@/lib/profile";

const HowIWork = () => {
  return (
    <section className="mt-14" aria-labelledby="how-i-work-heading">
      <h2
        id="how-i-work-heading"
        className="font-serif text-3xl tracking-tight text-ink sm:text-4xl"
      >
        How I Work & Lead
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">
        Ownership, collaboration, mentorship, and systems thinking, each tied
        to a system shipped or a team led.
      </p>
      <ol className="mt-6 grid gap-3 md:grid-cols-2">
        {waysOfWorking.map((item, index) => (
          <li
            key={item.title}
            className="min-w-0 rounded-2xl border border-white/10 bg-surface/80 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/50"
          >
            <p className="font-mono text-[11px] text-accent">0{index + 1}</p>
            <h3 className="mt-2 text-lg font-semibold leading-tight text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default HowIWork;
