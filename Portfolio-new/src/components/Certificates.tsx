import { AnimatePresence, motion } from "framer-motion";
import { Award, CheckCircle2, Expand, Loader2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { certificates } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import SpotlightCard from "./SpotlightCard";

export default function Certificates() {
  const [preview, setPreview] = useState<string | null>(null);

  // close the preview with Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="certificates" className="section bg-secondary/20">
      <div className="wrap">
        <SectionHead index="05" label="Certificates">
          Proof that I <span className="text-accent">keep learning</span>.
        </SectionHead>

        <div className="grid gap-6 md:grid-cols-2">
          {certificates.map((c, i) => {
            const done = c.status === "Completed";
            return (
              <Reveal key={c.title} delay={i * 0.1}>
                <SpotlightCard className="h-full">
                  {/* top strip: certificate image if we have one, otherwise a seal */}
                  <div className="relative border-b border-border bg-secondary/40">
                    {c.image ? (
                      <button
                        onClick={() => setPreview(c.image)}
                        className="group/img relative block aspect-[16/10] w-full overflow-hidden"
                        aria-label={`View ${c.title} certificate`}
                      >
                        <img src={c.image} alt={`${c.title} certificate`} className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-105" />
                        <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/80 backdrop-blur">
                          <Expand className="h-4 w-4" />
                        </span>
                      </button>
                    ) : (
                      <div className="relative grid aspect-[16/7] place-items-center overflow-hidden">
                        <div className="dot-grid absolute inset-0 opacity-70" />
                        <motion.div
                          animate={{ rotate: [0, 6, -6, 0] }}
                          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                          className="relative grid h-20 w-20 place-items-center rounded-full border-2 border-accent/60 bg-background"
                        >
                          <Award className="h-9 w-9 text-accent" />
                        </motion.div>
                      </div>
                    )}
                  </div>

                  <div className="p-7">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className={`chip gap-1.5 ${done ? "" : "border-accent/50 text-accent"}`}>
                        {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                        {c.status}
                      </span>
                      <span className="label !tracking-wider">{c.period}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight">{c.title}</h3>
                    <p className="mt-1 text-foreground/80">{c.issuer}</p>

                    <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                      {c.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span className="mt-2 h-1 w-3 shrink-0 rounded-full bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-[80] grid place-items-center bg-background/90 p-4 backdrop-blur-md"
          >
            <button className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-secondary" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              src={preview}
              alt="Certificate"
              className="max-h-[88vh] max-w-full rounded-2xl border border-border"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
