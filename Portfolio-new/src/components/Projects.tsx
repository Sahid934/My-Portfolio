import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import SpotlightCard from "./SpotlightCard";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead index="03" label="Projects">
          Things I've <span className="text-accent">built</span> so far.
        </SectionHead>

        <div className="space-y-6">
          {projects.map((p, i) => (
            <Reveal key={p.title}>
              <SpotlightCard className="p-7 md:p-10">
                <div className="grid gap-8 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-12">
                  <span className="font-display text-6xl font-extrabold text-foreground/10 md:text-8xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="chip">{p.type}</span>
                      <span className="label !tracking-wider">{p.period}</span>
                    </div>
                    <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">{p.title}</h3>
                    <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{p.description}</p>

                    <ul className="mt-6 space-y-2 text-muted-foreground">
                      {p.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 md:flex-col">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" className="btn-ghost">
                        <Github className="h-4 w-4" /> Code
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="btn-solid">
                        Live <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a href="https://github.com/Sahid934" target="_blank" rel="noreferrer" className="btn-ghost">
            <Github className="h-4 w-4" /> More on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}
