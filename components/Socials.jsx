import { profile } from "@/lib/profile";

const socials = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
];

const Socials = ({ className = "" }) => {
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}>
      {socials.map((item) => {
        const external = item.href.startsWith("http");
        return (
          <li key={item.label}>
            <a
              href={item.href}
              className="text-sm font-medium text-ink underline decoration-white/20 underline-offset-4 hover:decoration-accent"
              {...(external
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
};

export default Socials;
