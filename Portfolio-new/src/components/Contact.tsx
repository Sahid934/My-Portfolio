import { Check, Copy, Github, Linkedin, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: Github, label: "GitHub", value: "Sahid934", href: profile.github },
    { icon: Linkedin, label: "LinkedIn", value: "sahid-alam", href: profile.linkedin },
  ];

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Reveal>
          <p className="label mb-5">
            <span className="text-accent">06</span> / Contact
          </p>
          <h2 className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl md:text-8xl">
            Got a role or an idea?
            <br />
            <span className="text-accent">Let's talk.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">
            I'm looking for a MERN / Frontend Developer role. If you're hiring, or just want to build
            something together, my inbox is open.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Magnetic>
              <button onClick={copyEmail} className="btn-solid">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : profile.email}
              </button>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${profile.email}`} className="btn-ghost">
                <Mail className="h-4 w-4" /> Send an email
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group bg-card p-6 transition-colors hover:bg-secondary"
            >
              <l.icon className="mb-8 h-5 w-5 text-muted-foreground transition-colors group-hover:text-accent" />
              <p className="label !tracking-wider">{l.label}</p>
              <p className="mt-1 truncate font-medium">{l.value}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
