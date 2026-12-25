import { Github, Linkedin, Mail, Whatsapp } from "./Icons";
import { profile } from "../data/site";

const socials = [
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: profile.whatsapp, label: "WhatsApp", Icon: Whatsapp },
  { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col items-center gap-5 py-12 text-center md:py-14">
        <a
          href={`mailto:${profile.email}`}
          className="text-sm text-muted transition-colors hover:text-cream"
        >
          {profile.email}
        </a>

        <ul className="flex items-center gap-2">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:bg-accent hover:text-navy"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            </li>
          ))}
        </ul>

        <p className="text-[10px] uppercase tracking-[0.28em] text-muted">
          {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
