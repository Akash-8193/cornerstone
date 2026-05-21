import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqSection } from "@/components/ui/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { ArrowRight, Target, Eye, TrendingUp, Clock, Handshake, Building2, Factory, Warehouse, Store } from "lucide-react";

export const Route = createFileRoute("/leasing")({
  head: () => ({
    meta: [
      { title: "Leasing Advisory — CornerStone Buildcom" },
      { name: "description", content: "Premium leasing solutions for offices, industrial spaces, warehouses, and retail — higher ROI, faster occupancy, lasting relationships." },
    ],
  }),
  component: LeasingPage,
});

const points = [
  { icon: TrendingUp, h: "Superior Yield Optimization", t: "Quality corporate tenants and structured leases maximize rental income and renewal rates." },
  { icon: Clock, h: "Accelerated Occupancy Cycles", t: "Targeted marketing and corporate networks minimize vacancy and downtime." },
  { icon: Handshake, h: "Enduring Corporate Partnerships", t: "Relationship-focused approach creates repeat business and exclusive deal flow." },
];

const categories = [
  { icon: Building2, h: "Corporate Office Leasing", t: "Grade-A spaces for MNCs, IT/ITeS, BFSI, and enterprise headquarters." },
  { icon: Factory, h: "Industrial Leasing", t: "Manufacturing facilities for production and industrial leaders." },
  { icon: Warehouse, h: "Warehouse Leasing", t: "Logistics parks for distribution and supply chain enterprises." },
  { icon: Store, h: "High-Street & Retail Leasing", t: "Prime locations for luxury brands, F&B chains, and flagship formats." },
];

const faqs = [
  { q: "How does leasing enhance investment returns?", a: "Strategic leasing delivers higher ROI through faster occupancy, premium corporate tenants, and long-term rental stability." },
  { q: "What types of tenants do you target?", a: "Corporates, MNCs, established retail brands, and industrial leaders ensuring rental stability and renewal confidence." },
  { q: "Do you handle portfolio leasing for multiple properties?", a: "Yes. Comprehensive portfolio leasing ensures consistent occupancy strategies across office, retail, and industrial holdings." },
  { q: "How quickly can you achieve occupancy?", a: "Targeted marketing and corporate networks typically achieve occupancy within 3-6 months for premium commercial assets." },
  { q: "What leasing services are included?", a: "Tenant sourcing, space planning, commercial negotiations, lease documentation coordination, and relationship management." },
  { q: "Do you discover investment opportunities through leasing?", a: "Yes. Leasing engagements often uncover exclusive off-market investment deals through corporate relationships." },
  { q: "Can you support pan-India leasing mandates?", a: "Primary strength in Delhi-NCR with capabilities for select mandates in other key commercial markets." },
];

function LeasingPage() {
  return (
    <>
      <PageBanner title="Leasing Advisory" breadcrumb="Leasing" />

      <section className="container-cs py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-[11px] tracking-[0.3em] uppercase text-gold">Strategic Leasing Extension</span>
          <h2 className="text-3xl md:text-5xl font-light mt-3 leading-tight">Premium <span className="text-gradient-gold italic">Leasing</span> Advisory</h2>
          <div className="mt-4 h-px w-24 bg-gradient-gold" />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Leasing is offered as a <span className="text-foreground">strategic extension of our investment services</span>. It helps our investors achieve <span className="text-foreground">higher ROI, faster occupancy, long-term tenant relationships</span>, and repeat business opportunities. Through our leasing engagements, we often discover exclusive investment deals and create strong partnerships with corporates, MNCs, and industrial clients.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our services include <span className="text-gold">Corporate Office Leasing, Industrial & Warehouse Leasing, and High-Street & Retail Leasing</span>—delivering seamless occupancy, optimized yields, and enduring tenant partnerships.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-primary-foreground font-medium shadow-gold hover:scale-105 transition-transform">
            Secure Your Tenant <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="aspect-[5/4] rounded-3xl overflow-hidden border border-gold/20 shadow-elegant">
          <img src="https://cornerstonebuildcom.com/wp-content/uploads/2026/02/Premium-Leasing-Categories-copy.webp" alt="Leasing" className="w-full h-full object-cover" />
        </div>
      </section>

      <section className="py-24 bg-surface/40">
        <div className="container-cs">
          <SectionHeading title={<>The Objective Behind Leasing <span className="text-gradient-gold italic">Excellence</span></>} subtitle="Maximizing commercial and industrial asset performance through strategic tenant matching and superior lease structuring." />
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {[
              { icon: Target, label: "Mission", text: "To deliver end-to-end leasing solutions that unlock higher ROI through faster occupancy, quality corporate tenants, and sustainable rental streams for offices, industrial spaces, and retail assets." },
              { icon: Eye, label: "Vision", text: "To be the premier leasing partner for institutional-grade offices, industrial facilities, and premium retail spaces, setting the benchmark for commercial occupancy excellence." },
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
        <div className="aspect-[5/4] rounded-3xl overflow-hidden border border-gold/20 shadow-elegant lg:order-2">
          <img src="https://cornerstonebuildcom.com/wp-content/uploads/2026/02/The-Strategic-Imperative-Leasing-Advisory-copy.webp" alt="Strategic Imperative" className="w-full h-full object-cover" />
        </div>
        <div>
          <SectionHeading center={false} title={<>The Strategic <span className="text-gradient-gold italic">Imperative</span></>} subtitle="Strategic leasing transforms premium commercial and industrial assets into consistent income generators." />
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
        <div className="container-cs">
          <SectionHeading title={<>Premium Leasing <span className="text-gradient-gold italic">Categories</span></>} subtitle="Comprehensive leasing across elite office, industrial, and retail segments, connecting premium assets with institutional-grade corporate occupiers." />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((c, i) => {
              const Icon = c.icon;
              return (
                <div key={i} className="group p-7 rounded-2xl border border-border bg-surface hover:border-gold/50 hover:-translate-y-1 transition-all">
                  <div className="h-12 w-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-5 shadow-gold"><Icon className="h-5 w-5 text-primary-foreground" /></div>
                  <h3 className="font-medium text-lg leading-snug">{c.h}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.t}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection items={faqs} />
      <CtaSection />
    </>
  );
}
