import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-background text-foreground">
      <Navbar />

      {/* Main Split Hero */}
      <main className="mx-auto w-full max-w-5xl px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[300px_1fr] md:gap-14">
          {/* Left: Square B&W Portrait */}
          <div className="mx-auto w-full max-w-[220px] overflow-hidden rounded-lg border border-border/50 bg-surface sm:max-w-[260px] md:max-w-[300px]">
            <Image
              src="/avatar1.jpg"
              alt="Muhammad Niko Kenara"
              width={600}
              height={600}
              priority
              className="aspect-square w-full object-cover grayscale"
            />
          </div>

          {/* Right: Intro & Bio */}
          <div className="flex flex-col">
            <h1 className="text-center text-3xl font-bold tracking-tight sm:text-4xl md:text-left md:text-5xl">
              Hi, I&apos;m Ken.
            </h1>
            <p className="mt-2 text-center text-base text-foreground/90 sm:text-lg md:text-left">
              Computer Science grad, systems tinkerer, and photographer.
            </p>

            {/* Hairline Divider */}
            <hr className="my-5 border-border" />

            <div className="prose-justify space-y-4 text-[15px] leading-relaxed text-foreground/85">
              <p>
                I graduated with a Bachelor&apos;s in Informatics Engineering (S1
                Teknik Informatika) and focus on Linux systems, networking, and
                lean automation. I enjoy turning low-power hardware into quiet,
                self-hosted infrastructure like headless NAS setups and
                dedicated servers.
              </p>

              <p>
                I also manage merchandise operations, reseller onboarding, and
                reporting for{" "}
                <a
                  href="#links"
                  className="underline decoration-muted underline-offset-4 transition hover:text-foreground hover:decoration-foreground"
                >
                  Morfem
                </a>
                , and hold technical certifications across networking,
                cybersecurity, Python, and Ansible automation.
              </p>

              <p>
                Outside the terminal I{" "}
                <Link
                  href="/photos"
                  className="underline decoration-muted underline-offset-4 transition hover:text-foreground hover:decoration-foreground"
                >
                  take photos
                </Link>{" "}
                with my Canon camera, explore{" "}
                <Link
                  href="/projects"
                  className="underline decoration-muted underline-offset-4 transition hover:text-foreground hover:decoration-foreground"
                >
                  home lab projects
                </Link>
                , and listen to shoegaze and indie rock.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Minimal Centered Footer */}
      <footer className="border-t border-white/15 px-6 pb-8 pt-8 text-center">
        <div className="mb-4 flex items-center justify-center gap-6 text-muted">
          <a
            href="https://www.linkedin.com/in/muhammad-niko-kenara/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/NikoKenara"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="mailto:nikokenara@gmail.com"
            aria-label="Email"
            className="transition hover:text-foreground"
          >
            Email
          </a>
        </div>
        <p className="text-xs text-muted">
          Copyright 2026, Muhammad Niko Kenara
        </p>
      </footer>
    </div>
  );
}