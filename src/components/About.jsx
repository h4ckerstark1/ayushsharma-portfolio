import { useReveal } from "../hooks/useReveal";
import CountUp from "./CountUp";

const STATS = [
  { value: "01", label: "Startup" },
  { value: "05+", label: "Projects" },
  { value: "∞", label: "Ideas" },
  { value: "24/7", label: "Building" },
];

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="container-x" ref={ref}>
        <div className="grid md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5 reveal">
            <span className="font-mono text-[12px] tracking-[0.18em] text-accent uppercase">
              About
            </span>
            <h2 className="mt-4 text-[34px] md:text-[44px] font-black tracking-tight leading-[1.05] text-balance">
              A little about me.
            </h2>
          </div>

          <div className="md:col-span-7 reveal" data-reveal-delay="120">
            <p className="text-[18px] md:text-[20px] leading-[1.6] text-muted text-balance">
              I'm{" "}
              <span className="text-ink font-medium">Ayush Sharma</span>, a
              developer and founder passionate about building products that
              solve real-world problems. I enjoy exploring technology,
              cybersecurity, and startups — turning ideas into products
              people can actually use.
            </p>

            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-10">
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className="reveal border-l border-border pl-4"
                  data-reveal-delay={200 + i * 90}
                >
                  <div className="font-mono text-[26px] md:text-[30px] font-semibold text-ink">
                    <CountUp value={stat.value} />
                  </div>
                  <div className="mt-1 text-[12.5px] text-faint uppercase tracking-[0.1em]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
