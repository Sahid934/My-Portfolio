import Reveal from "./Reveal";
import { ReactNode } from "react";

type Props = { index: string; label: string; children: ReactNode };

export default function SectionHead({ index, label, children }: Props) {
  return (
    <div className="mb-14 md:mb-20">
      <Reveal>
        <p className="label mb-5">
          <span className="text-accent">{index}</span> / {label}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="h2 max-w-3xl">{children}</h2>
      </Reveal>
    </div>
  );
}
