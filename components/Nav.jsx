"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", path: "/" },
  { name: "Resume", path: "/resume" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

const Nav = () => {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-6">
      {links.map((link) => {
        const active = link.path === pathname;
        return (
          <Link
            href={link.path}
            key={link.path}
            className={`text-sm font-medium ${
              active
                ? "text-accent underline decoration-accent underline-offset-8"
                : "text-mist hover:text-ink"
            }`}
            aria-current={active ? "page" : undefined}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
};

export default Nav;
