import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqSection } from "@/components/ui/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { ArrowRight, Target, Eye, FileCheck2, ShieldCheck, Calculator, FileBadge } from "lucide-react";

export const Route = createFileRoute("/due-diligence")({
  head: () => ({
    meta: [
      { title: "Due Diligence & Licensing — CornerStone Buildcom" },
      { name: "description", content: "Title verification, document audits, compliance checks and licensing support for risk-free real estate decisions." },
    ],
  }),
  component: DueDiligencePage,
});

const services = [
  { icon: FileCheck2, h: "Technical & Legal Due Diligence", t: "Title verification, document audits, compliance checks, and site inspections." },
  { icon: ShieldCheck, h: "Property Compliance Verification", t: "Zoning, building plans, FAR, completion certificates, and NOCs." },
  { icon: Calculator, h: "Financial & Lease Assessment", t: "Rental evaluation, escalation analysis, and ROI feasibility studies." },
  { icon: FileBadge, h: "Licensing & Approvals", t: "Trade licenses, statutory NOCs, utility connections, and labour compliance." },
];

const faqs = [
  { q: "What does your due diligence process cover?", a: "Complete title verification, document audits, property compliance, physical inspections, financial evaluation, and risk identification for legal, technical, and financial clarity." },
  { q: "How long does due diligence typically take?", a: "15-30 days depending on property complexity, authority response times, and document availability, with priority processing for time-sensitive mandates." },
  { q: "Do you handle licensing and government approvals?", a: "Yes. Complete support for trade licenses, NOCs, building approvals, completion certificates, utility connections, and labour compliance across Noida & Delhi NCR." },
  { q: "What makes your due diligence different?", a: "Institutional-grade coverage combining legal expertise, technical assessment, financial modelling, and local regulatory knowledge specific to Noida & Delhi NCR." },
  { q: "Can you support industrial and commercial properties?", a: "Absolutely. Specialized checks for factories, warehouses, offices, and retail, including labour compliance, pollution NOCs, and industrial zoning verification." },
  { q: "What deliverables do clients receive?", a: "Comprehensive due diligence report with legal opinion, technical assessment, compliance status, financial viability analysis, and clear go/no-go recommendations." },
  { q: "Do you work with NRIs and overseas investors?", a: "Yes. Full support for overseas clients, including compliant documentation, RBI regulations, and seamless coordination with Indian legal frameworks." },
];

function DueDiligencePage() {
  return (
    <>
      <PageBanner title="Due Diligence" breadcrumb="Due Diligence" />

      <section className="container-cs py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-[11px] tracking-[0.3em] uppercase text-gold">Risk Elimination Expertise</span>
          <h2 className="text-3xl md:text-5xl font-light mt-3 leading-tight">Due Diligence & <span className="text-gradient-gold italic">Licensing Support</span></h2>
          <div className="mt-4 h-px w-24 bg-gradient-gold" />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            At CornerStone Buildcom, we deliver End-to-End Due Diligence and Licensing Services to safeguard your real estate investments. Our scope includes Title Verification, Document Audits, Property Compliance Checks, Physical Site Inspections, Financial & Lease Evaluation, and Risk Identification, ensuring every property is Legally Clear, Technically Sound, and Financially Viable.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We also manage all <span className="text-foreground">Government Licenses and Approvals across Noida & Delhi NCR</span>, including Trade Licenses, Statutory NOCs, Building Plan Approvals, Completion & Occupancy Certificates, and Electricity, Water & Labour Compliance.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-primary-foreground font-medium shadow-gold hover:scale-105 transition-transform">
            Secure Your Asset <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="aspect-square rounded-3xl overflow-hidden border border-gold/20 shadow-elegant">
          <img src="https://cornerstonebuildcom.com/wp-content/uploads/2025/12/Risk-Averse-Institutional-Stakeholders-copy.webp" alt="Due Diligence" className="w-full h-full object-cover" />
        </div>
      </section>

      <section className="py-24 bg-surface/40">
        <div className="container-cs">
          <SectionHeading title={<>The Objective Behind Due Diligence <span className="text-gradient-gold italic">Excellence</span></>} subtitle="Eliminating hidden risks through comprehensive technical, legal, and compliance verification for institutional-grade confidence." />
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {[
              { icon: Target, label: "Mission", text: "To provide meticulous due diligence covering title clarity, technical soundness, regulatory compliance, and financial viability, ensuring every real estate decision is protected and profitable." },
              { icon: Eye, label: "Vision", text: "To set the gold standard for real estate due diligence in Noida & Delhi NCR, delivering risk-free assets ready for seamless business operations and investment success." },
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

      <section className="container-cs py-24">
        <SectionHeading title={<>Institutional-Grade Verification <span className="text-gradient-gold italic">Services</span></>} subtitle="End-to-end due diligence across legal, technical, financial, and regulatory parameters, plus complete licensing support for Noida & Delhi NCR." />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="group p-7 rounded-2xl border border-border bg-surface hover:border-gold/50 hover:-translate-y-1 transition-all">
                <div className="h-12 w-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-5 shadow-gold"><Icon className="h-5 w-5 text-primary-foreground" /></div>
                <h3 className="font-medium text-lg leading-snug">{s.h}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.t}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-24 bg-surface/40">
        <div className="container-cs grid lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-square rounded-3xl overflow-hidden border border-gold/20 shadow-elegant">
            <img src="https://cornerstonebuildcom.com/wp-content/uploads/2025/12/Institutional-Grade-Verification-Services-copy.webp" alt="Stakeholders" className="w-full h-full object-cover" />
          </div>
          <div>
            <SectionHeading center={false} tag="Due Diligence Partners" title={<>Risk-Averse Institutional <span className="text-gradient-gold italic">Stakeholders</span></>} subtitle="Essential verification for sophisticated investors and enterprises demanding absolute asset clarity." />
            <ul className="mt-8 space-y-3">
              {["Real estate investors & family offices", "Corporate occupiers & MNCs", "Developers & project owners", "Industrial & logistics companies"].map((c) => (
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
