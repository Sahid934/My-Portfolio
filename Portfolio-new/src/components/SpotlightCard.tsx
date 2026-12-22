import { MouseEvent, ReactNode, useRef } from "react";

type Props = { children: ReactNode; className?: string };

// soft glow that follows the cursor inside the card
export default function SpotlightCard({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    ref.current.style.setProperty("--mx", `${e.clientX - box.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <div ref={ref} onMouseMove={onMove} className={`group card ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), hsl(var(--accent) / 0.14), transparent 70%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
