import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection({ items, tag = "Essential Insights" }: { items: { q: string; a: string }[]; tag?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container-cs py-24">
      <SectionHeading tag={tag} title={<>Frequently <span className="text-gradient-gold italic">Asked</span></>} />
      <div className="mt-12 max-w-3xl mx-auto space-y-3">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className={`rounded-2xl border transition-all ${isOpen ? "border-gold/50 bg-surface" : "border-border bg-surface/60"}`}>
              <button onClick={() => setOpen(isOpen ? null : i)} className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left">
                <span className="font-medium text-base">{it.q}</span>
                <span className="h-8 w-8 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold flex-none">
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              {isOpen && <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{it.a}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
