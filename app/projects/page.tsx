import Link from "next/link";
import Navbar from "../components/Navbar";

interface ProjectItem {
    title: string;
    category: string;
    notes: string;
    href?: string;
    external?: boolean;
    label?: string;
}

const coreWork: ProjectItem[] = [
    {
        title: "MORFEM & Jimi Multhazam Merchandise Operations",
        category: "Operations / 5 yrs",
        notes:
            "End-to-end reseller onboarding, invoicing, courier coordination, and the 2026 annual sales report.",
        href: "/projects/morfem-merch",
        label: "Morfem",
    },
    {
        title: "Self-Hosted Home Lab & Game Server",
        category: "Linux / Infra",
        notes:
            "Repurposed X96 STB (Armbian, TShock, systemd, tmux, Tailscale) and a fanless Toshiba NB250 headless NAS running Navidrome.",
        label: "Self-Project",
    },
    {
        title: "S1 Thesis Project",
        category: "Academic / Thesis",
        notes:
            "Replace this with your thesis title, stack, and one-line problem/outcome summary.",
        label: "College",
    },
];

const experiments: ProjectItem[] = [
    {
        title: "Android TV Box Minimalist Setups",
        category: "ADB / Android",
        notes:
            "Debloated and customized low-spec Android TV boxes using ADB shell, custom launchers, and FTP media workflows.",
        label: "Archive",
    },
    {
        title: "Seminar Nasional TECHNOPEX 2024",
        category: "Research / 2024",
        notes: "Technical presentation delivered at Institut Teknologi Indonesia.",
        label: "Archive",
    },
];

function ProjectTable({ items }: { items: ProjectItem[] }) {
    const rowClasses =
        "grid grid-cols-1 gap-2 py-5 sm:grid-cols-[1fr_1.4fr_auto] sm:items-start sm:gap-6";

    return (
        <div className="mt-4 divide-y divide-border border-y border-border">
            {items.map((item) => {
                const isLinked = Boolean(item.href);

                const content = (
                    <>
                        <div>
                            <h3
                                className={`text-[15px] font-semibold text-foreground transition-transform duration-200 ${isLinked ? "group-hover:translate-x-1" : ""
                                    }`}
                            >
                                {item.title}
                            </h3>
                            <span className="mt-1 block font-mono text-xs text-muted">
                                {item.category}
                            </span>
                        </div>

                        <p
                            className={`text-sm leading-relaxed transition-colors duration-200 ${isLinked
                                    ? "text-muted group-hover:text-foreground/90"
                                    : "text-muted"
                                }`}
                        >
                            {item.notes}
                        </p>

                        <div className="sm:text-right">
                            {item.href ? (
                                <span className="font-mono text-xs font-medium text-foreground underline decoration-muted underline-offset-4 transition-all duration-200 group-hover:font-bold group-hover:decoration-foreground">
                                    {item.label ?? "View →"}
                                </span>
                            ) : (
                                <span className="font-mono text-xs text-muted/70">
                                    {item.label ?? "—"}
                                </span>
                            )}
                        </div>
                    </>
                );

                return item.href ? (
                    <Link
                        key={item.title}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noreferrer" : undefined}
                        className={`group block transition ${rowClasses}`}
                    >
                        {content}
                    </Link>
                ) : (
                    <div key={item.title} className={rowClasses}>
                        {content}
                    </div>
                );
            })}
        </div>
    );
}

export default function ProjectsPage() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />

            <main className="mx-auto w-full max-w-4xl px-6 py-16">
                <div className="border-b border-border pb-8">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Projects
                    </h1>
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
                        Selected work, self-hosted infrastructure, and operational systems
                        I&apos;ve built and maintained.
                    </p>
                </div>

                {/* Core Work */}
                <section className="mt-12">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
                        Core Work &amp; Infrastructure
                    </h2>
                    <ProjectTable items={coreWork} />
                </section>

                {/* College & Experiments */}
                <section className="mt-12">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
                        College &amp; Experiments
                    </h2>
                    <ProjectTable items={experiments} />
                </section>
            </main>
        </div>
    );
}