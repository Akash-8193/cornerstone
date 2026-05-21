import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqSection } from "@/components/ui/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { ArrowRight, Target, Eye, Coins, Zap, Layers } from "lucide-react";

export const Route = createFileRoute("/fund-support")({
  head: () => ({
    meta: [
      { title: "Fund Support & Capital Advisory — CornerStone Buildcom" },
      { name: "description", content: "End-to-end capital advisory: loans, LRD, PE/VC connections through extensive networks of banks, NBFCs, HNIs and investors." },
    ],
  }),
  component: FundSupportPage,
});

const points = [
  { icon: Layers, h: "Optimized Capital Structure", t: "Tailored funding mixes balance cost, tenure, and business cash flow requirements." },
  { icon: Zap, h: "Accelerated Funding Access", t: "Streamlined processes with banks, NBFCs, and institutional investors for faster closure." },
  { icon: Coins, h: "Comprehensive Financial Solutions", t: "From loans and LRD to equity funding and restructuring support." },
];

const clientTypes = [
  "Real estate investors",
  "Developers & project owners",
  "Retail chains & F&B brands",
  "Industrial & logistics companies",
  "Startups seeking VC/PE funding",
  "NRIs looking for investment-friendly assets",
];

const faqs = [
  { q: "What types of funding do you support?", a: "Commercial property loans, LRD, working capital, industrial financing, PE/VC funding, loan restructuring, and NRI investment solutions." },
  { q: "Do you guarantee funding approvals?", a: "No advisory guarantees approvals, but our structuring, documentation support, and lender relationships significantly improve success rates and terms." },
  { q: "What is Lease Rental Discounting (LRD)?", a: "Converting future rental income into immediate working capital through loans against stable lease agreements, ideal for income-generating properties." },
  { q: "Can you help with private equity and venture capital?", a: "Yes. We connect qualified businesses with HNIs, Ultra-HNIs, PE funds, VC funds, and strategic investors through our established networks." },
  { q: "How do you support NRI financing needs?", a: "Specialized guidance on RBI-compliant structures, documentation, LRD, and investment-friendly financing solutions for overseas investors." },
  { q: "What makes your fund support different?", a: "End-to-end advisory combining capital strategy, lender coordination, investor introductions, and deal closure support rather than transaction-only facilitation." },
  { q: "Do you handle loan restructuring and refinancing?", a: "Yes. Support for optimizing existing debt structures, refinancing at better rates, and improving overall capital efficiency for portfolio health." },
];

function FundSupportPage() {
  return (
    <>
      <PageBanner title="Fund Support" breadcrumb="Fund Support" />

      <section className="container-cs py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-[11px] tracking-[0.3em] uppercase text-gold">Smart Capital Solutions</span>
          <h2 className="text-3xl md:text-5xl font-light mt-3 leading-tight">Capital & <span className="text-gradient-gold italic">Fund Support</span> Services</h2>
          <div className="mt-4 h-px w-24 bg-gradient-gold" />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            At CornerStone Buildcom, we go <span className="text-foreground">beyond real estate advisory</span>—we help our clients secure the <span className="text-foreground">right capital at the right time</span>. From corporate funding to private equity support, we offer end-to-end solutions that simplify your financial decision-making.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our comprehensive fund support covers <span className="text-gold">Investment & Capital Advisory, Loan Facilitation & Bank Coordination, and Private Equity/Venture Capital connections</span> through our extensive network of Banks, NBFCs, PE Funds, VC Funds, HNIs, Ultra-HNIs, and NRI Investors.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-primary-foreground font-medium shadow-gold hover:scale-105 transition-transform">
            Access Capital Now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="aspect-square rounded-3xl overflow-hidden border border-gold/20 shadow-elegant">
          <img src="https://cornerstonebuildcom.com/wp-content/uploads/2026/02/Capital-Fund-Support-Services-copy.webp" alt="Fund Support" className="w-full h-full object-cover" />
        </div>
      </section>

      <section className="py-24 bg-surface/40">
        <div className="container-cs">
          <SectionHeading title={<>The Objective Behind Capital <span className="text-gradient-gold italic">Excellence</span></>} subtitle="Structuring optimal capital solutions that accelerate real estate and business growth with precision and transparency." />
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {[
              { icon: Target, label: "Mission", text: "To deliver end-to-end financial advisory—from funding strategy and loan facilitation to PE/VC connections—ensuring clients secure the right capital structure for sustainable expansion and optimal financial health." },
              { icon: Eye, label: "Vision", text: "To be the premier capital partner for real estate investors, developers, and growth enterprises, renowned for sophisticated structuring and powerful investor networks across India." },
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
          <img src="https://cornerstonebuildcom.com/wp-content/uploads/2026/02/The-Strategic-Imperative-of-Capital-Advisory-copy.webp" alt="Strategic Imperative" className="w-full h-full object-cover" />
        </div>
        <div>
          <SectionHeading center={false} title={<>The Strategic <span className="text-gradient-gold italic">Imperative</span></>} subtitle="Beyond transactions, strategic capital structuring optimizes costs, enhances flexibility, and unlocks growth potential." />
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
            <img src="https://cornerstonebuildcom.com/wp-content/uploads/2026/02/Growth-Focused-Enterprises-copy.webp" alt="Growth Focused" className="w-full h-full object-cover" />
          </div>
          <div>
            <SectionHeading center={false} tag="Capital Partners" title={<>Growth-Focused <span className="text-gradient-gold italic">Enterprises</span></>} subtitle="Tailored for sophisticated stakeholders requiring strategic capital beyond traditional real estate financing." />
            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {clientTypes.map((c) => (
                <div key={c} className="flex items-center gap-3 p-4 rounded-xl border border-border bg-surface">
                  <div className="h-2 w-2 rounded-full bg-gradient-gold" />
                  <span className="text-sm">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={faqs} />
      <CtaSection />
    </>
  );
}
