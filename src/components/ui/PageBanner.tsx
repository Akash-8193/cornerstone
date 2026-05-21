import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { PageBannerArtwork } from "@/components/ui/PageBannerArtwork";
import { resolveBannerVariant } from "@/components/ui/PageBannerUtils";

export function PageBanner({ title, breadcrumb }: { title: string; breadcrumb?: string }) {
  const variant = resolveBannerVariant(title, breadcrumb);

  return (
    <section className="relative overflow-hidden min-h-[42vh] flex items-center bg-gradient-dark border-b border-border/40">
      <PageBannerArtwork title={title} breadcrumb={breadcrumb} variant={variant} />
      <div
        className={`absolute inset-0 bg-gradient-to-r ${
          variant === "default"
            ? "from-background via-background/70 to-background/20 lg:via-background/65 lg:to-background/8"
            : "from-background via-background/54 to-background/0 lg:via-background/48 lg:to-background/0"
        }`}
      />
      <div className="container-cs relative z-10 py-20">
        <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
          <Link to="/" className="hover:text-gold">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gold">{breadcrumb || title}</span>
        </nav>
        <h1 className="text-[3rem] sm:text-6xl md:text-7xl lg:text-[6rem] font-normal leading-[0.95] tracking-[-0.045em]">
          {title.split(" ").map((w, i, arr) =>
            i === arr.length - 1 ? (
              <span key={i} className="italic-serif text-gradient-gold">
                {" "}
                {w}
              </span>
            ) : (
              ` ${w}`
            ),
          )}
        </h1>
        <div className="mt-6 h-px w-24 bg-gradient-gold" />
      </div>
    </section>
  );
}
