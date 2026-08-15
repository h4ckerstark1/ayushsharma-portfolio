import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import profilePhoto from "../assets/profile.png";

const NAME = "AYUSH SHARMA";

export default function Hero() {
  const [ready, setReady] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 120);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const handle = (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--mx", `${x}%`);
      el.style.setProperty("--my", `${y}%`);
    };
    window.addEventListener("pointermove", handle);
    return () => window.removeEventListener("pointermove", handle);
  }, []);

  const scrollTo = (href) => (e) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      ref={wrapRef}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-24 pb-16"
      style={{ "--mx": "50%", "--my": "40%" }}
    >
      {/* Ambient signature layer: dot-grid + slow radial sweep + scanline */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at var(--mx) var(--my), black 0%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at var(--mx) var(--my), black 0%, transparent 75%)",
            transition: "mask-position 0.1s linear",
          }}
        />
        <div
          className="absolute -top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,90,31,0.16) 0%, rgba(255,90,31,0.05) 35%, transparent 70%)",
          }}
        />
        <div className="scanline absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </div>

      <div className="container-x relative z-10">
        <div
          className={`inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 backdrop-blur px-4 py-1.5 mb-8 transition-all duration-700 ${
            ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <span className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
            Founder <span className="text-accent">•</span> Developer{" "}
            <span className="text-accent">•</span> Cybersecurity
          </span>
        </div>

        <div className="flex items-center justify-between gap-8 mb-6">
          <h1
            className="font-sans font-black leading-[0.92] tracking-tight text-[15vw] sm:text-[68px] md:text-[92px] lg:text-[108px] text-ink text-balance"
            aria-label={NAME}
          >
            {NAME.split(" ").map((word, wi) => (
              <span key={wi} className="block overflow-hidden">
                <span
                  className="block transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transitionDelay: `${wi * 120}ms`,
                    transform: ready ? "translateY(0%)" : "translateY(105%)",
                  }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <div
            className={`hidden md:block shrink-0 transition-all duration-700 delay-200 ${
              ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            <img
              src={profilePhoto}
              alt="Ayush Sharma"
              className="w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] rounded-full object-cover border border-border-strong"
            />
          </div>
        </div>

        <p
          className={`max-w-xl text-[17px] md:text-[19px] text-muted leading-relaxed mb-10 transition-all duration-700 delay-300 ${
            ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          Building products, exploring technology, and solving real-world
          problems.
        </p>

        <div
          className={`flex flex-wrap items-center gap-4 mb-16 transition-all duration-700 delay-500 ${
            ready ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <a
            href="#work"
            onClick={scrollTo("#work")}
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[14px] font-semibold text-[#0a0a0a] hover:bg-accent-soft transition-all duration-200 hover:gap-3"
          >
            View My Work
            <ArrowRight
              size={16}
              strokeWidth={2.5}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#contact"
            onClick={scrollTo("#contact")}
            className="group inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3.5 text-[14px] font-semibold text-ink hover:border-accent/60 hover:text-accent transition-colors duration-200"
          >
            Let's Connect
            <ArrowUpRight
              size={16}
              strokeWidth={2.5}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        <div
          className={`flex items-center gap-2 transition-opacity duration-700 delay-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          <span className="font-mono text-[12.5px] text-muted tracking-wide">
            Currently building
          </span>
        </div>
      </div>

      <style>{`
        @keyframes scan-move {
          0% { top: 8%; opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.7; }
          100% { top: 92%; opacity: 0; }
        }
        .scanline {
          animation: scan-move 7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .scanline { display: none; }
        }
      `}</style>
    </section>
  );
}
