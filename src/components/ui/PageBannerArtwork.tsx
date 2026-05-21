import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Layers3,
  Mail,
  MapPin,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { HeroScene } from "@/components/three/HeroScene";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { resolveBannerVariant, type BannerVariant } from "@/components/ui/PageBannerUtils";

type ArtworkProps = {
  title: string;
  breadcrumb?: string;
  variant?: BannerVariant;
};

type FloatChipProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  rise?: number;
  drift?: number;
};

type MetricProps = {
  label: string;
  value: string;
  className?: string;
};

type CardProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  className?: string;
};

function HeroFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden rounded-[2rem] border border-gold/20 bg-background/60 shadow-elegant backdrop-blur-xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

function FloatChip({
  children,
  className,
  delay = 0,
  duration = 8,
  rise = 10,
  drift = 0,
}: FloatChipProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={false}
      animate={prefersReducedMotion ? undefined : { y: [0, -rise, 0], x: [0, drift, 0] }}
      transition={{ duration, delay, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-gold/20 bg-background/82 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-gold shadow-elegant backdrop-blur",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

function Metric({ label, value, className }: MetricProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/70 bg-background/75 px-4 py-3 backdrop-blur",
        className,
      )}
    >
      <div className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">{label}</div>
      <div className="mt-1 text-lg font-light text-gradient-gold">{value}</div>
    </div>
  );
}

function DetailCard({ icon: Icon, label, value, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/70 bg-background/82 p-4 shadow-elegant backdrop-blur",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold">
          <Icon className="h-4 w-4 text-primary-foreground" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.26em] text-gold">{label}</div>
          <div className="text-sm text-foreground/90">{value}</div>
        </div>
      </div>
    </div>
  );
}

function Ring({
  className,
  duration = 20,
  reverse = false,
}: {
  className?: string;
  duration?: number;
  reverse?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={false}
      animate={prefersReducedMotion ? undefined : { rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      className={cn("absolute inset-0 rounded-full border border-dashed border-gold/25", className)}
    />
  );
}

function AboutArtwork() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_22%,rgba(216,173,83,0.20),transparent_34%),radial-gradient(circle_at_78%_24%,rgba(255,255,255,0.40),transparent_30%),linear-gradient(135deg,rgba(246,240,226,0.34),rgba(246,240,226,0.02))]" />
      <div className="absolute inset-y-0 right-0 hidden lg:flex w-[48%] items-center justify-center pr-8">
        <HeroFrame>
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.32),transparent_28%,transparent_72%,rgba(216,173,83,0.08))]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,rgba(216,173,83,0.16),transparent_28%)]" />
          <div className="relative flex h-full flex-col justify-between p-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-[0.58rem]">About Us</span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                Since 2012
              </span>
            </div>

            <div className="relative flex flex-1 items-center justify-center">
              <Ring className="h-[15rem] w-[15rem]" duration={24} />
              <Ring className="h-[11.5rem] w-[11.5rem]" duration={30} reverse />

              <motion.div
                initial={false}
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="absolute h-32 w-32 rounded-full bg-gradient-gold shadow-gold"
              />

              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/30 bg-background/72 backdrop-blur">
                <Building2 className="h-11 w-11 text-gold" />
              </div>

              <FloatChip className="absolute left-4 top-10" rise={10} duration={7.2}>
                <Sparkles className="h-3 w-3" />
                18+ Years
              </FloatChip>
              <FloatChip className="absolute right-4 top-24" rise={7} duration={8.6} drift={3}>
                <Briefcase className="h-3 w-3" />
                Trusted Growth
              </FloatChip>
              <FloatChip className="absolute left-8 bottom-12" rise={11} duration={9.1} drift={-4}>
                <ArrowUpRight className="h-3 w-3" />
                Investor First
              </FloatChip>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Metric label="Projects" value="200+" />
              <Metric label="Clients" value="150+" />
              <Metric label="Legacy" value="18 yrs" />
            </div>
          </div>
        </HeroFrame>
      </div>
    </div>
  );
}

function PropertyStackCard({
  title,
  subtitle,
  className,
  offset = 0,
  delay = 0,
}: {
  title: string;
  subtitle: string;
  className?: string;
  offset?: number;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={false}
      animate={
        prefersReducedMotion
          ? undefined
          : { y: [0, -offset, 0], x: [0, offset / 3, 0], rotate: [0, 1.2, 0] }
      }
      transition={{ duration: 7.5, delay, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      className={cn(
        "absolute h-36 w-[11.75rem] rounded-[1.5rem] border border-gold/20 bg-background/86 p-4 shadow-elegant backdrop-blur",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.26em] text-gold">RERA</div>
          <div className="mt-2 text-base leading-snug text-foreground/90">{title}</div>
        </div>
        <Building2 className="h-4 w-4 text-gold" />
      </div>
      <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
        <MapPin className="h-3.5 w-3.5 text-gold" />
        {subtitle}
      </div>
    </motion.div>
  );
}

function PropertiesArtwork() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(216,173,83,0.18),transparent_34%),radial-gradient(circle_at_82%_20%,rgba(255,255,255,0.30),transparent_32%),linear-gradient(135deg,rgba(246,240,226,0.26),rgba(246,240,226,0.02))]" />
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(216,173,83,0.10) 0, rgba(216,173,83,0.10) 1px, transparent 1px, transparent 48px), repeating-linear-gradient(0deg, rgba(216,173,83,0.08) 0, rgba(216,173,83,0.08) 1px, transparent 1px, transparent 42px)",
        }}
      />
      <div className="absolute inset-y-0 right-0 hidden lg:flex w-[48%] items-center justify-center pr-8">
        <HeroFrame>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(216,173,83,0.08),transparent_30%,transparent_70%,rgba(255,255,255,0.12))]" />
          <div className="absolute inset-y-6 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/60 to-transparent opacity-60" />
          <div className="absolute inset-x-6 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-60" />

          <div className="relative flex h-full flex-col justify-between p-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-[0.58rem]">Our Properties</span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                Curated Portfolio
              </span>
            </div>

            <div className="relative flex flex-1 items-center justify-center">
              <PropertyStackCard
                title="Commercial Office"
                subtitle="Sector 62, Noida"
                className="left-2 top-6 rotate-[-5deg]"
                offset={8}
                delay={0.1}
              />
              <PropertyStackCard
                title="Premium Residential"
                subtitle="Sector 94, Noida"
                className="right-3 top-14 rotate-[5deg]"
                offset={10}
                delay={0.4}
              />
              <PropertyStackCard
                title="Branded Retail"
                subtitle="Sector 129, Noida"
                className="left-6 bottom-8 rotate-[2deg]"
                offset={7}
                delay={0.7}
              />
              <PropertyStackCard
                title="Industrial / Warehouse"
                subtitle="Sector 140, Noida"
                className="right-8 bottom-14 rotate-[-3deg]"
                offset={9}
                delay={1}
              />

              <motion.div
                initial={false}
                animate={{ y: ["-5%", "110%"] }}
                transition={{ duration: 5.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="absolute left-8 right-8 h-1 rounded-full bg-gradient-to-r from-transparent via-gold/80 to-transparent blur-[1px]"
              />

              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-3">
                <FloatChip rise={6} duration={8.8}>
                  Office
                </FloatChip>
                <FloatChip rise={8} duration={9.4} drift={2}>
                  Retail
                </FloatChip>
                <FloatChip rise={7} duration={8.1} drift={-2}>
                  Industrial
                </FloatChip>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Metric label="Locations" value="Noida NCR" />
              <Metric label="Asset Types" value="4 Segments" />
            </div>
          </div>
        </HeroFrame>
      </div>
    </div>
  );
}

function ServiceChip({
  label,
  icon: Icon,
  className,
}: {
  label: string;
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-full border border-gold/20 bg-background/82 px-4 py-2 shadow-elegant backdrop-blur",
        className,
      )}
    >
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-gold">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
    </div>
  );
}

function ServicesArtwork() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_24%,rgba(216,173,83,0.18),transparent_36%),radial-gradient(circle_at_74%_72%,rgba(255,255,255,0.20),transparent_28%),linear-gradient(135deg,rgba(246,240,226,0.28),rgba(246,240,226,0.04))]" />
      <div className="absolute inset-y-0 right-0 hidden lg:flex w-[48%] items-center justify-center pr-8">
        <HeroFrame>
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.22),transparent_30%,transparent_70%,rgba(216,173,83,0.12))]" />

          <div className="relative flex h-full flex-col justify-between p-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-[0.58rem]">Services</span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                Integrated Motion
              </span>
            </div>

            <div className="relative flex flex-1 items-center justify-center">
              <motion.div
                initial={false}
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 24, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute h-56 w-56 rounded-full border border-dashed border-gold/25"
              />
              <motion.div
                initial={false}
                animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 32, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute h-40 w-40 rounded-full border border-gold/18"
              />
              <motion.div
                initial={false}
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 7.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-gold shadow-gold"
              >
                <Layers3 className="h-11 w-11 text-primary-foreground" />
              </motion.div>

              <ServiceChip label="Investment" icon={Briefcase} className="absolute left-6 top-10" />
              <ServiceChip label="Leasing" icon={Building2} className="absolute right-6 top-16" />
              <ServiceChip
                label="Due Diligence"
                icon={ShieldCheck}
                className="absolute left-6 bottom-14"
              />
              <ServiceChip
                label="Capital"
                icon={ArrowUpRight}
                className="absolute right-4 bottom-10"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Metric label="Coverage" value="End-to-End" />
              <Metric label="Scope" value="4 Pillars" />
            </div>
          </div>
        </HeroFrame>
      </div>
    </div>
  );
}

function ContactArtwork() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_26%,rgba(216,173,83,0.20),transparent_35%),radial-gradient(circle_at_74%_24%,rgba(255,255,255,0.26),transparent_26%),linear-gradient(135deg,rgba(246,240,226,0.30),rgba(246,240,226,0.04))]" />
      <div className="absolute inset-y-0 right-0 hidden lg:flex w-[48%] items-center justify-center pr-8">
        <HeroFrame>
          <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.24),transparent_28%,transparent_70%,rgba(216,173,83,0.10))]" />

          <div className="relative flex h-full flex-col justify-between p-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-[0.58rem]">Contact Us</span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                Direct Response
              </span>
            </div>

            <div className="relative flex flex-1 items-center justify-center">
              <motion.div
                initial={false}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.08, 1], opacity: [0.45, 0.85, 0.45] }
                }
                transition={{ duration: 4.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="absolute h-52 w-52 rounded-full border border-gold/18"
              />
              <motion.div
                initial={false}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.14, 1], opacity: [0.3, 0.6, 0.3] }
                }
                transition={{ duration: 6.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="absolute h-36 w-36 rounded-full border border-dashed border-gold/28"
              />

              <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-gold shadow-gold">
                <MapPin className="h-11 w-11 text-primary-foreground" />
              </div>

              <div className="absolute left-3 top-8">
                <DetailCard
                  icon={PhoneCall}
                  label="Call"
                  value={SITE.phone}
                  className="w-[15rem]"
                />
              </div>
              <div className="absolute right-2 top-14">
                <DetailCard icon={Mail} label="Email" value={SITE.email} className="w-[14rem]" />
              </div>
              <div className="absolute left-8 bottom-10">
                <DetailCard
                  icon={MapPin}
                  label="Visit"
                  value="111-F-Block, Sector-8, Noida"
                  className="w-[16rem]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Metric label="Hours" value="9 - 6" />
              <Metric label="Location" value="Noida" />
              <Metric label="Reply" value="Fast" />
            </div>
          </div>
        </HeroFrame>
      </div>
    </div>
  );
}

export function PageBannerArtwork({ title, breadcrumb, variant }: ArtworkProps) {
  const resolved = variant ?? resolveBannerVariant(title, breadcrumb);

  if (resolved === "default") {
    return (
      <div className="absolute inset-0 opacity-60">
        <HeroScene />
      </div>
    );
  }

  return (
    <>
      {resolved === "about" && <AboutArtwork />}
      {resolved === "properties" && <PropertiesArtwork />}
      {resolved === "services" && <ServicesArtwork />}
      {resolved === "contact" && <ContactArtwork />}
    </>
  );
}
