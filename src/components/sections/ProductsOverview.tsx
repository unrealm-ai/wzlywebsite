import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import {
  PRODUCTS,
  getCategoryLabel,
  getStatusLabel,
  type Product,
} from "@/lib/products";
import { cn } from "@/lib/utils";

type Tone = "klein" | "ink" | "paper" | "outline";

const LAYOUT: Record<string, { span: string; tone: Tone }> = {
  "harness-cloud": { span: "lg:col-span-7 lg:row-span-2", tone: "klein" },
  kikonow: { span: "lg:col-span-5", tone: "paper" },
  atlas: { span: "lg:col-span-5", tone: "ink" },
  compass: { span: "lg:col-span-6", tone: "outline" },
  consulting: { span: "lg:col-span-6", tone: "outline" },
};

const TONE: Record<Tone, { card: string; sub: string; chip: string; line: string }> = {
  klein: {
    card: "bg-klein text-white",
    sub: "text-white/70",
    chip: "border-white/30 text-white",
    line: "border-white/20",
  },
  ink: {
    card: "bg-ink text-white",
    sub: "text-white/55",
    chip: "border-white/20 text-white/80",
    line: "border-line-dark",
  },
  paper: {
    card: "bg-paper-2 text-ink",
    sub: "text-muted",
    chip: "border-line-strong text-ink",
    line: "border-line",
  },
  outline: {
    card: "border border-line-strong text-ink hover:border-ink",
    sub: "text-muted",
    chip: "border-line-strong text-ink",
    line: "border-line",
  },
};

const KERNELS = ["codex", "claude-code", "openclaw"] as const;

/** Harness Cloud 卡片内的示意终端 */
function AgentTerminal() {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/[0.06] p-4 font-mono text-[12px] leading-[1.9] backdrop-blur sm:p-5">
      <div className="mb-3 flex items-center gap-1.5" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-white/30" />
        <span className="h-2 w-2 rounded-full bg-white/30" />
        <span className="h-2 w-2 rounded-full bg-white/30" />
        <span className="ml-auto text-[10px] tracking-[0.14em] text-white/50">
          HARNESS CLOUD
        </span>
      </div>
      <p className="text-white/60">
        <span className="text-white">$</span> agent launch --kernel claude-code
      </p>
      <p className="flex justify-between gap-4">
        <span>✓ workspace ready</span>
        <span className="text-white/60">&lt; 1s</span>
      </p>
      <p className="flex justify-between gap-4">
        <span>● running in background</span>
        <span className="animate-blink text-white">▍</span>
      </p>
      <div className="mt-4 flex flex-wrap gap-2 border-t border-white/15 pt-4">
        {KERNELS.map((k) => (
          <span
            key={k}
            className="rounded-full border border-white/25 px-2.5 py-1 text-[11px]"
          >
            {k}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const layout = LAYOUT[product.id] ?? { span: "lg:col-span-6", tone: "outline" as Tone };
  const tone = TONE[layout.tone];
  const featured = layout.tone === "klein";
  const primaryLink = product.links?.[0];

  return (
    <article
      className={cn(
        "group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[24px] p-6 transition-[transform,border-color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 sm:p-8",
        tone.card,
        layout.span,
        featured && "lg:min-h-[640px]",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className={cn("eyebrow", tone.sub)}>
            0{index + 1} / {getCategoryLabel(product.category)}
          </span>
          {featured && (
            <span
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px] font-medium",
                tone.chip,
              )}
            >
              {getStatusLabel(product.status)}
            </span>
          )}
        </div>
        {featured ? (
          <span
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-klein transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45"
            aria-hidden
          >
            <ArrowUpRight className="h-5 w-5" />
          </span>
        ) : (
          <span
            className={cn(
              "shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium",
              tone.chip,
            )}
          >
            {getStatusLabel(product.status)}
          </span>
        )}
      </div>

      <div className={cn("mt-10", featured && "lg:mt-0")}>
        <h3
          className={cn(
            "font-semibold tracking-[-0.03em]",
            featured
              ? "text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95]"
              : "text-3xl sm:text-[34px]",
          )}
        >
          <Link
            href={`/products#${product.id}`}
            className="after:absolute after:inset-0 after:z-10"
          >
            {product.name}
          </Link>
        </h3>
        <p
          className={cn(
            "mt-3 max-w-md leading-relaxed",
            featured ? "text-lg text-white/85" : cn("text-[15px]", tone.sub),
          )}
        >
          {product.tagline}
        </p>
        {primaryLink && (
          <div className="mt-5">
            <ButtonLink
              href={primaryLink.href}
              variant={
                featured
                  ? "white"
                  : layout.tone === "ink"
                    ? "outline-light"
                    : "ink"
              }
              className="relative z-20"
            >
              {primaryLink.label}
            </ButtonLink>
          </div>
        )}
      </div>

      {featured ? (
        <div className="mt-10 grid gap-6 xl:grid-cols-[1fr_1.1fr] xl:items-end">
          <ul className="space-y-2.5 text-sm text-white/85">
            {product.features.map((f) => (
              <li key={f} className="flex gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
          <AgentTerminal />
        </div>
      ) : (
        <div
          className={cn(
            "mt-8 flex items-end justify-between gap-6 border-t pt-5",
            tone.line,
          )}
        >
          <p className={cn("text-sm", tone.sub)}>
            {product.features.slice(0, 2).join(" · ")}
          </p>
          <ArrowUpRight
            className="h-5 w-5 shrink-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden
          />
        </div>
      )}
    </article>
  );
}

export function ProductsOverview() {
  return (
    <section id="products" className="py-24 sm:py-36">
      <Container>
        <SectionHeader
          index="01"
          label="Products / 产品矩阵"
          title={
            <>
              从模型能力，
              <br />
              到企业级应用
            </>
          }
          description="围绕企业 AI 落地的关键环节，构建从 Agent 执行、企业 AI 员工到模型平台的产品组合。让技术能力真正进入团队的日常工作流。"
          action={
            <ButtonLink href="/products" variant="outline">
              查看完整产品矩阵
            </ButtonLink>
          }
        />

        <div className="mt-14 grid gap-4 sm:mt-20 lg:grid-cols-12">
          {PRODUCTS.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </Container>
    </section>
  );
}
