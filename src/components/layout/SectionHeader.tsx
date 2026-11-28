import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "light" | "dark";
  action?: React.ReactNode;
  className?: string;
}

/**
 * 全站统一的区块标题：
 * 顶部细线 + 等宽编号标签；下方左侧大标题，右侧说明文字底对齐。
 */
export function SectionHeader({
  index,
  label,
  title,
  description,
  tone = "light",
  action,
  className,
}: SectionHeaderProps) {
  const dark = tone === "dark";

  return (
    <div className={className}>
      <div
        className={cn(
          "eyebrow flex items-center justify-between border-t pt-4",
          dark ? "border-line-dark text-white/50" : "border-line text-muted",
        )}
      >
        <span className="flex items-center gap-3">
          <span
            className={cn("h-2 w-2", dark ? "bg-klein-soft" : "bg-klein")}
            aria-hidden
          />
          {label}
        </span>
        <span>({index})</span>
      </div>

      <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-12 lg:items-end">
        <h2
          className={cn(
            "display text-[clamp(2.25rem,5.2vw,4.75rem)] lg:col-span-7",
            dark ? "text-white" : "text-ink",
          )}
        >
          {title}
        </h2>
        {(description || action) && (
          <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:col-start-9">
            {description && (
              <p
                className={cn(
                  "text-[15px] leading-[1.9]",
                  dark ? "text-white/60" : "text-muted",
                )}
              >
                {description}
              </p>
            )}
            {action}
          </div>
        )}
      </div>
    </div>
  );
}
