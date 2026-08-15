import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./icons/BrandIcons";
import { useReveal } from "../hooks/useReveal";

const SOCIALS = [
  {
    label: "GitHub",
    handle: "@h4ckerstark1",
    href: "https://github.com/h4ckerstark1",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    handle: "Ayush Sharma",
    href: "https://www.linkedin.com/in/ayush-sharma-hackerstark1-5b4216360",
    icon: LinkedinIcon,
  },
  {
    label: "Instagram",
    handle: "@h4ckerstark1",
    href: "https://www.instagram.com/h4ckerstark1/",
    icon: InstagramIcon,
  },
  {
    label: "Email",
    handle: "hackerteam376@gmail.com",
    href: "mailto:hackerteam376@gmail.com",
    icon: Mail,
  },
];

export default function Contact() {
  const ref = useReveal();

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 20%, rgba(255,90,31,0.12), transparent 70%)",
        }}
      />
      <div className="container-x relative" ref={ref}>
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <h2 className="text-[38px] sm:text-[52px] md:text-[64px] font-black tracking-tight leading-[1.02] text-balance">
            Have an idea?
            <br />
            <span className="text-accent">Let's build it.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 max-w-2xl mx-auto gap-4">
          {SOCIALS.map(({ label, handle, href, icon: Icon }, i) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="reveal group flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/40 px-6 py-5 transition-all duration-300 hover:border-accent/40 hover:bg-surface"
              data-reveal-delay={i * 80}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-strong text-accent shrink-0">
                  <Icon size={17} strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[14.5px] font-semibold text-ink">
                    {label}
                  </p>
                  <p className="text-[12.5px] text-muted truncate max-w-[180px]">
                    {handle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-faint transition-all duration-300 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
