import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

// big blurred light that trails the mouse. hidden on touch devices
export default function CursorGlow() {
  const x = useSpring(useMotionValue(-400), { stiffness: 80, damping: 20 });
  const y = useSpring(useMotionValue(-400), { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX - 250);
      y.set(e.clientY - 250);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[500px] w-[500px] rounded-full bg-accent/10 blur-[110px] md:block"
    />
  );
}
