import { Rocket, Code2, ShieldCheck, Puzzle } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const ITEMS = [
  {
    icon: Rocket,
    title: "Startup Building",
    desc: "Turning ideas into real products and businesses.",
  },
  {
    icon: Code2,
    title: "Development",
    desc: "Building modern websites, tools and digital products.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    desc: "Exploring security, reconnaissance and ethical hacking.",
  },
  {
    icon: Puzzle,
    title: "Problem Solving",
    desc: "Finding real-world problems and creating practical solutions.",
  },
];

export default function WhatIDo() {
  const ref = useReveal();

  return (
    <section className="relative py-16 md:py-20">
      <div className="container-x" ref={ref}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ITEMS.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="reveal group relative rounded-2xl border border-border bg-surface/40 p-6 transition-all duration-300 hover:border-accent/40 hover:-translate-y-1 hover:bg-surface"
              data-reveal-delay={i * 90}
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "radial-gradient(180px circle at 30% 0%, rgba(255,90,31,0.10), transparent 70%)",
                }}
              />
              <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-border-strong text-accent mb-5 transition-colors duration-300 group-hover:border-accent/50">
                <Icon size={18} strokeWidth={1.75} />
              </div>
              <h3 className="relative text-[16px] font-semibold text-ink mb-2">
                {title}
              </h3>
              <p className="relative text-[14px] text-muted leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
