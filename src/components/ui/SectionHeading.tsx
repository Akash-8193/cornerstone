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
      <h2 className="text-[2.5rem] sm:text-5xl md:text-[3.75rem] lg:text-[4.5rem] font-normal leading-[0.98] tracking-[-0.04em]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-[1.6] tracking-[-0.01em] max-w-[55ch] mx-auto">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-7 h-px w-20 bg-gradient-gold ${center ? "mx-auto" : ""}`}
      />
    </div>
  );
}
