export function SectionHeading({
  tag,
  title,
  subtitle,
  center = true,
}: {
  tag?: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center max-w-3xl mx-auto" : "max-w-2xl"}>
      {tag && (
        <span className="inline-flex items-center gap-2 eyebrow mb-5">
          <span className="h-px w-8 bg-gradient-gold" />
          {tag}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-light leading-[1.08] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-7 h-px w-20 bg-gradient-gold ${center ? "mx-auto" : ""}`}
      />
    </div>
  );
}
