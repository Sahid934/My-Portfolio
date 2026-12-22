import { motion } from "framer-motion";
import { ArrowDownRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { useTypewriter } from "@/hooks/useTypewriter";
import Magnetic from "./Magnetic";

// headline is split so each word can animate in on its own
const floaters = [
  { label: "React.js", pos: "-left-6 top-10" },
  { label: "Node.js", pos: "-right-5 top-24" },
  { label: "MongoDB", pos: "-left-8 bottom-24" },
  { label: "Express", pos: "-right-6 bottom-12" },
];

const headline = ["I", "build", "web", "things", "that", "feel", "good", "to", "use."];

export default function Hero() {
  const role = useTypewriter(profile.roles);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-32">
      <div className="dot-grid absolute inset-0 -z-10" />
      <motion.div
        aria-hidden
        className="absolute -right-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-accent/15 blur-[120px]"
        animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="chip mb-8 gap-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.status}
          </motion.div>

          <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {headline.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className={`inline-block ${word === "good" ? "text-accent" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-8 font-mono text-base text-muted-foreground sm:text-lg"
          >
            <span className="text-accent">&gt;</span> {profile.name} ·{" "}
            <span className="caret text-foreground">{role}</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a href="#projects" className="btn-solid">
                See my work <ArrowDownRight className="h-4 w-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.resume} download className="btn-ghost">
                <Download className="h-4 w-4" /> Resume
              </a>
            </Magnetic>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-secondary">
                <Github className="h-5 w-5" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-secondary">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* photo with a few floating stack chips around it */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[340px] lg:max-w-[400px]"
        >
          <div className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-accent/60 via-transparent to-accent/20 blur-sm" />
          <div className="card relative aspect-[4/5] rounded-[2rem] border-accent/30">
            <img
              src={profile.photo}
              alt={`${profile.name}, MERN stack developer`}
              className="h-full w-full object-cover object-top"
              fetchPriority="high"
            />
          </div>

          {floaters.map((f, i) => (
            <motion.span
              key={f.label}
              className={`chip absolute bg-background/90 shadow-lg backdrop-blur ${f.pos}`}
              animate={{ y: [0, i % 2 ? 8 : -8, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="mr-2 h-2 w-2 rounded-full bg-accent" />
              {f.label}
            </motion.span>
          ))}

          <p className="mt-6 flex items-center justify-center gap-2 font-mono text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" /> {profile.location} · B.Tech CSE '26
          </p>
        </motion.div>
      </div>
    </section>
  );
}
