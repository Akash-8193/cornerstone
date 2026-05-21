import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — CornerStone Buildcom" },
      { name: "description", content: "Connect with our advisory team. We work with visionaries, leaders, and enterprises to create spaces that define legacy." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageBanner title="Contact Us" breadcrumb="Contact Us" />

      <section className="container-cs py-24">
        <SectionHeading tag="Get in Touch" title={<>Your Next Landmark <span className="text-gradient-gold italic">Begins Here</span></>} subtitle="We work with visionaries, leaders, and enterprises to create spaces that define legacy. Let's start the conversation." />

        <div className="mt-16 grid lg:grid-cols-5 gap-8">
          {/* Contact Cards */}
          <div className="lg:col-span-2 space-y-4">
            {[
              { icon: MapPin, label: "Our Address", value: SITE.address },
              { icon: Phone, label: "Phone", value: SITE.phone, href: SITE.phoneHref },
              { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.label} className="p-6 rounded-2xl glass hover:border-gold/40 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-gradient-gold flex items-center justify-center flex-none shadow-gold">
                      <Icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gold">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} className="mt-1 block text-foreground hover:text-gold transition-colors">{c.value}</a>
                      ) : (
                        <p className="mt-1 text-foreground">{c.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="p-6 rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/5 to-transparent">
              <p className="text-xs uppercase tracking-wider text-gold">Office Hours</p>
              <p className="mt-2 text-2xl font-light">{SITE.hours}</p>
              <p className="mt-1 text-xs text-muted-foreground">Monday – Saturday</p>
            </div>
          </div>

          {/* Form */}
          <form
            className="lg:col-span-3 p-8 lg:p-10 rounded-3xl border border-border bg-surface shadow-elegant"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 4000);
              (e.currentTarget as HTMLFormElement).reset();
            }}
          >
            <h3 className="text-2xl font-light">Send Us a <span className="text-gradient-gold italic">Message</span></h3>
            <div className="mt-8 grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Name</label>
                <input required type="text" className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 transition-colors" placeholder="Your full name" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Phone</label>
                <input required type="tel" className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 transition-colors" placeholder="+91 99999 99999" />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Email</label>
                <input required type="email" className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 transition-colors" placeholder="you@example.com" />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Message (Optional)</label>
                <textarea rows={4} className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 transition-colors resize-none" placeholder="Tell us about your investment goals..." />
              </div>
            </div>
            <button type="submit" disabled={sent} className="mt-10 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-gold text-primary-foreground font-medium shadow-gold hover:scale-105 transition-transform disabled:opacity-70">
              {sent ? (<><CheckCircle2 className="h-4 w-4" /> Message Sent</>) : (<><Send className="h-4 w-4" /> Submit Inquiry</>)}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
