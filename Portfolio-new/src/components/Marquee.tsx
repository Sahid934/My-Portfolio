import { marquee } from "@/data/profile";

export default function Marquee() {
  // list is doubled so the loop looks seamless
  const items = [...marquee, ...marquee];

  return (
    <div className="marquee overflow-hidden border-y border-border bg-secondary/30 py-5">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-bold text-foreground/70">
            {item}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
