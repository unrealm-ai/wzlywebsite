import { cn } from "@/lib/utils";

interface ContainerProps {
  className?: string;
  children: React.ReactNode;
  /** narrow：文章阅读宽度 */
  width?: "default" | "narrow";
}

export function Container({
  className,
  children,
  width = "default",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12",
        width === "default" ? "max-w-[1400px]" : "max-w-[880px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
