"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Photos", href: "/photos" },
];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <header className="w-full border-b border-white/15">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
                {/* Left: Brand Name */}
                <Link
                    href="/"
                    className="text-base font-bold tracking-tight text-foreground transition hover:opacity-80"
                >
                    Kenara
                </Link>

                {/* Center/Right: Search + Nav Links */}
                <div className="flex items-center gap-4 md:gap-6">
                    {/* Decorative Search Pill (we can wire up Ctrl+K later) */}
                    <button
                        type="button"
                        className="hidden items-center gap-2 rounded-lg border border-border bg-surface/60 px-3 py-1.5 text-xs text-muted transition hover:border-foreground/30 sm:flex"
                        aria-label="Search"
                    >
                        <svg
                            className="h-3.5 w-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                            />
                        </svg>
                        <span>Search...</span>
                        <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted">
                            Ctrl K
                        </kbd>
                    </button>

                    {/* Navigation Links */}
                    <nav className="flex items-center gap-1 text-sm md:gap-2">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`rounded-md px-2.5 py-1.5 transition ${isActive
                                            ? "bg-surface text-foreground font-medium"
                                            : "text-foreground/85 hover:bg-surface/60 hover:text-foreground"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </div>
        </header>
    );
}