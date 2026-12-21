"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

const links = [
  { name: "Home", path: "/" },
  { name: "Resume", path: "/resume" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ink"
          aria-label="Open menu"
        >
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <span className="block h-px w-4 bg-ink" />
            <span className="block h-px w-4 bg-ink" />
            <span className="block h-px w-4 bg-ink" />
          </span>
        </button>
      </SheetTrigger>
      <SheetContent className="w-full max-w-xs border-l border-white/10 bg-primary text-ink">
        <SheetTitle className="sr-only">Site menu</SheetTitle>
        <SheetDescription className="sr-only">
          Pages on this portfolio.
        </SheetDescription>
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="mt-20 block pr-8 font-serif text-2xl text-ink"
        >
          Sai Sharan Karam
        </Link>
        <nav className="mt-10 flex flex-col gap-2">
          {links.map((link) => {
            const active = link.path === pathname;
            return (
              <Link
                href={link.path}
                key={link.path}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-2 py-3 text-lg ${
                  active ? "text-accent" : "text-ink"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
