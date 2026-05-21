import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAV, SITE } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container-cs flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={SITE.logo} alt="cornerstone buildcom logo" className="h-10 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((item) => (
            <div key={item.label} className="relative group">
              <Link
                to={item.to}
                className="flex items-center gap-1 text-[0.92rem] font-medium tracking-[-0.005em] text-foreground/85 hover:text-gold transition-colors"
                activeProps={{ className: "text-gold" }}
              >
                {item.label}
                {"children" in item && item.children && <ChevronDown className="h-3 w-3" />}
              </Link>
              {"children" in item && item.children && (
                <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="glass rounded-lg p-2 min-w-[200px] shadow-elegant">
                    {item.children.map((c) => (
                      <Link
                        key={c.to}
                        to={c.to}
                        className="block px-4 py-2 text-sm rounded-md hover:bg-gold/10 hover:text-gold transition-colors"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center bg-gradient-gold text-primary-foreground px-6 py-2.5 rounded-full text-[0.9rem] font-medium tracking-[-0.005em] shadow-gold hover:scale-105 transition-transform"
          >
            Book a Consultation
          </Link>
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-foreground" aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/40 bg-surface">
          <nav className="container-cs py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <div key={item.label}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium hover:text-gold"
                >
                  {item.label}
                </Link>
                {"children" in item && item.children && (
                  <div className="pl-6 flex flex-col">
                    {item.children.map((c) => (
                      <Link key={c.to} to={c.to} onClick={() => setOpen(false)} className="block px-3 py-1.5 text-sm text-muted-foreground hover:text-gold">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
