"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { Code2 } from "lucide-react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Education", href: "/education" },
  { name: "Hobbies", href: "/hobbies" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-3 sm:h-[4.75rem] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-0">
        <Link href="/" className="flex w-fit items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-200">
          <Code2 className="size-5 text-yellow-300" aria-hidden="true" />
          <span className="font-heading text-sm font-semibold tracking-[0.12em] text-white">PERSONAL
            <span className="text-yellow-300"> PORTFOLIO</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="flex max-w-full items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`shrink-0 rounded-full px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-200 sm:px-4 ${
                  isActive
                    ? "bg-yellow-300 text-zinc-950"
                    : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
