import { useReveal } from "../hooks/useReveal";

const TECH = [
  "Go",
  "JavaScript",
  "HTML",
  "CSS",
  "Git",
  "GitHub",
  "Linux",
  "Termux",
  "Cybersecurity",
  "Reconnaissance",
];

export default function TechStack() {
  const ref = useReveal();
  const loop = [...TECH, ...TECH];

  return (
    <section id="skills" className="relative py-28 md:py-32">
      <div className="container-x mb-14 reveal" ref={ref}>
        <span className="font-mono text-[12px] tracking-[0.18em] text-accent uppercase">
          Stack
        </span>
        <h2 className="mt-4 text-[34px] md:text-[44px] font-black tracking-tight leading-[1.05] text-balance">
          Tools I work with.
        </h2>
      </div>

      <div className="relative overflow-hidden py-2">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
          style={{
            background:
              "linear-gradient(to right, var(--color-bg), transparent)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
          style={{
            background:
              "linear-gradient(to left, var(--color-bg), transparent)",
          }}
        />
        <div className="flex gap-4 marquee-track w-max">
          {loop.map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex items-center gap-2 shrink-0 rounded-full border border-border bg-surface/50 px-5 py-2.5 font-mono text-[13.5px] text-muted whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
              {tech}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee-scroll 32s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>
    </section>
  );
}
