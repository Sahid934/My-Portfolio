import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { journey } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const height = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="journey" className="section bg-secondary/20">
      <div className="wrap">
        <SectionHead index="04" label="Journey">
          My <span className="text-accent">education</span> and training.
        </SectionHead>

        <div ref={ref} className="relative ml-3 border-l border-border pl-8 md:ml-0 md:pl-12">
          {/* the accent line grows as you scroll */}
          <motion.div
            style={{ scaleY: height }}
            className="absolute -left-px top-0 h-full w-px origin-top bg-accent"
          />

          {journey.map((item, i) => (
            <Reveal key={item.title} delay={0.05}>
              <div className={`relative ${i !== journey.length - 1 ? "pb-12" : ""}`}>
                <span className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-2 border-accent bg-background md:-left-[57px]" />
                <div className="mb-2 flex flex-wrap items-center gap-3">
                  <span className="chip">{item.kind}</span>
                  <span className="label !tracking-wider">{item.period}</span>
                </div>
                <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                <p className="mt-1 text-foreground/80">{item.place}</p>
                <p className="mt-2 max-w-2xl text-muted-foreground">{item.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
