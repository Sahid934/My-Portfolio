import { profile, stats } from "@/data/profile";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import SpotlightCard from "./SpotlightCard";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead index="01" label="About">
          Code with care, <span className="text-accent">design</span> with empathy.
        </SectionHead>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {profile.about.map((para, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{para}</p>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <SpotlightCard className="h-full p-6">
                  <p className="font-display text-4xl font-bold">
                    <CountUp to={s.value} decimals={s.decimals} suffix={s.suffix} />
                  </p>
                  <p className="label mt-3 !tracking-wider">{s.label}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
