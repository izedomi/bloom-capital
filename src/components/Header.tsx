"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/invest", label: "Invest" },
  { href: "/business", label: "For businesses" },
  { href: "/projects", label: "Projects" },
  { href: "/#how", label: "How it works" },
  { href: "/faq", label: "FAQ" },
];

export function Logo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="7" fill="#F5B32F" />
      <g stroke="#0F2E22" strokeWidth="2.4" strokeLinecap="round">
        <path d="M16 2v4M16 26v4M2 16h4M26 16h4M6 6l3 3M23 23l3 3M26 6l-3 3M9 23l-3 3" />
      </g>
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  // The menu is open only on the page where it was opened, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  const isActive = (href: string) =>
    !href.includes("#") && (pathname === href || pathname.startsWith(href + "/"));

  return (
    <header className="site-header" data-open={open}>
      <nav className="wrap" aria-label="Main">
        <Link href="/" className="brand" aria-label="Bloom Capital home">
          <Logo />
          <span>Bloom Capital</span>
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            {open ? (
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
        <div className="nav-links" id="site-menu">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} aria-current={isActive(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <a href="#login" className="btn btn-outline">Log in</a>
          <Link href="/invest#start" className="btn btn-dark">Get started</Link>
        </div>
      </nav>
    </header>
  );
}
