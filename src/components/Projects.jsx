import { ArrowUpRight, Home, Terminal } from "lucide-react";
import { GithubIcon } from "./icons/BrandIcons";
import { useReveal } from "../hooks/useReveal";

export default function Projects() {
  const ref = useReveal();

  return (
    <section id="work" className="relative py-28 md:py-36">
      <div className="container-x" ref={ref}>
        <div className="mb-14 md:mb-16 reveal">
          <span className="font-mono text-[12px] tracking-[0.18em] text-accent uppercase">
            Featured Projects
          </span>
          <h2 className="mt-4 text-[34px] md:text-[48px] font-black tracking-tight leading-[1.05] text-balance">
            Things I've built.
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          {/* Project 01 — Mera Basera */}
          <a
            href="https://mera-basera.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal group relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface to-bg-raised p-8 md:p-12 transition-all duration-400 hover:border-accent/40 block"
          >
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,90,31,0.16), transparent 70%)",
              }}
            />
            <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-start">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-[11px] tracking-[0.15em] text-accent uppercase border border-accent/30 rounded-full px-3 py-1">
                    Startup
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.15em] text-faint uppercase">
                    01
                  </span>
                </div>
                <h3 className="text-[28px] md:text-[38px] font-bold tracking-tight text-ink mb-4 flex items-center gap-2">
                  Mera Basera
                  <ArrowUpRight
                    size={24}
                    className="text-muted transition-all duration-300 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </h3>
                <p className="text-[15.5px] md:text-[16.5px] text-muted leading-relaxed max-w-xl mb-8">
                  A student-focused room discovery platform designed to make
                  finding accommodation easier without wasting time travelling
                  from place to place.
                </p>
                <span className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[13.5px] font-semibold text-[#0a0a0a] transition-colors duration-200 group-hover:bg-accent-soft">
                  Visit Project
                  <ArrowUpRight size={14} strokeWidth={2.5} />
                </span>
              </div>

              <div className="hidden md:flex items-center justify-center w-56 h-56 rounded-2xl border border-border-strong bg-bg/60 shrink-0">
                <div className="flex flex-col items-center gap-3 text-accent">
                  <Home size={40} strokeWidth={1.4} />
                  <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    Mera Basera
                  </span>
                </div>
              </div>
            </div>
          </a>

          {/* Project 02 — Sukku */}
          <div
            className="reveal group relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface to-bg-raised p-8 md:p-12"
            data-reveal-delay="140"
          >
            <div
              className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,90,31,0.14), transparent 70%)",
              }}
            />
            <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-start">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-[11px] tracking-[0.15em] text-accent uppercase border border-accent/30 rounded-full px-3 py-1">
                    Cybersecurity • Go
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.15em] text-faint uppercase">
                    02
                  </span>
                </div>
                <h3 className="text-[28px] md:text-[38px] font-bold tracking-tight text-ink mb-4">
                  Sukku
                </h3>
                <p className="text-[15.5px] md:text-[16.5px] text-muted leading-relaxed max-w-xl mb-8">
                  A reconnaissance tool built in Go for security research and
                  information gathering.
                </p>
                <a
                  href="https://github.com/h4ckerstark1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-[13.5px] font-semibold text-ink hover:border-accent/60 hover:text-accent transition-colors duration-200"
                >
                  <GithubIcon size={15} />
                  View on GitHub
                </a>
              </div>

              <div className="hidden md:flex items-center justify-center w-56 h-56 rounded-2xl border border-border-strong bg-bg/80 shrink-0 font-mono text-[12px] text-left p-5 overflow-hidden">
                <div className="w-full">
                  <div className="flex gap-1.5 mb-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-faint/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-faint/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-faint/40" />
                  </div>
                  <div className="flex items-center gap-1.5 text-muted">
                    <Terminal size={12} className="text-accent" />
                    <span>~/sukku</span>
                  </div>
                  <p className="mt-2 text-accent">$ sukku scan --target</p>
                  <p className="text-faint mt-1">gathering intel...</p>
                  <p className="text-muted mt-1">
                    <span className="inline-block w-2 h-3.5 bg-accent/70 align-middle animate-pulse" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
