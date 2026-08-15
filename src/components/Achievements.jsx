import { Award, FolderGit2, Rocket, Trophy } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const CATEGORIES = [
  { icon: Award, label: "Certificates" },
  { icon: FolderGit2, label: "Projects" },
  { icon: Rocket, label: "Startup Milestones" },
  { icon: Trophy, label: "Competitions" },
];

export default function Achievements() {
  const ref = useReveal();

  return (
    <section className="relative py-28 md:py-36">
      <div className="container-x" ref={ref}>
        <div className="mb-14 reveal">
          <span className="font-mono text-[12px] tracking-[0.18em] text-accent uppercase">
            Achievements
          </span>
          <h2 className="mt-4 text-[34px] md:text-[44px] font-black tracking-tight leading-[1.05] text-balance">
            Recognition, as it comes.
          </h2>
          <p className="mt-4 text-[15.5px] text-muted max-w-md">
            This space grows as certificates and milestones are added.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map(({ icon: Icon, label }, i) => (
            <div
              key={label}
              className="reveal relative rounded-2xl border border-dashed border-border-strong p-6 h-40 flex flex-col justify-between"
              data-reveal-delay={i * 90}
            >
              <Icon size={20} strokeWidth={1.5} className="text-faint" />
              <div>
                <p className="text-[13.5px] font-medium text-muted">
                  {label}
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.1em] text-faint uppercase">
                  To be added
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
