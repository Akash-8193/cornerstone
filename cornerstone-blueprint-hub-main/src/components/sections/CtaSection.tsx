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
          <span className="inline-block text-xs tracking-[0.3em] uppercase text-gold mb-4">Start Your Investment Journey</span>
          <h2 className="text-3xl md:text-5xl font-light max-w-3xl mx-auto leading-tight">
            Build Your Next Real Estate Portfolio <span className="text-gradient-gold italic">with Experts</span>
          </h2>
          <p className="mt-5 text-muted-foreground max-w-2xl mx-auto">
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
