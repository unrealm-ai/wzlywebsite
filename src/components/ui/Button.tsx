import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ink" | "outline" | "outline-light" | "white";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-klein text-white hover:bg-klein-deep",
  ink: "bg-ink text-white hover:bg-klein",
  outline:
    "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-white",
  "outline-light":
    "border border-white/30 text-white hover:border-white hover:bg-white hover:text-ink",
  white: "bg-white text-klein hover:bg-ink hover:text-white",
};

const SIZES: Record<Size, string> = {
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-13 px-6 text-[15px] gap-3",
};

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: boolean;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  icon = true,
}: ButtonLinkProps) {
  const classes = cn(
    "group/btn inline-flex shrink-0 items-center justify-center rounded-full font-medium transition-colors duration-300",
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="relative h-4 w-4 overflow-hidden" aria-hidden>
          <ArrowUpRight className="absolute inset-0 h-4 w-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-4 group-hover/btn:-translate-y-4" />
          <ArrowUpRight className="absolute inset-0 h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
        </span>
      )}
    </>
  );

  const isExternal = /^(mailto:|tel:|https?:|#)/.test(href);
  if (isExternal) {
    const newTab = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
