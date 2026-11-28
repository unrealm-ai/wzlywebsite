import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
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
        eyebrow="News / 新闻动态"
        index={`${NEWS_ITEMS.length} Articles`}
        title="保持探索的脚步"
        description="产品发布、技术洞察与公司动态。"
      />

      <section className="pb-24 sm:pb-36">
        <Container>
          <ul>
            {NEWS_ITEMS.map((item, idx) => (
              <li key={item.slug} className="border-b border-line">
                <Link
                  href={`/news/${item.slug}`}
                  className="group relative grid gap-4 py-10 sm:py-12 lg:grid-cols-12 lg:items-baseline lg:gap-8"
                >
                  <div className="eyebrow flex gap-6 text-muted lg:col-span-3 lg:flex-col lg:gap-2">
                    <time dateTime={item.date} className="text-ink">
                      {item.date.replace(/-/g, ".")}
                    </time>
                    <span className="text-klein">{item.category}</span>
                  </div>
                  <div className="lg:col-span-8">
                    <h2 className="text-[clamp(1.5rem,2.8vw,2.5rem)] leading-[1.3] font-semibold tracking-[-0.02em] transition-colors group-hover:text-klein">
                      {item.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-[15px] leading-[1.85] text-muted">
                      {item.excerpt}
                    </p>
                    {item.cover && (
                      <div className="mt-8 max-w-3xl overflow-hidden rounded-[20px] bg-ink">
                        <Image
                          src={item.cover.src}
                          alt={item.cover.alt}
                          width={item.cover.width}
                          height={item.cover.height}
                          sizes="(min-width: 1024px) 768px, 100vw"
                          className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
                        />
                      </div>
                    )}
                  </div>
                  <div className="hidden lg:col-span-1 lg:flex lg:justify-end">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-klein group-hover:bg-klein group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                  <span className="sr-only">第 {idx + 1} 篇</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
