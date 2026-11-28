import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 items-center pt-16">
        <Container className="py-24 sm:py-36">
          <p className="eyebrow flex items-center gap-2.5 text-muted">
            <span className="h-2 w-2 bg-klein" aria-hidden />
            Error / 404
          </p>
          <h1 className="display mt-10 text-[clamp(3rem,9vw,9rem)] leading-[0.98]">
            这里仍是
            <br />
            <span className="text-klein">未知领域.</span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-[1.8] text-muted">
            你访问的页面不存在或已被移动。
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/" size="lg">
              返回首页
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="outline">
              商务联系
            </ButtonLink>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
