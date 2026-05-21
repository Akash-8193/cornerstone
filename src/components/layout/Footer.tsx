import { Link } from "@tanstack/react-router";
import { Linkedin, Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative border-t border-gold/15 bg-gradient-to-b from-surface/40 to-surface/80 mt-28">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="container-cs pt-20 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-14">
        <div className="lg:col-span-2">
          <img src={SITE.logo} alt="CornerStone Buildcom" className="h-14 w-auto mb-6" />
          <p className="text-[0.95rem] tracking-[-0.005em] text-muted-foreground leading-[1.8] max-w-sm">
            Specialized real estate investment advisory — commercial, premium residential,
            branded retail, and industrial assets. Built on 18+ years of expertise.
          </p>
          <div className="flex gap-3 mt-8">
            <a href={SITE.social.linkedin} aria-label="LinkedIn" className="h-10 w-10 rounded-full border border-gold/30 flex items-center justify-center hover:bg-gradient-gold hover:text-primary-foreground hover:border-transparent hover:shadow-gold transition-all"><Linkedin className="h-4 w-4" /></a>
            <a href={SITE.social.instagram} aria-label="Instagram" className="h-10 w-10 rounded-full border border-gold/30 flex items-center justify-center hover:bg-gradient-gold hover:text-primary-foreground hover:border-transparent hover:shadow-gold transition-all"><Instagram className="h-4 w-4" /></a>
            <a href={SITE.social.facebook} aria-label="Facebook" className="h-10 w-10 rounded-full border border-gold/30 flex items-center justify-center hover:bg-gradient-gold hover:text-primary-foreground hover:border-transparent hover:shadow-gold transition-all"><Facebook className="h-4 w-4" /></a>
          </div>
        </div>

        <div>
          <h4 className="eyebrow mb-5">Explore</h4>
          <ul className="space-y-3 text-[0.95rem] tracking-[-0.005em] text-muted-foreground">
            <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            <li><Link to="/properties" className="hover:text-gold transition-colors">Properties</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-5">Services</h4>
          <ul className="space-y-3 text-[0.95rem] tracking-[-0.005em] text-muted-foreground">
            <li><Link to="/investment" className="hover:text-gold transition-colors">Investment</Link></li>
            <li><Link to="/leasing" className="hover:text-gold transition-colors">Leasing</Link></li>
            <li><Link to="/due-diligence" className="hover:text-gold transition-colors">Due Diligence</Link></li>
            <li><Link to="/fund-support" className="hover:text-gold transition-colors">Fund Support</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-5">Contact</h4>
          <ul className="space-y-4 text-[0.95rem] tracking-[-0.005em] text-muted-foreground">
            <li className="flex gap-3"><MapPin className="h-4 w-4 text-gold flex-none mt-1" /><span className="leading-relaxed">{SITE.address}</span></li>
            <li className="flex gap-3"><Phone className="h-4 w-4 text-gold flex-none mt-1" /><a href={SITE.phoneHref} className="hover:text-gold transition-colors">{SITE.phone}</a></li>
            <li className="flex gap-3"><Mail className="h-4 w-4 text-gold flex-none mt-1" /><a href={`mailto:${SITE.email}`} className="hover:text-gold transition-colors break-all">{SITE.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/40">
        <div className="container-cs py-7 flex flex-col md:flex-row items-center justify-between gap-3 text-[0.78rem] tracking-[0.02em] text-muted-foreground">
          <p>© 2025 Corner Stone Buildcom. All rights reserved. Designed By Sprint Digitech.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Disclaimer</a>
            <a href="#" className="hover:text-gold transition-colors">Terms and Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
