import Link from "next/link";
import Navbar from "../components/Navbar";

const experience = [
    {
        period: "5 yrs",
        role: "Merchandise Operations Lead",
        org: "Morfem Merchandise Division (MORFEM & Jimi Multhazam)",
        summary:
            "Reseller onboarding, invoicing, courier coordination, stock tracking, and annual sales reporting.",
    },
    {
        period: "2024",
        role: "Presenter",
        org: "Seminar Nasional TECHNOPEX — Institut Teknologi Indonesia",
        summary:
            "Presented technical work alongside Informatics Engineering coursework.",
    },
];

const educationAndCerts = [
    "S1 Teknik Informatika (Informatics Engineering)",
    "Cisco Networking Academy: Networking Essentials, Intro to Cybersecurity, Data Analytics Essentials, PCAP (Python)",
    "Red Hat Enterprise Linux Automation with Ansible (RH294)",
    "BNSP Junior Network Administrator (2022–2025)",
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />

            <main className="mx-auto w-full max-w-4xl px-6 py-16">
                <div className="border-b border-border pb-8">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        About
                    </h1>
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
                        I&apos;m Muhammad Niko Kenara (Ken). My background sits between
                        Informatics Engineering, low-power Linux/homelab tinkering, event
                        photography, and five years of hands-on merchandise operations.
                    </p>
                </div>

                {/* Experience Timeline */}
                <section className="mt-12">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
                        Experience &amp; Track Record
                    </h2>

                    <div className="mt-4 divide-y divide-border border-y border-border">
                        {experience.map((item) => (
                            <div
                                key={`${item.org}-${item.role}`}
                                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[90px_1fr] sm:gap-6"
                            >
                                <span className="font-mono text-xs text-muted">
                                    {item.period}
                                </span>
                                <div>
                                    <h3 className="text-base font-semibold text-foreground">
                                        {item.role}
                                    </h3>
                                    <p className="text-sm text-foreground/80">{item.org}</p>
                                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                                        {item.summary}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Education & Certifications */}
                <section className="mt-12">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
                        Education &amp; Certifications
                    </h2>

                    <ul className="mt-4 space-y-2.5 text-sm text-foreground/85">
                        {educationAndCerts.map((entry) => (
                            <li key={entry} className="flex items-start gap-3">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />
                                <span>{entry}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Handoff to Proof */}
                <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface/40 px-5 py-4">
                    <p className="text-sm text-muted">
                        Want the actual workflows, homelab setups, and documentation behind
                        these lines?
                    </p>
                    <Link
                        href="/projects"
                        className="text-sm font-medium text-foreground underline decoration-muted underline-offset-4 transition hover:decoration-foreground"
                    >
                        Go to Projects →
                    </Link>
                </div>
            </main>
        </div>
    );
}