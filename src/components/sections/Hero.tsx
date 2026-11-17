import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";

const APPROACH_STEPS = [
  {
    index: "01",
    title: "模型能力",
    desc: "模型接入 · 企业知识 · 工具能力",
  },
  {
    index: "02",
    title: "工程实现",
    desc: "Agent 编排 · 数据治理 · 系统集成",
  },
  {
    index: "03",
    title: "业务交付",
    desc: "可治理 · 可交付 · 可持续运行",
  },
] as const;

const HERO_PROOFS = [
  ["AI Agent", "产品方向"],
  ["模型 · 工程 · 场景", "核心能力"],
  ["业务落地", "交付目标"],
] as const;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--line)] bg-[var(--bg)]">
      {/* 背景网格 */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(28,42,72,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(28,42,72,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse, black, transparent 72%)",
        }}
        aria-hidden
      />

      <Container>
        <div className="grid min-h-[calc(100svh-4rem)] items-center gap-12 py-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:py-16">
          {/* 左：文案 */}
          <div className="hero-copy">
            <p className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              <span className="h-px w-8 bg-[var(--gold)]" aria-hidden />
              Enterprise AI
            </p>
            <h1 className="hero-title">
              让智能
              <br />
              真正进入<span className="accent">业务</span>
            </h1>
            <p className="hero-desc">
              把前沿模型能力，转化为可治理、可交付、可持续运行的企业智能生产力。
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href="/products"
                size="lg"
                style={{ backgroundColor: "#111315", color: "#fff" }}
              >
                探索产品矩阵
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
              <ButtonLink
                href="/contact"
                size="lg"
                variant="outline"
                style={{
                  backgroundColor: "rgba(255,255,255,0.62)",
                  color: "#111315",
                }}
              >
                预约商务交流
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </div>

            {/* <dl className="mt-12 grid max-w-xl grid-cols-3 border-t border-[var(--line)]">
              {HERO_PROOFS.map(([value, label], idx) => (
                <div
                  key={label}
                  className="py-5 pr-6 [&:not(:first-child)]:border-l [&:not(:first-child)]:border-[var(--line)] [&:not(:first-child)]:pl-6"
                >
                  <dt className="text-[13px] text-[var(--muted)]">{label}</dt>
                  <dd className="mt-1.5 text-lg font-semibold tracking-tight text-[var(--fg)] sm:text-[23px]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl> */}
          </div>

          {/* 右：从能力到交付 · 流程面板 */}
          <section className="approach-panel" aria-labelledby="approachTitle">
            <div className="approach-head">
              <div className="approach-meta">
                <span>OUR APPROACH</span>
                <span>01 — 03</span>
              </div>
              <h2 id="approachTitle">从能力到交付</h2>
              <p>
                让模型能力经过工程化组织，成为真正进入业务流程的可靠系统。
              </p>
            </div>

            <div className="approach-steps">
              {APPROACH_STEPS.map((step) => (
                <article key={step.index} className="approach-step">
                  <span className="approach-index">{step.index}</span>
                  <div className="approach-step-copy">
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                  <span className="approach-arrow" aria-hidden="true">
                    ↗
                  </span>
                </article>
              ))}
            </div>

            {/* <div className="approach-foot">
              <span>MODEL</span>
              <i />
              <span>ENGINEERING</span>
              <i />
              <span>DELIVERY</span>
            </div> */}
          </section>
        </div>
      </Container>
    </section>
  );
}
