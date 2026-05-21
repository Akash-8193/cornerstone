import { Link } from "@tanstack/react-router";
import { MessageCircle, Calendar, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

export function CtaSection() {
  return (
    <section className="container-cs py-28 md:py-32">
      <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-surface p-10 md:p-16 text-center shadow-elegant">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-gold/5 pointer-events-none" />
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative">
          <span className="eyebrow mb-5 inline-block">Start Your Investment Journey</span>
          <h2 className="text-[2.25rem] sm:text-5xl md:text-[3.75rem] font-normal max-w-4xl mx-auto leading-[0.98] tracking-[-0.04em]">
            Build Your Next Real Estate Portfolio <span className="italic-serif text-gradient-gold">with Experts</span>
          </h2>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-[1.6] tracking-[-0.01em]">
            Connect with our advisory team today and explore secure, high-yield real estate opportunities backed by proven expertise.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/50 hover:bg-gold/10 transition-all">
              <MessageCircle className="h-4 w-4" /> Connect on WhatsApp
            </a>
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-primary-foreground font-medium shadow-gold hover:scale-105 transition-transform">
              <Calendar className="h-4 w-4" /> Book a Consultation
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground flex items-center gap-2 justify-center">
            <Phone className="h-3.5 w-3.5 text-gold" /> Or Call: {SITE.phone}
          </p>
        </div>
      </div>
    </section>
  );
}
