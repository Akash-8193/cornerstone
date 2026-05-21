import { Clock, Phone, Facebook, Twitter, Youtube, Instagram } from "lucide-react";
import { SITE } from "@/lib/site";

export function TopBar() {
  return (
    <div className="hidden md:block border-b border-border/40 bg-surface/60 backdrop-blur text-xs">
      <div className="container-cs flex items-center justify-between py-2">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="h-3.5 w-3.5 text-gold" />
          <span>Opening Hours: {SITE.hours}</span>
        </div>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-3 text-muted-foreground">
            <a href={SITE.social.facebook} aria-label="Facebook" className="hover:text-gold transition-colors"><Facebook className="h-3.5 w-3.5" /></a>
            <a href="#" aria-label="Twitter" className="hover:text-gold transition-colors"><Twitter className="h-3.5 w-3.5" /></a>
            <a href="#" aria-label="YouTube" className="hover:text-gold transition-colors"><Youtube className="h-3.5 w-3.5" /></a>
            <a href={SITE.social.instagram} aria-label="Instagram" className="hover:text-gold transition-colors"><Instagram className="h-3.5 w-3.5" /></a>
          </div>
          <a href={SITE.phoneHref} className="flex items-center gap-2 text-foreground hover:text-gold transition-colors">
            <Phone className="h-3.5 w-3.5 text-gold" />
            {SITE.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
