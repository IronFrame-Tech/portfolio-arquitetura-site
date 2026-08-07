import { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  showIcon?: boolean;
};

const variants = {
  primary:
    "bg-foreground text-background hover:bg-accent hover:text-accent-foreground",
  outline:
    "border border-foreground/20 text-foreground hover:border-accent hover:text-accent",
  ghost: "text-foreground hover:text-accent",
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  showIcon = true,
}: ButtonProps) {
  const isExternal = href.startsWith("http");

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 ${variants[variant]} ${className}`}
    >
      {children}
      {showIcon && (
        <ArrowUpRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      )}
    </Link>
  );
}
