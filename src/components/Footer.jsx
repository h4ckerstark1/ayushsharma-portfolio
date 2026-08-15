import { Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./icons/BrandIcons";

const LINKS = [
  { label: "GitHub", href: "https://github.com/h4ckerstark1", icon: GithubIcon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ayush-sharma-hackerstark1-5b4216360",
    icon: LinkedinIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/h4ckerstark1/",
    icon: InstagramIcon,
  },
  { label: "Email", href: "mailto:hackerteam376@gmail.com", icon: Mail },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border py-10">
      <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-1 order-2 sm:order-1">
          <span className="font-mono text-[12.5px] text-muted">
            © 2026 Ayush Sharma
          </span>
          <span className="text-[11.5px] text-faint">
            Built with curiosity &amp; code.
          </span>
        </div>

        <div className="flex items-center gap-2 order-1 sm:order-2">
          {LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted hover:text-accent hover:border-accent/40 transition-colors duration-200"
            >
              <Icon size={15} strokeWidth={1.75} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
