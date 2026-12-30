import Link from "next/link";
import Navbar from "../../components/Navbar";

const toc = [
    { id: "overview", label: "Part 1: Overview & Scope" },
    { id: "workflow", label: "Part 2: Reseller Onboarding & Tracking" },
    { id: "reporting", label: "Part 3: 2026 Annual Sales Report" },
    { id: "lessons", label: "Part 4: Takeaways" },
];

export default function ProjectDocPage() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />

            <article className="mx-auto w-full max-w-3xl px-6 py-14">
                {/* Back link */}
                <Link
                    href="/projects"
                    className="font-mono text-xs text-muted transition hover:text-foreground"
                >
                    ← Back
                </Link>

                {/* Title + Meta + Subtitle */}
                <header className="mt-6">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        MORFEM &amp; Jimi Multhazam Merchandise Operations
                    </h1>

                    <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                        <span>2021–2026</span>
                        <span>•</span>
                        <span>5 min read</span>
                        <span>•</span>
                        <span className="rounded border border-border bg-surface px-2 py-0.5 text-foreground/80">
                            Operations
                        </span>
                    </div>

                    <p className="mt-4 text-[15px] leading-relaxed text-muted">
                        How I standardized reseller onboarding, invoicing, courier
                        logistics, and annual sales reporting over five years.
                    </p>
                </header>

                {/* Hero Image + Caption */}
                <figure className="mt-8">
                    <div className="overflow-hidden rounded-lg border border-border bg-surface">
                        <img
                            src="/projects/morfem-cover.jpg"
                            alt="MORFEM Merchandise Operations"
                            className="aspect-video w-full object-cover"
                        />
                    </div>
                    <figcaption className="mt-2 text-center font-mono text-xs text-muted">
                        Sample cover visual — replace with your own photo or report preview
                    </figcaption>
                </figure>

                {/* Inline Square Block Table of Contents */}
                <nav
                    aria-label="Table of contents"
                    className="my-10 rounded-none border border-border bg-surface/40 p-6"
                >
                    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-foreground">
                        Table of Contents
                    </p>
                    <ol className="mt-4 space-y-2 text-sm text-muted">
                        {toc.map((item, idx) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    className="flex items-baseline gap-3 transition hover:text-foreground"
                                >
                                    <span className="font-mono text-xs text-muted/70">
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <span className="underline decoration-border underline-offset-4 hover:decoration-foreground">
                                        {item.label}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>

                {/* Body Content */}
                <div className="space-y-12 text-[15px] leading-relaxed text-foreground/85">
                    <section id="overview" className="scroll-mt-8">
                        <h2 className="text-xl font-semibold tracking-tight text-foreground">
                            Part 1: Overview &amp; Scope
                        </h2>
                        <p className="mt-3">
                            Write your opening context here—what you handled, who you
                            coordinated with, and why a structured workflow mattered.
                        </p>
                    </section>

                    <section id="workflow" className="scroll-mt-8">
                        <h2 className="text-xl font-semibold tracking-tight text-foreground">
                            Part 2: Reseller Onboarding &amp; Tracking
                        </h2>
                        <p className="mt-3">
                            Document your templates, WhatsApp onboarding flow, and courier
                            coordination. Drop screenshots or tables in between paragraphs
                            using the same bordered <code>figure</code> pattern above.
                        </p>
                    </section>

                    <section id="reporting" className="scroll-mt-8">
                        <h2 className="text-xl font-semibold tracking-tight text-foreground">
                            Part 3: 2026 Annual Sales Report
                        </h2>
                        <p className="mt-3">
                            Summarize how you cleaned the data and designed the first annual
                            report in Canva.
                        </p>
                    </section>

                    <section id="lessons" className="scroll-mt-8">
                        <h2 className="text-xl font-semibold tracking-tight text-foreground">
                            Part 4: Takeaways
                        </h2>
                        <p className="mt-3">
                            Wrap up with what you&apos;d automate or improve next.
                        </p>
                    </section>
                </div>
            </article>
        </div>
    );
}