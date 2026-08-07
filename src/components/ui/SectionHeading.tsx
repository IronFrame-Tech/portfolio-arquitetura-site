type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 ${alignment} max-w-2xl`}>
      {eyebrow && (
        <span className="text-xs sm:text-sm uppercase tracking-[0.25em] text-accent font-medium">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl sm:text-5xl leading-[1.1] text-foreground text-balance">
        {title}
      </h2>
      {description && (
        <p className="text-muted text-base sm:text-lg leading-relaxed text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}
