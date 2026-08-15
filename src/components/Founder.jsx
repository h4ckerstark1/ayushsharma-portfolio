import { Home } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

export default function Founder() {
  const ref = useReveal();

  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 15% 50%, rgba(255,90,31,0.10), transparent 70%)",
        }}
      />
      <div className="container-x relative" ref={ref}>
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 reveal">
            <h2 className="text-[32px] sm:text-[42px] md:text-[52px] font-black tracking-tight leading-[1.08] text-balance">
              I don't just learn technology.
              <br />
              <span className="text-accent">I build with it.</span>
            </h2>

            <div className="mt-10 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              <span className="font-mono text-[12.5px] tracking-[0.14em] text-muted uppercase">
                Founder — Mera Basera
              </span>
            </div>

            <p className="mt-5 text-[16.5px] md:text-[18px] text-muted leading-relaxed max-w-xl text-balance">
              Mera Basera is a student-focused platform built to simplify the
              process of finding rooms and accommodation around colleges.
            </p>
          </div>

          <div
            className="md:col-span-5 reveal flex justify-center"
            data-reveal-delay="150"
          >
            <div className="relative w-full max-w-xs aspect-square rounded-3xl border border-border-strong bg-surface/60 backdrop-blur flex items-center justify-center">
              <div className="absolute inset-4 rounded-2xl border border-dashed border-border" />
              <div className="flex flex-col items-center gap-4 text-accent">
                <Home size={52} strokeWidth={1.3} />
                <span className="font-mono text-[13px] tracking-[0.1em] text-ink">
                  Mera Basera
                </span>
                <span className="font-mono text-[10.5px] tracking-[0.14em] text-faint uppercase">
                  Find your basera
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
