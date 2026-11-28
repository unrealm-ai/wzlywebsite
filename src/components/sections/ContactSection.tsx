"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { LogoMark } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { SITE } from "@/lib/nav";

/** 全站收尾 CTA：整块电光蓝 */
export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* 剪贴板不可用时忽略 */
    }
  };

  return (
    <section className="relative isolate overflow-hidden bg-klein text-white">
      <LogoMark className="pointer-events-none absolute -top-[18%] -right-[12%] -z-10 h-[140%] w-auto text-white/[0.07]" />

      <Container className="py-24 sm:py-36">
        <div className="eyebrow flex items-center justify-between border-t border-white/25 pt-4 text-white/70">
          <span className="flex items-center gap-3">
            <span className="h-2 w-2 bg-white" aria-hidden />
            Contact / 商务联系
          </span>
          <span>(06)</span>
        </div>

        <h2 className="display mt-14 text-[clamp(3rem,8.6vw,8.75rem)] leading-[0.98] sm:mt-20">
          一起开启
          <br />
          AI 落地之旅
        </h2>

        <div className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-12 lg:items-end">
          <p className="max-w-md text-lg leading-[1.8] text-white/80 lg:col-span-5">
            无论你是想从 0 开始探索，还是已经规划好场景需要落地，我们都可以一起开始。
          </p>

          <div className="lg:col-span-7">
            <div className="flex flex-col gap-4 border-b border-white/30 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow text-white/60">商务邮箱</span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-2 block text-[clamp(1.375rem,2.8vw,2.5rem)] font-medium tracking-[-0.02em] underline-offset-[6px] hover:underline"
                >
                  {SITE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-white/40 px-4 text-sm transition-colors hover:bg-white hover:text-klein sm:self-auto"
              >
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden />
                )}
                <span aria-live="polite">{copied ? "已复制" : "复制邮箱"}</span>
              </button>
            </div>

            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <dl className="flex gap-10 text-sm">
                <div>
                  <dt className="eyebrow text-white/60">公司地址</dt>
                  <dd className="mt-1.5">中国 · 杭州</dd>
                </div>
                <div>
                  <dt className="eyebrow text-white/60">合作方向</dt>
                  <dd className="mt-1.5">产品咨询 · 企业方案 · 技术合作</dd>
                </div>
              </dl>
              <ButtonLink href="/contact" variant="white" size="lg">
                发送合作需求
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
