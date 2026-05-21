import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaSection } from "@/components/sections/CtaSection";
import { MapPin, Building2, Sparkles, Store, Factory } from "lucide-react";

export const Route = createFileRoute("/properties")({
  head: () => ({
    meta: [
      { title: "Properties — CornerStone Buildcom" },
      { name: "description", content: "Handpicked office, premium residential, branded retail, and industrial properties across Noida and Delhi NCR." },
    ],
  }),
  component: PropertiesPage,
});

type Prop = { name: string; location: string; note: string };

const office: Prop[] = [
  { name: "Graphix Tower – Grade-A IT/ITES Office Spaces", location: "Sector 62, Noida", note: "Call for price" },
  { name: "Signia Tower (Majestic Signia) – Premium", location: "Sector 62, Noida", note: "Call for price" },
  { name: "Majestic Knowledge Boulevard (Tower A / B)", location: "Sector 62, Noida", note: "Call for price" },
  { name: "The Corenthum (Tower A/B)", location: "Sector 62, Noida", note: "Call for price" },
  { name: "IHDP Business Park – Grade-A Corporate Campus", location: "Sector 127, Noida", note: "Call for price" },
  { name: "Windsor Grand – Premium Corporate Offices", location: "Sector 126, Noida Expressway", note: "Call for price" },
  { name: "Supertech E-Square", location: "Sector 96/97, Noida Expressway", note: "Call for price" },
  { name: "Advant Navis Business Park", location: "Sector 142/140, Noida", note: "Call for price" },
  { name: "Stellar Business Park / Stellar IT Park", location: "Noida", note: "Call for price" },
  { name: "Embassy (Oxygen / Parks)", location: "Sector 144–145, Noida Expressway", note: "Call for price" },
  { name: "Bhutani Technopark", location: "Sector 126/127, Noida", note: "Call for price" },
  { name: "Okaya Centre", location: "Sector 62, Noida", note: "Call for price" },
  { name: "Gulshan", location: "Sector 129, Noida", note: "Call for price" },
  { name: "Sikka – The Downtown / Mall of Noida", location: "Sector 96/98, Noida Expressway", note: "Call for price" },
  { name: "DLF Tech Park", location: "Sector 143A, Noida Expressway", note: "Call for price" },
  { name: "Urbtech Trade Centre", location: "Sector 132, Noida", note: "Call for price" },
  { name: "Max Square – IGBC Platinum Corporate Tower", location: "Sector 129, Noida Expressway", note: "Call for price" },
];

const residential: Prop[] = [
  { name: "Estate 361", location: "Sector 36A, Gurugram", note: "Premium High-rise by Max Estate" },
  { name: "The Arista Lux", location: "Sector 168, Noida", note: "Fully furnished, Nimbus group" },
  { name: "Max Estate", location: "Sector 105, Noida", note: "Under Launch" },
  { name: "The Max Estate", location: "Sector 16B, Noida", note: "Ultra Premium Highrise (Listed Co.)" },
  { name: "M3M Jacob & Co", location: "Sector 97, Noida", note: "Ultra Premium High-rise" },
  { name: "The Cullinan", location: "Sector 94, Noida", note: "Premium highrise by M3M" },
  { name: "Max 105", location: "Sector 105, Noida", note: "Premium retail + Apartment" },
  { name: "The Trump – Ultra Premium", location: "Sector 94, Noida", note: "Ultra Premium" },
];

const retail: Prop[] = [
  { name: "Supertech E-Square", location: "Sector 96/97, Noida Expressway", note: "Mixed-use with retail" },
  { name: "Sikka – The Downtown / Mall of Noida", location: "Sector 96/98, Noida Expressway", note: "Mixed-use" },
  { name: "Max 105", location: "Sector 105, Noida", note: "Premium retail + Apartment" },
  { name: "Jewel Crescent", location: "Sector 97, Noida", note: "Premium Retail store" },
  { name: "Gulson 129", location: "Sector 129, Noida", note: "Retail and Office" },
  { name: "The Cullinan (M3M)", location: "Sector 94, Noida", note: "Premium retail + Mall" },
  { name: "The Line", location: "Sector 72, Noida", note: "Flagship retail & Pentsuites" },
];

const industrial: Prop[] = [
  { name: "CornerStone Exclusive Property", location: "Sector 80, Noida", note: "Newly built factory space" },
  { name: "CornerStone Exclusive Property", location: "Sector 140, Noida", note: "Industrial factory for Lease" },
  { name: "CornerStone Exclusive Property", location: "Sector 154, Noida", note: "Industrial factory for Lease" },
  { name: "CornerStone Exclusive Property", location: "Sector 63, Noida", note: "Industrial factory for Lease" },
  { name: "CornerStone Exclusive Warehouse", location: "Sector 140, Noida", note: "Warehouse with triple height" },
  { name: "CornerStone Exclusive Property", location: "Sector 142, Noida", note: "4000 sqft plot, 7 floors" },
  { name: "CornerStone Exclusive Property", location: "Sector 10, Noida", note: "800 mtr plot, 4 floors" },
];

const tabs = [
  { id: "office", label: "Commercial Office", icon: Building2, list: office },
  { id: "residential", label: "Premium Residential", icon: Sparkles, list: residential },
  { id: "retail", label: "Branded Retail", icon: Store, list: retail },
  { id: "industrial", label: "Industrial / Warehouse", icon: Factory, list: industrial },
];

function PropertiesPage() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;
  return (
    <>
      <PageBanner title="Our Properties" breadcrumb="Properties" />

      <section className="container-cs py-20">
        <SectionHeading title={<>Curated <span className="text-gradient-gold italic">Portfolio</span></>} subtitle="Handpicked assets for investment and leasing across leading commercial, premium residential, branded retail, and industrial projects." />

        <div className="mt-12 flex flex-wrap gap-3 justify-center">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`flex items-center gap-3 px-5 py-3 rounded-full border transition-all ${
                  isActive ? "bg-gradient-gold text-primary-foreground border-transparent shadow-gold" : "border-border hover:border-gold/50"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{t.label}</span>
                <span className={`text-xs ${isActive ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{t.list.length}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {current.list.map((p, i) => (
            <article key={i} className="group p-6 rounded-2xl border border-border bg-surface hover:border-gold/50 hover:-translate-y-1 transition-all">
              <div className="flex items-start justify-between mb-4">
                <span className="text-[10px] tracking-[0.2em] uppercase text-gold border border-gold/30 px-2 py-0.5 rounded-full">RERA</span>
                <span className="text-xs text-muted-foreground">0{(i % 9) + 1}</span>
              </div>
              <h3 className="font-medium text-lg leading-snug min-h-[56px]">{p.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground flex items-start gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold mt-0.5 flex-none" /> {p.location}
              </p>
              <div className="mt-5 pt-5 border-t border-border text-xs text-muted-foreground italic">{p.note}</div>
            </article>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
