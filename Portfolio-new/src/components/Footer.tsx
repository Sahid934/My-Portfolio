import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="wrap flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, Tailwind and Framer Motion.</p>
        <a href="#top" className="transition-colors hover:text-accent">Back to top ↑</a>
      </div>
    </footer>
  );
}
