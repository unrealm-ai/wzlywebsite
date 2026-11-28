import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "@/components/brand/Logo";
import { NAV_ITEMS, SITE } from "@/lib/nav";
import { PRODUCTS } from "@/lib/products";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <Container className="pt-20 pb-8 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[15px] leading-[1.9] text-white/55">
              把不确定的前沿模型能力，变成可治理、可交付、可持续运行的智能生产力。
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow text-white/40">导航</p>
              <ul className="mt-5 space-y-3 text-[15px]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-white/75 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-white/40">产品</p>
              <ul className="mt-5 space-y-3 text-[15px]">
                {PRODUCTS.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/products#${product.id}`}
                      className="text-white/75 transition-colors hover:text-white"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow text-white/40">联系</p>
              <ul className="mt-5 space-y-3 text-[15px]">
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-all text-white/75 transition-colors hover:text-white"
                  >
                    {SITE.email}
                  </a>
                </li>
                <li className="text-white/75">中国 · 杭州</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 超大字标 */}
        <div
          aria-hidden
          className="mt-20 select-none whitespace-nowrap text-[clamp(4.5rem,19.5vw,19rem)] leading-[0.78] font-semibold tracking-[-0.065em] text-white/[0.07] sm:mt-28"
        >
          UNREALM
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line-dark pt-6 font-mono text-[11px] tracking-[0.06em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {SITE.copyrightYear} 未知领域 AI · UNREALM AI
          </span>
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            浙ICP备2023040519号-2
          </a>
          <span>让智能真正进入业务</span>
        </div>
      </Container>
    </footer>
  );
}
