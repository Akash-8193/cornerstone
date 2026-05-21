import { Link } from "@tanstack/react-router";
import { ChevronRight, MapPin, Building2, Sparkles, ArrowRight, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HeroScene } from "@/components/three/HeroScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaSection } from "@/components/sections/CtaSection";
import { Reveal, RevealStagger, itemVariants } from "@/components/ui/Reveal";


const slides = [
  {
    tag: "20+ Years Mastery",
    heading: "HNI Wealth Preservation Expertise",
    sub: "RERA Compliant Portfolios — Commercial and Residential.",
  },
  {
    tag: "Strategic Real Estate Investments",
    heading: "Build A Future-Ready Property Portfolio",
    sub: "Commercial, Premium Residential, Industrial.",
  },
  {
    tag: "Premium Real Estate Advisory",
    heading: "Discover High-Yield Property Investments",
    sub: "Office, Premium Residential, Retail, Industrial.",
  },
];

function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);
  const s = slides[i];
  return (
    <section className="relative overflow-hidden min-h-[94vh] flex items-center bg-gradient-dark">
      <HeroScene />
      {/* Subtle text legibility scrim — left-weighted so the 3D scene stays visible on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/45 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background/70 to-transparent pointer-events-none" />

      <div className="container-cs relative z-10 grid lg:grid-cols-2 gap-10 items-center py-24 md:py-28">
        <div className="max-w-2xl animate-hero-rise" key={i}>
          <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-gold/40 bg-gold/5 backdrop-blur-sm text-[11px] tracking-[0.3em] uppercase text-gold">
            <Sparkles className="h-3 w-3" /> {s.tag}
          </span>
          <h1 className="mt-7 text-[2.6rem] sm:text-5xl md:text-6xl lg:text-[5rem] font-light leading-[1.02] tracking-[-0.025em]">
            {s.heading.split(" ").map((w, idx) =>
              idx === 2 ? <span key={idx} className="text-gradient-gold italic font-extralight"> {w} </span> : ` ${w}`
            )}
          </h1>
          <p className="mt-7 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed font-light">{s.sub}</p>
          <div className="mt-11 flex flex-wrap gap-4">
            <Link to="/contact" className="btn-gold-premium inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-sm tracking-wide">
              <span className="relative z-10 inline-flex items-center gap-2">Schedule Private Consultation <ArrowRight className="h-4 w-4" /></span>
            </Link>
            <Link to="/properties" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-gold/40 hover:bg-gold/10 hover:border-gold transition-all text-sm tracking-wide">
              Explore Portfolio
            </Link>
          </div>

          <div className="mt-14 flex gap-2.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                className={`h-[3px] rounded-full transition-all duration-500 ${idx === i ? "w-12 bg-gradient-gold" : "w-6 bg-border hover:bg-gold/40"}`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="container-cs py-28 md:py-32 grid lg:grid-cols-2 gap-12 items-center">
      <div className="relative">
        <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-gold/20 shadow-elegant">
          <img src="https://cornerstonebuildcom.com/wp-content/uploads/2025/12/About-CornerStone-Buildcom-copy-1.webp" alt="CornerStone Buildcom" className="w-full h-full object-cover" />
        </div>
        <div className="absolute -bottom-6 -right-6 hidden md:flex glass rounded-2xl p-6 max-w-[220px] shadow-elegant">
          <div>
            <div className="text-4xl font-light text-gradient-gold">18+</div>
            <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Years of Real Estate Leadership</div>
          </div>
        </div>
      </div>
      <div>
        <span className="text-[11px] tracking-[0.3em] uppercase text-gold">Experience-Led Real Estate Advisory</span>
        <h2 className="text-3xl md:text-5xl font-light mt-3 leading-tight">About <span className="text-gradient-gold italic">CornerStone Buildcom</span></h2>
        <div className="mt-4 h-px w-24 bg-gradient-gold" />
        <p className="mt-6 text-muted-foreground leading-relaxed">
          Established in 2012, CornerStone Buildcom is a specialized real estate investment advisory firm focused on high-quality <span className="text-foreground">commercial, premium residential, branded retail, and industrial</span> assets. The firm helps investors, corporates, and family offices build secure, scalable portfolios through structured guidance, robust due diligence, and end-to-end support across investment, leasing, and compliance.
        </p>
        <h3 className="mt-8 text-xl text-gold font-medium">18+ Years of Real Estate Leadership</h3>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          The company is led by a founder with over 18 years of real estate experience since 2007, bringing deep market understanding and strong developer and investor networks. Every engagement is driven by clarity, transparency, and performance.
        </p>
        <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-gold hover:gap-3 transition-all">
          Discover Our Story <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

const elieFeatures = [
  { h: "Elie Saab Branded Residences India", t: "India's first ultra-luxury residences curated by Elie Saab." },
  { h: "Future Of Prestige", t: "Experience internationally curated architecture, interiors, and luxury living standards designed for elite homeowners and long-term investors." },
  { h: "Prime Location In Noida", t: "Strategically located on the Noida Expressway, offering strong appreciation potential, connectivity advantages, and future-ready infrastructure." },
  { h: "Ultra-Premium / Elite", t: "Low-density residences with high exclusivity, designed for discerning investors seeking scarcity-driven long-term value." },
];

function ElieSection() {
  return (
    <section className="py-28 md:py-32 bg-gradient-to-b from-background via-surface/30 to-background">
      <div className="container-cs">
        <SectionHeading
          tag="Coming Soon · Priority Access"
          title={<><span className="italic font-extralight">Elie Saab</span> Branded Residences</>}
          subtitle="An invitation-only collection of ultra-luxury residences on the Noida Expressway."
        />
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {elieFeatures.map((f, i) => (
            <div key={i} className="group luxe-card relative overflow-hidden rounded-2xl p-8">
              <div className="absolute top-0 left-0 right-0 h-px animate-shimmer opacity-0 group-hover:opacity-100" />
              <div className="h-12 w-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-6 shadow-gold">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-medium leading-snug">{f.h}</h3>
              <p className="mt-3.5 text-[15px] text-muted-foreground leading-relaxed">{f.t}</p>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-gold hover:gap-2.5 transition-all font-medium">
                Unlock Priority Access <ChevronRight className="h-3 w-3" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const projects = [
  { name: "Max", tag: "Future-Focused Premium Living with Sustainable Value Growth.", img: "https://cornerstonebuildcom.com/wp-content/uploads/2025/12/About-CornerStone-Buildcom-copy-1.webp" },
  { name: "Jacob", tag: "Branded Ultra-Luxury with Scarcity-Driven Appreciation.", img: "https://cornerstonebuildcom.com/wp-content/uploads/2026/02/M3MThe-Line-culinan-copy.webp" },
  { name: "DLF", tag: "Where Legacy Converts to Wealth.", img: "https://cornerstonebuildcom.com/wp-content/uploads/2026/02/DLF.webp" },
  { name: "Nimbus", tag: "Strategic Real Estate Crafted for Intelligent Market Control.", img: "https://cornerstonebuildcom.com/wp-content/uploads/2025/12/Office-or-Premium-Residence-Entrance-CSB-1.jpg" },
  { name: "Cullinan", tag: "The Crown Jewel of Noida's Ultra-Luxury Living.", img: "https://cornerstonebuildcom.com/wp-content/uploads/2026/02/M3MThe-Line-culinan-copy.webp" },
  { name: "Trump", tag: "The World's Most Dominant Luxury Brand Commanding Noida's Skyline.", img: "https://cornerstonebuildcom.com/wp-content/uploads/2026/02/Trump-Towers.webp" },
];

function FeaturedProjects() {
  return (
    <section className="container-cs py-28 md:py-32">
      <SectionHeading
        tag="Showcasing Prime, High-Performing Developments"
        title={<>Our Featured <span className="text-gradient-gold italic">Projects</span></>}
        subtitle="Explore a curated selection of office, premium residential, retail, and industrial projects designed for strong returns and long-term value."
      />
      <RevealStagger className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7" stagger={0.09}>
        {projects.map((p) => (
          <motion.div key={p.name} variants={itemVariants}>
            <Link to="/properties" className="group relative aspect-[4/5] rounded-3xl overflow-hidden border border-border hover:border-gold/60 transition-all duration-500 shadow-elegant block">
              <img src={p.img} alt={p.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-[1400ms] ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <p className="text-[10px] text-gold uppercase tracking-[0.3em] mb-3">Featured Project</p>
                <h3 className="text-5xl font-extralight text-gradient-gold italic leading-none">{p.name}</h3>
                <p className="mt-4 text-[15px] text-foreground/85 line-clamp-2 leading-relaxed">{p.tag}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-gold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  Explore <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </RevealStagger>

      <p className="text-center mt-10 text-sm text-muted-foreground italic">
        Upcoming Projects with Elie-Saab, Adani, Kalpataru, Sobha and more.
      </p>
    </section>
  );
}

const services = [
  { h: "Strategic Real Estate Investments", t: "Strategic, research-driven real estate investments across commercial, premium residential, and industrial assets, focused on stable cash flows, capital appreciation, and long-term portfolio resilience.", to: "/investment", img: "https://cornerstonebuildcom.com/wp-content/uploads/2025/12/Investment-2-copy.webp" },
  { h: "Integrated Leasing Solutions", t: "End-to-end leasing solutions for offices, industrial spaces, warehouses, large retail formats, and premium residences, designed to unlock higher ROI, faster occupancy, and lasting tenant relationships.", to: "/leasing", img: "https://cornerstonebuildcom.com/wp-content/uploads/2025/12/Leasing-1.webp" },
  { h: "Comprehensive Due Diligence & Compliance", t: "Comprehensive technical, legal, and compliance due diligence—covering title, documents, approvals, site condition, and financials—to ensure every property is legally clear, technically sound, and financially viable.", to: "/due-diligence", img: "https://cornerstonebuildcom.com/wp-content/uploads/2025/12/Due-Diligence-1.webp" },
  { h: "Smart Capital & Fund Support", t: "Smart capital and financial structuring support, from loans and LRD to PE/VC access, helping clients secure the right capital, optimise costs, and accelerate sustainable growth.", to: "/fund-support", img: "https://cornerstonebuildcom.com/wp-content/uploads/2025/12/Fund-support.webp" },
];

function CoreServices() {
  return (
    <section className="py-28 md:py-32 bg-surface/40">
      <div className="container-cs">
        <SectionHeading
          tag="End-to-End Real Estate Advisory Solutions"
          title={<>Our Core <span className="text-gradient-gold italic">Services</span></>}
          subtitle="Comprehensive support across investment, leasing, due diligence, and fund support to help you grow and protect your real estate portfolio."
        />
        <div className="mt-20 space-y-20 md:space-y-24">
          {services.map((s, i) => (
            <Reveal key={i} y={40} delay={0.05}><div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${i % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
              <div className="relative aspect-[5/4] rounded-3xl overflow-hidden border border-gold/20 shadow-elegant group">
                <img src={s.img} alt={s.h} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/55 to-transparent" />
                <span className="absolute top-6 left-6 text-[11px] tracking-[0.3em] uppercase text-gold bg-background/85 backdrop-blur px-4 py-1.5 rounded-full border border-gold/20">0{i + 1}</span>
              </div>
              <div>
                <h3 className="text-3xl md:text-4xl lg:text-[2.6rem] font-light leading-[1.12] tracking-tight">{s.h}</h3>
                <div className="mt-5 h-px w-16 bg-gradient-gold" />
                <p className="mt-7 text-[17px] text-muted-foreground leading-[1.8]">{s.t}</p>
                <Link to={s.to} className="mt-9 inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-gold/40 hover:bg-gold/10 hover:border-gold transition-all text-sm tracking-wide group/btn">
                  Discover More <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const propertyTabs = [
  { id: "office", label: "Office Space", icon: Building2, count: "17+ projects" },
  { id: "residential", label: "Premium Residential", icon: Sparkles, count: "8+ projects" },
  { id: "retail", label: "Branded Retail", icon: TrendingUp, count: "7+ projects" },
  { id: "industrial", label: "Industrial / Warehouse", icon: ShieldCheck, count: "7+ projects" },
];

function PropertiesTabs() {
  const [active, setActive] = useState(propertyTabs[0].id);
  return (
    <section className="container-cs py-28 md:py-32">
      <SectionHeading
        title={<>Our <span className="text-gradient-gold italic">Properties</span></>}
        subtitle="Handpicked assets for investment and leasing across leading commercial, premium residential, branded retail, and industrial projects."
      />
      <div className="mt-12 flex flex-wrap gap-3 justify-center">
        {propertyTabs.map((t) => {
          const Icon = t.icon;
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`group flex items-center gap-3 px-5 py-3 rounded-full border transition-all ${
                isActive ? "bg-gradient-gold text-primary-foreground border-transparent shadow-gold" : "border-border hover:border-gold/50"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-sm font-medium">{t.label}</span>
              <span className={`text-xs ${isActive ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{t.count}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="glass rounded-2xl p-6 hover:border-gold/40 transition-all">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-medium">Premium {propertyTabs.find(t => t.id === active)?.label}</h4>
                <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1.5"><MapPin className="h-3 w-3 text-gold" /> Sector {60 + n}, Noida</p>
              </div>
              <span className="text-[10px] tracking-wider uppercase text-gold border border-gold/30 px-2 py-0.5 rounded-full">RERA</span>
            </div>
            <div className="mt-5 pt-5 border-t border-border text-xs text-muted-foreground">Call for Price · Premium Grade</div>
          </div>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link to="/properties" className="inline-flex items-center gap-2 text-gold hover:gap-3 transition-all">
          View All Properties <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

const clients = [
  "Real estate investors and family offices",
  "Developers and project owners",
  "Corporate occupiers and enterprise clients",
  "Retail chains and F&B brands",
  "Industrial and logistics companies",
  "Startups seeking VC/PE funding",
  "NRIs seeking investment-friendly Indian assets",
];

function WhoWeSupport() {
  return (
    <section className="py-28 md:py-32 bg-surface/40">
      <div className="container-cs grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHeading
            center={false}
            tag="Trusted by Industry Leaders"
            title={<>Who We <span className="text-gradient-gold italic">Support</span></>}
            subtitle="Specialised support for investors, businesses, and developers who view real estate and capital as strategic growth enablers."
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {clients.map((c, i) => (
            <div key={i} className="group flex items-start gap-4 p-5 rounded-xl border border-border bg-surface hover:border-gold/40 hover:bg-surface-2 transition-all">
              <div className="h-9 w-9 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center flex-none">
                <Users className="h-4 w-4 text-gold" />
              </div>
              <p className="text-sm leading-snug pt-1">{c}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const whyPoints = [
  { h: "End-to-End Leasing Expertise", t: "From property scouting to final agreement — we handle everything seamlessly so you can focus on growing your business." },
  { h: "Verified & Value-Driven Spaces", t: "Every property is legally vetted, RERA-checked, and location-analyzed to ensure maximum return and zero risk." },
  { h: "Trust & Experience Since 2012", t: "Led by Rajesh Ghai, CornerStone Buildcom is built on transparency, strong developer networks, and long-term client relationships." },
];

function WhyChoose() {
  return (
    <section className="container-cs py-28 md:py-32 grid lg:grid-cols-2 gap-14 items-center">
      <div className="relative">
        <div className="aspect-square rounded-3xl overflow-hidden border border-gold/20 shadow-elegant">
          <img src="https://cornerstonebuildcom.com/wp-content/uploads/2025/12/Why-do-chose-CornerStone.webp" alt="Why CornerStone" className="w-full h-full object-cover" />
        </div>
      </div>
      <div>
        <SectionHeading
          center={false}
          tag="Experience · Trust · Performance"
          title={<>Why Choose <span className="text-gradient-gold italic">CornerStone</span></>}
          subtitle="Built on 18+ years of experience, CornerStone Buildcom combines strategic market insight, trusted partnerships, and end-to-end real estate expertise."
        />
        <div className="mt-10 space-y-6">
          {whyPoints.map((p, i) => (
            <div key={i} className="flex gap-5">
              <div className="flex-none">
                <div className="h-12 w-12 rounded-full border border-gold/40 bg-gold/5 flex items-center justify-center text-gold font-light text-lg">
                  0{i + 1}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-medium">{p.h}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{p.t}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const partners = [
  { name: "Trump Towers", img: "https://cornerstonebuildcom.com/wp-content/uploads/2026/02/Trump-Towers.webp" },
  { name: "Max Estate", img: "https://cornerstonebuildcom.com/wp-content/uploads/2026/02/Max-Estate.webp" },
  { name: "DLF", img: "https://cornerstonebuildcom.com/wp-content/uploads/2026/02/DLF.webp" },
  { name: "Jacob and Co", img: "https://cornerstonebuildcom.com/wp-content/uploads/2026/02/Jacob-and-co.webp" },
  { name: "M3M Cullinan", img: "https://cornerstonebuildcom.com/wp-content/uploads/2026/02/M3MThe-Line-culinan-copy.jpg" },
  { name: "Brandmusle", img: "https://cornerstonebuildcom.com/wp-content/uploads/2025/09/Brandmusle.jpg" },
  { name: "IR Bureau", img: "https://cornerstonebuildcom.com/wp-content/uploads/2025/09/IR-Bureau.jpg" },
];

function Partners() {
  return (
    <section className="py-24 md:py-28 bg-gradient-to-b from-surface/40 to-background">
      <div className="container-cs">
        <SectionHeading title={<>Valued Partners in Real Estate <span className="text-gradient-gold italic">Growth</span></>} />
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {partners.map((p) => (
            <div key={p.name} className="aspect-square rounded-xl border border-border bg-surface p-3 flex items-center justify-center hover:border-gold/40 transition-all grayscale hover:grayscale-0">
              <img src={p.img} alt={p.name} className="max-h-full max-w-full object-contain" />
            </div>
          ))}
        </div>
        <p className="text-center mt-8 text-sm text-muted-foreground italic">
          Upcoming Projects with Elie-Saab, Adani, Kalpataru, Sobha and more.
        </p>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <AboutSection />
      <ElieSection />
      <FeaturedProjects />
      <CoreServices />
      <PropertiesTabs />
      <WhoWeSupport />
      <WhyChoose />
      <Partners />
      <CtaSection />
    </>
  );
}
