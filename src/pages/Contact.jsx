import { useState } from "react";
import { Arrow, Github, Linkedin, Mail, Telegram, Whatsapp } from "../components/Icons";
import { profile } from "../data/site";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "WhatsApp", value: profile.phone, href: profile.whatsapp, Icon: Whatsapp },
  { label: "LinkedIn", value: "basem-said", href: profile.linkedin, Icon: Linkedin },
  { label: "GitHub", value: "BasemSaid1", href: profile.github, Icon: Github },
  { label: "Telegram", value: "@basem_said", href: profile.telegram, Icon: Telegram },
];

const field =
  "w-full rounded-lg border border-line bg-navy2 px-3.5 py-2.5 text-sm text-cream outline-none placeholder:text-muted focus:border-accent";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const body = () =>
    `Hi Basem,\n\n${form.message}\n\nFrom ${form.name} (${form.email})`;

  const sendWhatsapp = (e) => {
    e.preventDefault();
    window.open(`${profile.whatsapp}?text=${encodeURIComponent(body())}`, "_blank", "noopener");
    setSent(true);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Message from ${form.name}`,
    )}&body=${encodeURIComponent(body())}`;
    setSent(true);
  };

  return (
    <section className="shell grid gap-12 pb-20 pt-16 md:grid-cols-2 md:pt-20">
      <div data-reveal>
        <h1 className="text-[clamp(2.2rem,5vw,3.4rem)] font-semibold tracking-[-0.03em]">
          Contact<span className="text-accent">.</span>
        </h1>

        <ul className="mt-8 divide-y divide-line border-t border-line">
          {channels.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="flex items-center gap-3 py-3 text-sm"
              >
                <Icon className="h-4 w-4 text-muted" />
                <span className="text-muted">{label}</span>
                <span className="ml-auto text-cream">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={sendWhatsapp} data-reveal style={{ "--d": "120ms" }} className="rounded-2xl border border-line p-5">
        <h2 className="text-lg font-semibold">Send a message</h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input required value={form.name} onChange={update("name")} placeholder="Name" aria-label="Name" className={field} />
          <input required type="email" value={form.email} onChange={update("email")} placeholder="Email" aria-label="Email" className={field} />
        </div>

        <textarea
          required
          rows={5}
          value={form.message}
          onChange={update("message")}
          placeholder="Message"
          aria-label="Message"
          className={`${field} mt-3 resize-none`}
        />

        <div className="mt-4 flex flex-wrap gap-3">
          <button type="submit" className="btn-accent">
            <Whatsapp className="h-4 w-4" />
            WhatsApp
            <Arrow className="h-4 w-4" />
          </button>
          <button type="button" onClick={sendEmail} className="btn-ghost">
            <Mail className="h-4 w-4" />
            Email
          </button>
        </div>

        {sent && <p className="mt-3 text-xs text-muted">Opening WhatsApp or your mail app.</p>}
      </form>
    </section>
  );
}
