import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="h-12 w-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-elegant hover:scale-110 transition-transform"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
      <a
        href={SITE.phoneHref}
        aria-label="Call"
        className="h-12 w-12 rounded-full bg-gradient-gold text-primary-foreground flex items-center justify-center shadow-gold hover:scale-110 transition-transform animate-float-slow"
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  );
}
