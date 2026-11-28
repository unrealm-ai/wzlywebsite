import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ArticleBody } from "@/components/article/ArticleBody";
import { ButtonLink } from "@/components/ui/Button";
import { NEWS_ITEMS, getNewsItem } from "@/lib/news";
import { buildPageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return NEWS_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const item = getNewsItem(slug);

  return buildPageMetadata({
    title: item ? `新闻 · ${item.title}` : `新闻 · ${slug}`,
    description: item?.excerpt,
    path: `/news/${slug}`,
    image: item?.cover?.src,
  });
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getNewsItem(slug);

  if (!item) {
    notFound();
  }

  const index = NEWS_ITEMS.findIndex((n) => n.slug === slug);
  const newer = index > 0 ? NEWS_ITEMS[index - 1] : undefined;
  const older = index < NEWS_ITEMS.length - 1 ? NEWS_ITEMS[index + 1] : undefined;

  return (
    <article className="pt-16">
      <Container>
        <div className="eyebrow flex items-center justify-between gap-4 border-b border-line py-4 text-muted">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            返回新闻列表
          </Link>
          <span className="text-klein">{item.category}</span>
        </div>
      </Container>

      <Container width="narrow">
        <header className="mx-auto max-w-[720px] pt-16 pb-12 sm:pt-24">
          <time
            dateTime={item.date}
            className="eyebrow block text-muted"
          >
            {item.date.replace(/-/g, ".")}
          </time>
          <h1 className="display mt-6 animate-rise text-[clamp(2.25rem,5vw,4rem)] leading-[1.15]">
            {item.title}
          </h1>
          <p className="mt-8 text-xl leading-[1.75] text-ink/80">
            {item.excerpt}
          </p>
          {item.links && item.links.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-3">
              {item.links.map((link, lIdx) => (
                <ButtonLink
                  key={link.href}
                  href={link.href}
                  variant={lIdx === 0 ? "ink" : "outline"}
                >
                  {link.label}
                </ButtonLink>
              ))}
            </div>
          )}
        </header>

        {item.cover && (
          <div className="article-wide mb-16 overflow-hidden rounded-[24px] bg-ink">
            <Image
              src={item.cover.src}
              alt={item.cover.alt}
              width={item.cover.width}
              height={item.cover.height}
              priority
              sizes="(min-width: 1100px) 1040px, 100vw"
              className="h-auto w-full"
            />
          </div>
        )}

        <div className="mx-auto max-w-[720px] border-t border-line pt-12 pb-20">
          {item.body ? (
            <ArticleBody blocks={item.body} />
          ) : (
            <div className="prose-article">
              <p>
                未知领域专注于大模型与智能体技术，把前沿研究转化为可落地的产品。我们相信下一代生产力源自人与智能体的协作。
              </p>
              <blockquote>探索未知，定义边界 —— 这是我们正在做的事。</blockquote>
            </div>
          )}

          {item.source && (
            <p className="mt-16 border-t border-line pt-6 text-sm text-muted">
              本文首发于
              <a
                href={item.source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-1 text-klein underline-offset-4 hover:underline"
              >
                {item.source.label}
              </a>
              。
            </p>
          )}
        </div>
      </Container>

      <Container>
        <nav
          aria-label="更多文章"
          className="grid border-t border-line sm:grid-cols-2"
        >
          {newer ? (
            <Link
              href={`/news/${newer.slug}`}
              className="group flex flex-col gap-3 border-b border-line py-10 sm:border-r sm:border-b-0 sm:pr-10"
            >
              <span className="eyebrow inline-flex items-center gap-2 text-muted">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                较新
              </span>
              <span className="text-xl font-semibold leading-[1.4] transition-colors group-hover:text-klein">
                {newer.title}
              </span>
            </Link>
          ) : (
            <span className="hidden sm:block sm:border-r sm:border-line" />
          )}
          {older && (
            <Link
              href={`/news/${older.slug}`}
              className="group flex flex-col items-end gap-3 py-10 text-right sm:pl-10"
            >
              <span className="eyebrow inline-flex items-center gap-2 text-muted">
                更早
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </span>
              <span className="text-xl font-semibold leading-[1.4] transition-colors group-hover:text-klein">
                {older.title}
              </span>
            </Link>
          )}
        </nav>
      </Container>
    </article>
  );
}
