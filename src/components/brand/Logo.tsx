import Link from "next/link";
import { cn } from "@/lib/utils";

/** 品牌符号：由 public/brand/unknownfield-logo.png 矢量化，颜色跟随 currentColor */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="110 0 1610 1590"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M322 10H1607A97 97 0 0 1 1704 107V186H1262C1062 186 960 312 960 542C960 592 964 636 973 674H225V107A97 97 0 0 1 322 10Z" />
      <path d="M1270 292H1704V808H1262C1121 808 1043 716 1043 551C1043 384 1122 292 1270 292Z" />
      <path d="M1071 850C1128 895 1196 915 1278 915H1704V1324A97 97 0 0 1 1607 1421H1071Z" />
      <path d="M126 799H946V1571H126Z" />
    </svg>
  );
}

interface LogoProps {
  tone?: "dark" | "light";
  className?: string;
}

export function Logo({ tone = "dark", className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="未知领域 AI 首页"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <LogoMark
        className={cn(
          "h-[22px] w-[22px] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-90",
          tone === "dark" ? "text-klein" : "text-white",
        )}
      />
      <span className="flex items-baseline gap-2">
        <span
          className={cn(
            "text-[17px] font-semibold tracking-[-0.01em]",
            tone === "dark" ? "text-ink" : "text-white",
          )}
        >
          未知领域
        </span>
        <span
          className={cn(
            "hidden font-mono text-[10px] tracking-[0.16em] sm:inline",
            tone === "dark" ? "text-subtle" : "text-white/45",
          )}
        >
          UNREALM AI
        </span>
      </span>
    </Link>
  );
}
