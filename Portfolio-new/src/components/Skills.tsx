import { motion } from "framer-motion";
import { mern, skills } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import SpotlightCard from "./SpotlightCard";

export default function Skills() {
  return (
    <section id="skills" className="section bg-secondary/20">
      <div className="wrap">
        <SectionHead index="02" label="Skills">
          Built on the <span className="text-accent">MERN</span> stack.
        </SectionHead>

        {/* the four MERN pillars */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {mern.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <SpotlightCard className="h-full p-6">
                <span className="font-display text-7xl font-extrabold leading-none text-accent">{m.letter}</span>
                <h3 className="mt-5 font-display text-xl font-bold">{m.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{m.note}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08}>
              <SpotlightCard className="h-full p-7">
                <div className="mb-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold">{group.title}</h3>
                  <span className="label !tracking-wider">{group.note}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, j) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + j * 0.05, type: "spring", stiffness: 300, damping: 20 }}
                      whileHover={{ y: -3 }}
                      className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
