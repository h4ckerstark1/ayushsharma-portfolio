import { useReveal } from "../hooks/useReveal";

const EVENTS = [
  {
    year: "2023",
    title: "Started exploring cybersecurity and development.",
  },
  {
    year: "2026",
    title: "Started building real-world projects.",
  },
  {
    year: "2026",
    title: "Started building Mera Basera.",
  },
  {
    year: "Next",
    title: "Building bigger products.",
  },
];

export default function Journey() {
  const ref = useReveal();

  return (
    <section id="journey" className="relative py-28 md:py-36">
      <div className="container-x" ref={ref}>
        <div className="mb-16 reveal">
          <span className="font-mono text-[12px] tracking-[0.18em] text-accent uppercase">
            Journey
          </span>
          <h2 className="mt-4 text-[34px] md:text-[44px] font-black tracking-tight leading-[1.05] text-balance">
            How this started.
          </h2>
        </div>

        <div className="relative max-w-2xl">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
          <ul className="flex flex-col gap-12">
            {EVENTS.map((event, i) => (
              <li
                key={i}
                className="reveal relative pl-10"
                data-reveal-delay={i * 110}
              >
                <span
                  className={`absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                    event.year === "Next"
                      ? "border-accent bg-accent/20"
                      : "border-accent bg-bg"
                  }`}
                />
                <span className="font-mono text-[13px] tracking-[0.1em] text-accent uppercase">
                  {event.year}
                </span>
                <p className="mt-2 text-[17px] md:text-[19px] text-ink font-medium leading-snug text-balance">
                  {event.title}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
