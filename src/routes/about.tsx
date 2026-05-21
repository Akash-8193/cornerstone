import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqSection } from "@/components/ui/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { Target, Eye, Briefcase, Layers, FileCheck, Wallet, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — CornerStone Buildcom" },
      { name: "description", content: "Founded in 2012, CornerStone Buildcom is a specialized Real Estate Investment Advisory firm driven by experience, integrity, and results." },
    ],
  }),
  component: AboutPage,
});

const services = [
  { icon: Briefcase, h: "Strategic Investment Advisory", t: "Curated commercial, premium residential, and industrial assets delivering stable cash flows and capital appreciation for resilient portfolios." },
  { icon: Layers, h: "Integrated Leasing Solutions", t: "Corporate office, industrial, warehouse, and retail leasing achieving higher ROI, faster occupancy, and enduring tenant partnerships." },
  { icon: FileCheck, h: "Comprehensive Due Diligence", t: "Title verification, technical audits, compliance checks, and licensing support ensure legally clear, technically sound investments." },
  { icon: Wallet, h: "Smart Capital Advisory", t: "Funding solutions from loans and LRD to PE/VC connections, securing optimal capital for real estate and business growth." },
];

const stakeholders = [
  { h: "Real Estate Investors", t: "Portfolio builders seeking stable yields and appreciation" },
  { h: "Developers & Project Owners", t: "Capital and compliance partners for growth" },
  { h: "Corporate Occupiers", t: "Strategic space solutions for enterprise expansion" },
  { h: "Retail Chains & F&B Brands", t: "Prime high-street and mall locations" },
  { h: "Industrial & Logistics", t: "Manufacturing and warehousing facilities" },
  { h: "Startups Seeking VC/PE", t: "Growth capital and investor connections" },
  { h: "NRIs", t: "Compliant, investment-friendly Indian real estate opportunities" },
];

const why = [
  { h: "Investor-Focused, ROI-Driven Approach", t: "Every engagement is designed around stable cash flows, capital appreciation, and portfolio resilience, not just one-off transactions." },
  { h: "Rigorous Due Diligence & Compliance", t: "Title verification, document audits, compliance checks, physical site inspections, and financial evaluations ensure every asset is legally clear and financially viable." },
  { h: "Strong Networks, Trusted Market Access", t: "Leveraging strong financial and industry networks to deliver exclusive investment and leasing opportunities trusted by leading investors and institutions." },
  { h: "Curated, High-Quality Assets", t: "Access to pre-leased, income-generating, and future-growth assets across commercial, premium residential, industrial, and warehousing in prime locations." },
  { h: "Integrated Leasing Advantage", t: "Strategic leasing services across offices, industrial, warehouses, high-street retail, and premium residences for higher ROI and long-term tenant relationships." },
  { h: "End-to-End Support", t: "From investment strategy and risk assessment to licensing, leasing, and funding closure, clients get a single, accountable partner throughout the lifecycle." },
];

const faqs = [
  { q: "What makes CornerStone Buildcom different?", a: "Investor-first approach combining 18+ years expertise, rigorous due diligence, integrated leasing, and comprehensive capital support beyond transactions." },
  { q: "Which markets do you specialize in?", a: "Primary focus on Noida, Delhi NCR with strong capabilities across India's premium commercial and industrial corridors." },
  { q: "Do you support NRI investments?", a: "Yes. Complete guidance on compliant structures, documentation, financing, and portfolio management for overseas investors." },
  { q: "How does your due diligence process work?", a: "Comprehensive title verification, technical audits, compliance checks, site inspections, and financial evaluation ensuring risk-free decisions." },
  { q: "Can leasing improve investment returns?", a: "Absolutely. Strategic leasing delivers higher ROI through faster occupancy, quality tenants, and long-term rental stability." },
  { q: "What funding solutions do you offer?", a: "Commercial loans, LRD, working capital, industrial financing, PE/VC connections, and loan restructuring through extensive networks." },
  { q: "What's your typical client profile?", a: "Serious investors, developers, corporates, retail brands, industrial players, startups, and NRIs seeking institutional-grade real estate solutions." },
];

function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" />

      <section className="container-cs py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-gold/20 shadow-elegant">
          <img src="https://cornerstonebuildcom.com/wp-content/uploads/2025/09/Crafting-Icons_Building-Legacies-1-copy.webp" alt="About CornerStone Buildcom" className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-3xl md:text-5xl font-light leading-tight">About <span className="text-gradient-gold italic">CornerStone Buildcom</span></h2>
          <div className="mt-4 h-px w-24 bg-gradient-gold" />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Founded in 2012, CornerStone Buildcom is a specialized Real Estate Investment Advisory firm driven by experience, integrity, and results. We help investors, corporates, and developers build, protect, and grow their portfolios through high-quality commercial, industrial, and premium residential assets.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            With over <span className="text-foreground">18 years of deep real estate expertise</span>, our founder brings unmatched market understanding, strong developer networks, and a clear vision—to make complex investment decisions simple, transparent, and profitable.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We combine <span className="text-gold">strategic advisory, due diligence, leasing, and financial support</span> under one roof, offering clients a truly end-to-end experience in real estate investment.
          </p>
        </div>
      </section>

      {/* Philosophy + stats */}
      <section className="py-24 bg-surface/40">
        <div className="container-cs grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading center={false} title={<>Our <span className="text-gradient-gold italic">Philosophy</span></>} />
            <p className="mt-6 text-muted-foreground leading-relaxed">
              At CornerStone Buildcom, every recommendation begins with clarity, trust, and strategy. Our goal is to deliver not just properties, but long-term, performing assets that create consistent growth.
            </p>
            <ul className="mt-6 space-y-3">
              {["Genuine market insight and transparency", "Sound financial and compliance guidance", "Partnerships that prioritize client success"].map((x) => (
                <li key={x} className="flex items-start gap-3 text-sm"><CheckCircle2 className="h-5 w-5 text-gold flex-none mt-0.5" />{x}</li>
              ))}
            </ul>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { n: "200+", l: "Projects Delivered" },
                { n: "150+", l: "IT/MNC Clients" },
                { n: "500+", l: "Commercial Spaces" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-xl p-4 text-center">
                  <div className="text-3xl font-light text-gradient-gold">{s.n}</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="aspect-square rounded-3xl overflow-hidden border border-gold/20 shadow-elegant">
            <img src="https://cornerstonebuildcom.com/wp-content/uploads/2025/09/Image-4-copy.webp" alt="Philosophy" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="container-cs py-24">
        <SectionHeading title={<>Core Advisory <span className="text-gradient-gold italic">Services</span></>} subtitle="End-to-end real estate solutions spanning investment, leasing, compliance, and capital support." />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="group p-7 rounded-2xl border border-border bg-surface hover:border-gold/50 hover:-translate-y-1 transition-all">
                <div className="h-12 w-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-5 shadow-gold">
                  <Icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-medium text-lg leading-snug">{s.h}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.t}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission Vision */}
      <section className="py-24 bg-surface/40">
        <div className="container-cs">
          <SectionHeading tag="Strategic Direction" title={<>The Objective Behind Our <span className="text-gradient-gold italic">Excellence</span></>} subtitle="Empowering investors with premium real estate solutions through disciplined advisory, risk mitigation, and capital optimization." />
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {[
              { icon: Target, label: "Mission", text: "To deliver end-to-end real estate advisory—from strategic investments and leasing to comprehensive due diligence and smart capital structuring—ensuring superior ROI, compliance, and sustainable portfolio growth." },
              { icon: Eye, label: "Vision", text: "To be India's premier real estate investment partner, renowned for institutional-grade advisory, powerful networks, and consistent value creation across commercial, residential, and industrial assets." },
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

      {/* Stakeholders */}
      <section className="container-cs py-24">
        <SectionHeading tag="Strategic Partnerships" title={<>Our Valued <span className="text-gradient-gold italic">Stakeholders</span></>} subtitle="Specialized advisory for sophisticated clients across the real estate and business ecosystem seeking premium execution." />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {stakeholders.map((s, i) => (
            <div key={i} className="p-6 rounded-2xl glass hover:border-gold/40 transition-all">
              <div className="h-10 w-10 rounded-full bg-gold/10 border border-gold/30 text-gold flex items-center justify-center text-sm font-light">0{i + 1}</div>
              <h4 className="mt-4 font-medium">{s.h}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{s.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="py-24 bg-surface/40">
        <div className="container-cs">
          <SectionHeading tag="Investor-First Advisory" title={<>Why Clients Choose <span className="text-gradient-gold italic">CornerStone</span></>} subtitle="An approach that is disciplined and research-driven, combining deep market intelligence, curated asset selection, and strong relationships with reputed developers." />
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {why.map((w, i) => (
              <div key={i} className="flex gap-5 p-6 rounded-2xl border border-border bg-surface hover:border-gold/40 transition-all">
                <div className="h-12 w-12 rounded-full border border-gold/40 bg-gold/5 flex items-center justify-center text-gold font-light flex-none">0{i + 1}</div>
                <div>
                  <h4 className="font-medium">{w.h}</h4>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{w.t}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={faqs} />
      <CtaSection />
    </>
  );
}
