import { Container } from "@/components/layout/Container";

interface PageHeroProps {
  eyebrow: string;
  index?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  aside?: React.ReactNode;
}

/** 内页通用 Hero：与首页同一套网格与排版语言 */
export function PageHero({
  eyebrow,
  index,
  title,
  description,
  aside,
}: PageHeroProps) {
  return (
    <section className="pt-16">
      <Container>
        <div className="eyebrow flex items-center justify-between gap-4 border-b border-line py-4 text-muted">
          <span className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-klein" aria-hidden />
            {eyebrow}
          </span>
          {index && <span>{index}</span>}
        </div>

        <h1 className="display mt-14 max-w-[16ch] animate-rise text-[clamp(2.75rem,7.4vw,7.5rem)] leading-[1] sm:mt-20">
          {title}
        </h1>

        {(description || aside) && (
          <div className="mt-12 grid animate-rise gap-8 border-b border-line pb-16 [animation-delay:140ms] sm:mt-16 sm:pb-20 lg:grid-cols-12 lg:items-end">
            {description && (
              <p className="max-w-xl text-lg leading-[1.8] text-muted sm:text-xl lg:col-span-6">
                {description}
              </p>
            )}
            {aside && (
              <div className="lg:col-span-5 lg:col-start-8">{aside}</div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
