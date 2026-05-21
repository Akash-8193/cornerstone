import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { HeroScene } from "@/components/three/HeroScene";

export function PageBanner({ title, breadcrumb }: { title: string; breadcrumb?: string }) {
  return (
    <section className="relative overflow-hidden min-h-[42vh] flex items-center bg-gradient-dark border-b border-border/40">
      <div className="absolute inset-0 opacity-100">
        <HeroScene />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-background/10 to-transparent pointer-events-none" />
      <div className="container-cs relative z-10 py-20">
        <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
          <Link to="/" className="hover:text-gold">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gold">{breadcrumb || title}</span>
        </nav>
        <h1 className="text-5xl md:text-7xl font-light leading-tight">
          {title.split(" ").map((w, i, arr) => (i === arr.length - 1 ? <span key={i} className="text-gradient-gold italic"> {w}</span> : ` ${w}`))}
        </h1>
        <div className="mt-6 h-px w-24 bg-gradient-gold" />
      </div>
    </section>
  );
}
