import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { NEWS_ITEMS } from "@/lib/news";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "新闻",
  description: "未知领域的最新动态、产品发布与行业洞察。",
  path: "/news",
});

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="新闻"
        title="保持探索的脚步"
        description="产品发布、技术洞察与公司动态。"
      />

      <section className="py-20 sm:py-28" style={{ paddingTop: "52px", paddingBottom: "96px" }}>
        <Container>
          <ul className="grid gap-3.5">
            {NEWS_ITEMS.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 0.05}>
                <li>
                  <Link
                    href={`/news/${item.slug}`}
                    className="hairline-card group block rounded-[14px] px-5 py-5 sm:px-8 sm:py-7 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:shadow-[0_16px_38px_rgba(25,28,32,0.075)]"
                  >
                    <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-[170px_1fr_24px] md:gap-7">
                      <div>
                        <time
                          dateTime={item.date}
                          className="block text-[13px] font-semibold tabular-nums text-[var(--fg)]"
                        >
                          {item.date.replace(/-/g, ".")}
                        </time>
                        <span className="mt-2.5 inline-flex rounded-full border border-[var(--line)] px-2 py-1 text-[11px] text-[var(--gold)]">
                          {item.category}
                        </span>
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold leading-[1.45] tracking-[-0.015em] text-[var(--fg)] sm:text-[22px]">
                          {item.title}
                        </h2>
                        <p className="mt-2.5 max-w-[760px] text-sm leading-[1.85] text-[var(--muted)]">
                          {item.excerpt}
                        </p>
                      </div>
                      <div className="pt-0.5 md:flex md:justify-end">
                        <ArrowUpRight
                          className="h-5 w-5 text-[var(--brand)]"
                          aria-hidden
                        />
                      </div>
                    </div>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>

          <p className="mt-12 text-sm text-[var(--subtle)] text-center">
            MDX 文章流即将接入；当前显示示例数据。
          </p>
        </Container>
      </section>
    </>
  );
}
