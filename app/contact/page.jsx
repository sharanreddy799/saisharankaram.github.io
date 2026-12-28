import ContactForm from "@/components/ContactForm";
import { profile } from "@/lib/profile";

export const metadata = {
  title: "Contact · Sai Sharan Karam",
  description:
    "Contact Sai Sharan Karam, a systems and AI engineer in Seattle, WA, open to relocating across the US.",
};

const facts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Location", value: profile.location },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/saisharankaram",
    href: profile.linkedin,
  },
  { label: "GitHub", value: "github.com/sharanreddy799", href: profile.github },
];

const Contact = () => {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-8">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Contact
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-mist">
          {profile.positioning}. {profile.location}.
        </p>
      </header>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <ContactForm />
        <ul className="min-w-0">
          {facts.map((fact) => (
            <li key={fact.label} className="border-t border-white/[0.08] py-4">
              <p className="font-mono text-xs text-mist">{fact.label}</p>
              {fact.href ? (
                <a
                  href={fact.href}
                  className="mt-1 block break-all text-sm text-ink hover:text-accent"
                  {...(fact.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {fact.value}
                </a>
              ) : (
                <p className="mt-1 text-sm leading-snug text-ink">{fact.value}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
