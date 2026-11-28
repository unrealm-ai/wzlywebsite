import Image from "next/image";
import type { ArticleBlock } from "@/lib/news";

/** 支持 **加粗** 的极简行内渲染 */
function Inline({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-ink">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="article-body">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "lead":
            return (
              <p
                key={i}
                className="text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.75] font-medium text-ink"
              >
                <Inline text={block.text} />
              </p>
            );
          case "p":
            return (
              <p key={i} className="text-[17px] leading-[2] text-ink/75">
                <Inline text={block.text} />
              </p>
            );
          case "h2":
            return (
              <div key={i} className="article-h2 border-t border-line pt-8">
                {block.eyebrow && (
                  <p className="eyebrow flex items-center gap-2.5 text-klein">
                    <span className="h-2 w-2 bg-klein" aria-hidden />
                    {block.eyebrow}
                  </p>
                )}
                <h2 className="mt-4 text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.3] font-semibold tracking-[-0.02em] text-ink">
                  {block.text}
                </h2>
              </div>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-[3px] border-klein py-1 pl-6 text-[clamp(1.125rem,1.8vw,1.375rem)] leading-[1.7] font-medium text-ink"
              >
                <Inline text={block.text} />
              </blockquote>
            );
          case "statement":
            return (
              <div
                key={i}
                className="article-wide rounded-[24px] bg-ink px-6 py-10 text-white sm:px-12 sm:py-14"
              >
                {block.eyebrow && (
                  <p className="eyebrow text-white/50">{block.eyebrow}</p>
                )}
                <p className="mt-4 text-[clamp(1.75rem,4vw,3rem)] leading-[1.2] font-semibold tracking-[-0.03em]">
                  <Inline text={block.text} />
                </p>
              </div>
            );
          case "figure":
            return (
              <figure key={i} className="article-wide">
                <div className="overflow-hidden rounded-[20px] border border-line bg-white">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    width={block.width}
                    height={block.height}
                    unoptimized={block.animated}
                    sizes="(min-width: 1100px) 1040px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                {block.caption && (
                  <figcaption className="mt-4 text-sm leading-[1.8] text-muted">
                    <Inline text={block.caption} />
                  </figcaption>
                )}
              </figure>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
