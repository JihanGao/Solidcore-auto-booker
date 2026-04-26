import type { Metadata } from "next";
import Link from "next/link";

import "./globals.css";

export const metadata: Metadata = {
  title: "Solidcore Auto Booker",
  description: "Local-first solidcore auto-booker for monthly class releases.",
};

const navItems = [
  { href: "/", label: "Overview" },
  { href: "/login", label: "Login" },
  { href: "/rule", label: "Rule" },
  { href: "/runs", label: "Runs" },
  { href: "/settings", label: "Settings" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <header className="topbar">
            <div className="brand">
              <span className="eyebrow">Solidcore Auto Booker</span>
              <h1 className="title">Book the release window, not just watch it.</h1>
              <p className="subtitle">
                A local-first booking assistant for active-package members who want the monthly release window to turn
                directly into booked classes.
              </p>
            </div>
            <nav className="nav" aria-label="Primary">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
