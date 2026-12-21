import ContactForm from "@/components/ContactForm";
import { profile } from "@/lib/profile";

export const metadata = {
  title: "Contact · Sai Sharan Karam",
  description:
    "Contact Sai Sharan Karam, a software engineer in Seattle, WA, open to relocating across the US.",
};

const facts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Location", value: profile.location },
  { label: "LinkedIn", value: "linkedin.com/in/saisharankaram", href: profile.linkedin },
  { label: "GitHub", value: "github.com/sharanreddy799", href: profile.github },
];

const Contact = () => {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <header className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
          Contact
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Let&apos;s talk about the role
        </h1>
        <p className="mt-3 text-base leading-relaxed text-mist">
          {profile.positioning}. {profile.location}.
        </p>
      </header>
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <ContactForm />
        <ul className="grid min-w-0 gap-4">
          {facts.map((fact) => (
            <li
              key={fact.label}
              className="min-w-0 rounded-2xl border border-white/10 bg-surface px-4 py-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
                {fact.label}
              </p>
              {fact.href ? (
                <a
                  href={fact.href}
                  className="mt-2 block break-all text-sm font-medium text-ink underline decoration-white/20 underline-offset-4"
                  {...(fact.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {fact.value}
                </a>
              ) : (
                <p className="mt-2 text-sm font-medium leading-snug text-ink">
                  {fact.value}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
