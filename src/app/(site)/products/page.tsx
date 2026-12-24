import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { ButtonLink } from "@/components/ui/Button";
import { PRODUCTS, getStatusLabel, getCategoryLabel } from "@/lib/products";
import { buildPageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "产品与服务",
  description:
    "未知领域提供 Harness Cloud、Kikonow 企业级 AI 员工平台、企业级大模型平台、行业知识助手与端到端 AI 咨询服务。",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products / 产品与服务"
        index={`0${PRODUCTS.length} Products`}
        title="为企业智能化打造的完整工具集"
        description="从云端 Agent 到企业级 AI 员工平台，从模型平台到行业知识与落地咨询 —— 一套可演进的产品矩阵。"
        aside={
          <nav aria-label="产品目录">
            <ul className="border-t border-line">
              {PRODUCTS.map((product, idx) => (
                <li key={product.id} className="border-b border-line">
                  <Link
                    href={`#${product.id}`}
                    className="group flex items-center justify-between gap-4 py-3 text-[15px] transition-colors hover:text-klein"
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-mono text-xs text-subtle">
                        0{idx + 1}
                      </span>
                      {product.name}
                    </span>
                    <span className="text-xs text-muted transition-colors group-hover:text-klein">
                      {getStatusLabel(product.status)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <section className="pt-8 pb-24 sm:pb-36">
        <Container>
          {PRODUCTS.map((product, idx) => {
            const featured = idx === 0;
            return (
              <article
                key={product.id}
                id={product.id}
                className="grid gap-10 border-b border-line py-16 sm:py-24 lg:grid-cols-12"
              >
                {/* 左：身份信息（桌面端吸顶） */}
                <header className="lg:col-span-5">
                  <div className="lg:sticky lg:top-28">
                    <div className="eyebrow flex flex-wrap items-center gap-3 text-muted">
                      <span className="text-klein">0{idx + 1}</span>
                      <span>/</span>
                      <span>{getCategoryLabel(product.category)}</span>
                      <span
                        className={cn(
                          "ml-1 rounded-full px-2.5 py-1 text-[10px] tracking-[0.1em]",
                          product.status === "available" && "bg-ink text-white",
                          product.status === "preview" && "bg-klein text-white",
                          product.status === "coming-soon" &&
                            "border border-line-strong text-ink",
                        )}
                      >
                        {getStatusLabel(product.status)}
                      </span>
                    </div>
                    <h2
                      className={cn(
                        "mt-6 font-semibold tracking-[-0.035em]",
                        featured
                          ? "text-[clamp(2.75rem,5.4vw,5rem)] leading-[0.98]"
                          : "text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02]",
                      )}
                    >
                      {product.name}
                    </h2>
                  </div>
                </header>

                {/* 右：说明与能力 */}
                <div className="lg:col-span-7">
                  <p className="text-[clamp(1.375rem,2.2vw,2rem)] leading-[1.45] font-medium tracking-[-0.015em]">
                    {product.tagline}
                  </p>
                  <p className="mt-6 max-w-2xl text-[15px] leading-[1.9] text-muted sm:text-base">
                    {product.description}
                  </p>

                  <ul className="mt-10 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2">
                    {product.features.map((feature, fIdx) => (
                      <li
                        key={feature}
                        className={cn(
                          "flex min-h-[120px] flex-col justify-between gap-6 p-5 sm:p-6",
                          featured ? "bg-klein text-white" : "bg-paper",
                        )}
                      >
                        <span
                          className={cn(
                            "font-mono text-xs",
                            featured ? "text-white/60" : "text-klein",
                          )}
                        >
                          {String(fIdx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[15px] leading-[1.6]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {product.links && product.links.length > 0 && (
                    <div className="mt-8 flex flex-wrap gap-3">
                      {product.links.map((link, lIdx) => (
                        <ButtonLink
                          key={link.href}
                          href={link.href}
                          variant={lIdx === 0 ? "primary" : "outline"}
                        >
                          {link.label}
                        </ButtonLink>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      <ContactSection />
    </>
  );
}
