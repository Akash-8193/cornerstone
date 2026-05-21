import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqSection } from "@/components/ui/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { ArrowRight, Target, Eye, TrendingUp, Building, Globe2 } from "lucide-react";

export const Route = createFileRoute("/investment")({
  head: () => ({
    meta: [
      { title: "Investment Advisory — CornerStone Buildcom" },
      { name: "description", content: "Disciplined, research-driven real estate investment advisory across commercial, premium residential, and industrial assets." },
    ],
  }),
  component: InvestmentPage,
});

const points = [
  { icon: TrendingUp, h: "Superior ROI & Performance", t: "Assets selected for stable cash flows, premium appreciation potential, and market leadership resilience." },
  { icon: Building, h: "Institutional Research & Intelligence", t: "Deep market insights and exclusive developer partnerships ensure unparalleled asset quality." },
  { icon: Globe2, h: "Complete Portfolio Lifecycle Strategy", t: "From strategic acquisition to optimized exit planning, comprehensive lifecycle management." },
];

const faqs = [
  { q: "What makes CornerStone Buildcom's investment approach unique?", a: "Disciplined, research-driven selection focusing on ROI potential, tenant strength, market demand, and long-term scalability across premium asset classes." },
  { q: "Do you recommend under-construction projects?", a: "Yes, but only after a comprehensive developer track record, approval, and market viability assessment to protect capital." },
  { q: "What types of returns can investors expect?", a: "Combination of stable rental yields from pre-leased assets plus capital appreciation from strategically located growth properties." },
  { q: "How do you evaluate investment opportunities?", a: "Through rigorous due diligence covering ROI metrics, tenant quality, market dynamics, exit visibility, and portfolio fit." },
  { q: "Can NRIs invest through your advisory?", a: "Absolutely. We specialize in guiding NRIs through compliant, high-performing Indian real estate opportunities with complete support." },
  { q: "What is your typical investment horizon?", a: "5-10 years, balancing immediate income generation with substantial capital appreciation and clear exit strategies." },
  { q: "How does leasing integrate with your investment service?", a: "Leasing is a strategic extension ensuring faster occupancy, higher ROI, and long-term tenant relationships from day one." },
];

function InvestmentPage() {
  return (
    <>
      <PageBanner title="Investment Advisory" breadcrumb="Investment" />

      <section className="container-cs py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-[11px] tracking-[0.3em] uppercase text-gold">Investor-Focused Real Estate Advisory</span>
          <h2 className="text-3xl md:text-5xl font-light mt-3 leading-tight">Premium <span className="text-gradient-gold italic">Investment</span> Advisory</h2>
          <div className="mt-4 h-px w-24 bg-gradient-gold" />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            At CornerStone Buildcom, we help investors grow and protect their capital through a disciplined, research-driven real estate investment approach. Our expertise lies in identifying high-quality <span className="text-foreground">commercial, premium residential, and industrial assets</span> that deliver stable cash flows, capital appreciation, and portfolio resilience.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We strengthen investor portfolios by combining deep market intelligence, rigorous due diligence, and strategic asset selection. Each opportunity is evaluated on ROI potential, tenant strength, market demand, exit visibility, and long-term scalability.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-primary-foreground font-medium shadow-gold hover:scale-105 transition-transform">
            Get Investment Guidance <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="aspect-square rounded-3xl overflow-hidden border border-gold/20 shadow-elegant">
          <img src="https://cornerstonebuildcom.com/wp-content/uploads/2025/12/Investment-2-copy.webp" alt="Investment" className="w-full h-full object-cover" />
        </div>
      </section>

      <section className="py-24 bg-surface/40">
        <div className="container-cs">
          <SectionHeading title={<>The Objective Behind Investment <span className="text-gradient-gold italic">Excellence</span></>} subtitle="Building resilient, performance-driven real estate portfolios through strategic asset allocation and institutional-grade execution." />
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {[
              { icon: Target, label: "Mission", text: "Deliver end-to-end advisory—from investment structuring and risk assessment to leasing strategy and exit planning—ensuring investor funds are deployed efficiently, risks minimized, and returns optimized for consistent income and sustainable growth." },
              { icon: Eye, label: "Vision", text: "To be the premier partner for institutional-grade real estate investments, creating enduring wealth through meticulously curated, high-performing premium assets across India's growth corridors." },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.label} className="relative p-10 rounded-3xl border border-gold/30 bg-surface overflow-hidden">
                  <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gold/10 blur-3xl" />
                  <Icon className="h-10 w-10 text-gold" />
                  <h3 className="mt-5 text-3xl font-light italic text-gradient-gold">{b.label}</h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{b.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-cs py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div className="aspect-[5/4] rounded-3xl overflow-hidden border border-gold/20 shadow-elegant">
          <img src="https://cornerstonebuildcom.com/wp-content/uploads/2025/12/The-Strategic-Imperative-of-Investment-Advisory-copy.webp" alt="Strategic Imperative" className="w-full h-full object-cover" />
        </div>
        <div>
          <SectionHeading center={false} title={<>The Strategic <span className="text-gradient-gold italic">Imperative</span></>} subtitle="Our comprehensive approach ensures every real estate decision aligns with sophisticated financial objectives." />
          <div className="mt-10 space-y-6">
            {points.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} className="flex gap-5">
                  <div className="h-12 w-12 rounded-lg bg-gradient-gold flex items-center justify-center flex-none shadow-gold"><Icon className="h-5 w-5 text-primary-foreground" /></div>
                  <div><h4 className="font-medium text-lg">{p.h}</h4><p className="mt-1.5 text-sm text-muted-foreground">{p.t}</p></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface/40">
        <div className="container-cs grid lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-square rounded-3xl overflow-hidden border border-gold/20 shadow-elegant">
            <img src="https://cornerstonebuildcom.com/wp-content/uploads/2025/12/Office-or-Premium-Residence-Entrance-CSB-1.jpg" alt="Capital Allocators" className="w-full h-full object-cover" />
          </div>
          <div>
            <SectionHeading center={false} tag="Investment Partners" title={<>Elite Capital <span className="text-gradient-gold italic">Allocators</span></>} subtitle="Tailored for discerning investors who demand research-driven decisions and institutional-grade execution." />
            <ul className="mt-8 space-y-3">
              {["Real estate investors and family offices", "HNIs seeking portfolio diversification", "NRIs targeting premium Indian assets"].map((c) => (
                <li key={c} className="flex items-center gap-3 p-4 rounded-xl border border-border bg-surface">
                  <div className="h-2 w-2 rounded-full bg-gradient-gold" />
                  <span className="text-sm">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection items={faqs} />
      <CtaSection />
    </>
  );
}
