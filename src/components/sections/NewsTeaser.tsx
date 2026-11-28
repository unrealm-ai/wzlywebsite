import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { NEWS_ITEMS } from "@/lib/news";

function formatDate(date: string) {
  return date.replace(/-/g, ".");
}

export function NewsTeaser() {
  const [featured, ...rest] = NEWS_ITEMS;

  return (
    <section className="border-t border-line bg-paper-2/60 py-24 sm:py-36">
      <Container>
        <SectionHeader
          index="04"
          label="News & Insights / 新闻动态"
          title="保持探索的脚步"
          description="产品发布、技术洞察与公司动态。持续记录 AI 从技术探索走向企业应用的过程。"
          action={
            <ButtonLink href="/news" variant="outline">
              查看新闻动态
            </ButtonLink>
          }
        />

        <div className="mt-14 grid gap-4 sm:mt-20 lg:grid-cols-12">
          {featured && (
            <Link
              href={`/news/${featured.slug}`}
              className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[24px] bg-ink p-6 text-white sm:p-10 lg:col-span-7"
            >
              <div
                className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-klein opacity-70 blur-[90px] transition-opacity duration-700 group-hover:opacity-100"
                aria-hidden
              />
              <div className="eyebrow relative flex justify-between text-white/50">
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                <span>{featured.category}</span>
              </div>
              {featured.cover && (
                <div className="relative my-8 overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src={featured.cover.src}
                    alt={featured.cover.alt}
                    width={featured.cover.width}
                    height={featured.cover.height}
                    sizes="(min-width: 1024px) 720px, 100vw"
                    className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
                  />
                </div>
              )}
              <div className="relative">
                <h3 className="max-w-xl text-3xl font-semibold leading-[1.25] tracking-[-0.02em] sm:text-[40px]">
                  {featured.title}
                </h3>
                <p className="mt-5 max-w-lg text-[15px] leading-[1.85] text-white/60">
                  {featured.excerpt}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
                  阅读全文
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden
                  />
                </span>
              </div>
            </Link>
          )}

          <ul className="flex flex-col gap-4 lg:col-span-5">
            {rest.map((item) => (
              <li key={item.slug} className="flex-1">
                <Link
                  href={`/news/${item.slug}`}
                  className="group flex h-full flex-col justify-between gap-8 rounded-[24px] border border-line-strong bg-paper p-6 transition-colors duration-300 hover:border-ink sm:p-8"
                >
                  <div className="eyebrow flex justify-between text-muted">
                    <time dateTime={item.date}>{formatDate(item.date)}</time>
                    <span className="text-klein">{item.category}</span>
                  </div>
                  <div className="flex items-end justify-between gap-6">
                    <div>
                      <h3 className="text-xl font-semibold leading-[1.4] tracking-[-0.01em]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.8] text-muted">
                        {item.excerpt}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
