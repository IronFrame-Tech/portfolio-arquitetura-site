import { LucideIcon, Building2 } from "lucide-react";

type ImagePlaceholderProps = {
  icon?: LucideIcon;
  label?: string;
  className?: string;
  tone?: "light" | "dark";
};

export default function ImagePlaceholder({
  icon: Icon = Building2,
  label,
  className = "",
  tone = "light",
}: ImagePlaceholderProps) {
  const toneStyles =
    tone === "dark"
      ? "bg-gradient-to-br from-[#2a2722] via-surface to-background text-[#e8e3d8]/40"
      : "bg-gradient-to-br from-[#efece3] via-[#e6e2d5] to-[#d8d2c0] text-[#100f0d]/20";

  const hasPositionOverride = /\b(absolute|fixed|sticky|static)\b/.test(
    className
  );

  return (
    <div
      className={`${hasPositionOverride ? "" : "relative"} flex items-center justify-center overflow-hidden ${toneStyles} ${className}`}
    >
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, currentColor 0, currentColor 1px, transparent 1px, transparent 14px)",
        }}
      />
      <Icon className="relative size-10 sm:size-12" strokeWidth={1} />
      {label && (
        <span className="absolute bottom-4 left-4 text-[11px] uppercase tracking-[0.2em] text-current">
          {label}
        </span>
      )}
    </div>
  );
}
