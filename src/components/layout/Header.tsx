"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Container } from "./Container";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { NAV_ITEMS, SITE } from "@/lib/nav";
import { cn } from "@/lib/utils";

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

const getScrolled = () => window.scrollY > 8;
const getServerScrolled = () => false;

function normalize(path: string) {
  return path.length > 1 ? path.replace(/\/$/, "") : path;
}

export function Header() {
  const pathname = normalize(usePathname() || "/");
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolled,
    getServerScrolled,
  );
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const desktopItems = NAV_ITEMS.filter(
    (item) => item.href !== "/" && item.href !== "/contact",
  );

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        scrolled || open
          ? "border-line bg-paper/85 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-paper/0",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav
          aria-label="主导航"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex"
        >
          {desktopItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-2 text-[14px] transition-colors",
                isActive(item.href)
                  ? "text-ink"
                  : "text-muted hover:text-ink",
              )}
            >
              {item.label}
              {isActive(item.href) && (
                <span
                  className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 bg-klein"
                  aria-hidden
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="/contact" className="hidden md:inline-flex">
            商务联系
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "关闭菜单" : "打开菜单"}
            className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-ink md:hidden"
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden />
            ) : (
              <Menu className="h-4 w-4" aria-hidden />
            )}
          </button>
        </div>
      </Container>
    </header>

      {/* 移动端全屏菜单（放在 header 外：header 的 backdrop-filter 会成为 fixed 子元素的包含块） */}
      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-paper md:hidden",
          "transition-[opacity,visibility] duration-300",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <Container className="flex h-full flex-col justify-between pt-6 pb-10">
          <nav aria-label="主导航（移动端）">
            <ul className="border-t border-line">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-baseline justify-between py-5",
                      isActive(item.href) ? "text-klein" : "text-ink",
                    )}
                  >
                    <span className="text-3xl font-semibold tracking-[-0.02em]">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-subtle">
                      0{idx + 1}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={`mailto:${SITE.email}`}
            className="flex items-center justify-between rounded-2xl bg-klein p-5 text-white"
          >
            <span>
              <span className="eyebrow block text-white/60">商务邮箱</span>
              <span className="mt-1 block text-lg font-medium">
                {SITE.email}
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5" aria-hidden />
          </a>
        </Container>
      </div>
    </>
  );
}
