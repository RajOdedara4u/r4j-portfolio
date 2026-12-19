"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <div className="relative w-full max-w-4xl">

        <div
          className={`bg-white rounded-full px-4 py-2.5 flex items-center justify-between transition-all duration-300
            ${scrolled ? "shadow-[0_8px_32px_rgba(0,0,0,0.12)]" : "shadow-[0_4px_20px_rgba(0,0,0,0.08)]"}
            border border-[#f0f0f0]
          `}
        >
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute h-full w-full rounded-full bg-[#4ade80] opacity-75" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
            </span>
          </div>

          <ul className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`text-[13px] font-medium transition-colors duration-200
                    ${isActive(href) ? "text-[#0f172a]" : "text-[#94a3b8] hover:text-[#0f172a]"}
                  `}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center px-4 py-1.5 rounded-full text-[12px] font-semibold text-white bg-[#0f172a] hover:bg-[#1e293b] transition-all duration-200"
            >
              Hire Me
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col justify-center items-center w-7 h-7 gap-[5px]"
              aria-label="Toggle menu"
            >
              <span className={`h-[1.5px] bg-[#0f172a] transition-all duration-300 ${menuOpen ? "w-4 rotate-45 translate-y-[6.5px]" : "w-4"}`} />
              <span className={`h-[1.5px] bg-[#0f172a] transition-all duration-300 ${menuOpen ? "opacity-0 w-4" : "w-3"}`} />
              <span className={`h-[1.5px] bg-[#0f172a] transition-all duration-300 ${menuOpen ? "w-4 -rotate-45 -translate-y-[6.5px]" : "w-4"}`} />
            </button>
          </div>
        </div>

        <div
          className={`md:hidden absolute top-[calc(100%+8px)] left-0 right-0 bg-white rounded-2xl border border-[#f0f0f0] shadow-[0_8px_32px_rgba(0,0,0,0.1)] overflow-hidden transition-all duration-300
            ${menuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"}
          `}
        >
          <ul className="flex flex-col p-3 gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                    ${isActive(href) ? "bg-[#f1f5f9] text-[#0f172a]" : "text-[#64748b] hover:bg-[#f8fafc] hover:text-[#0f172a]"}
                  `}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="mt-1 pt-2 border-t border-[#f1f5f9]">
              <Link
                href="/contact"
                className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0f172a] text-center hover:bg-[#1e293b] transition-all duration-200"
              >
                Hire Me
              </Link>
            </li>
          </ul>
        </div>

      </div>
    </header>
  );
}
