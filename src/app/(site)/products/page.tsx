import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { PRODUCTS, getStatusLabel, getCategoryLabel } from "@/lib/products";
import { buildPageMetadata } from "@/lib/seo";
import { Check } from "lucide-react";

export const metadata = buildPageMetadata({
  title: "产品与服务",
  description:
    "未知领域提供 Agent Cloud、Identale 企业级 AI 员工平台、企业级大模型平台、行业知识助手与端到端 AI 咨询服务。",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="产品与服务"
        title="为企业智能化打造的完整工具集"
        description="从云端 Agent 到企业级 AI 员工平台，从模型平台到行业知识与落地咨询 —— 一套可演进的产品矩阵。"
      />

      <section
        className="relative py-14 sm:py-24"
        style={{ paddingTop: "56px", paddingBottom: "96px" }}
      >
        <Container>
          <div className="grid gap-[22px]">
            {PRODUCTS.map((product, idx) => (
              <Reveal key={product.id}>
                <article
                  id={product.id}
                  className="product-card hairline-card"
                >
                  {/* 左侧竖条装饰 */}
                  <span className="product-card-accent" aria-hidden />

                  <div>
                    <div className="product-accent-bar" aria-hidden />
                    <div className="product-id">
                      <span className="num">
                        0{idx + 1} · {getCategoryLabel(product.category)}
                      </span>
                      <span className="status">
                        {getStatusLabel(product.status)}
                      </span>
                    </div>
                    <h2>{product.name}</h2>
                    <p className="tagline">{product.tagline}</p>
                  </div>

                  <div>
                    <p className="desc">{product.description}</p>
                    <ul className="product-features">
                      {product.features.map((feature) => (
                        <li key={feature}>
                          <Check className="check" strokeWidth={2} aria-hidden />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
