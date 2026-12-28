import { profile } from "@/lib/profile";
import Socials from "./Socials";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-white/[0.08]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="min-w-0">
          <p className="text-sm text-ink">{profile.name}</p>
          <p className="mt-1 font-mono text-xs text-mist">{profile.location}</p>
        </div>
        <Socials />
      </div>
    </footer>
  );
};

export default Footer;
