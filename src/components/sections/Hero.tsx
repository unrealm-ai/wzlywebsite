import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FieldCanvas } from "@/components/visual/FieldCanvas";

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

export function Hero() {
  return (
    <section className="relative pt-16">
      <Container>
        {/* 元信息行 */}
        <div className="eyebrow flex items-center justify-between gap-4 border-b border-line py-4 text-muted">
          <span className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping bg-klein opacity-60" />
              <span className="relative inline-flex h-2 w-2 bg-klein" />
            </span>
            Enterprise AI · Agents
          </span>
          <span className="hidden sm:inline">未知领域 / Unrealm AI</span>
          <span>Hangzhou · CN</span>
        </div>

        <h1 className="display mt-10 text-[clamp(3.4rem,10.4vw,10.5rem)] leading-[0.98] sm:mt-14">
          <span className="block animate-rise">让智能</span>
          <span className="block animate-rise [animation-delay:120ms]">
            真正进入<span className="text-klein">业务</span>
            <span className="text-klein">.</span>
          </span>
        </h1>

        <div className="mt-10 grid animate-rise gap-8 pb-12 [animation-delay:240ms] sm:mt-12 sm:pb-16 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-lg leading-[1.8] text-muted sm:text-xl lg:col-span-6">
            把前沿模型能力，转化为
            <span className="text-ink">可治理、可交付、可持续运行</span>
            的企业智能生产力。
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end">
            <ButtonLink href="/products" size="lg">
              探索产品矩阵
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="outline">
              预约商务交流
            </ButtonLink>
          </div>
        </div>
      </Container>

      {/* 生成式视觉：从能力到交付 */}
      <Container>
        <div className="relative isolate animate-rise overflow-hidden rounded-[28px] bg-ink text-white [animation-delay:360ms]">
          <div className="relative h-[380px] sm:h-[clamp(500px,66vh,700px)]">
            <FieldCanvas className="absolute inset-0" />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-ink via-ink/70 to-transparent"
              aria-hidden
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 p-6 sm:p-8">
              <div className="eyebrow flex justify-between text-white/45">
                <span>Fig.01 — Our Approach</span>
                <span>01 — 03</span>
              </div>
              <h2 className="mt-6 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                从能力到交付
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-[1.8] text-white/55">
                让模型能力经过工程化组织，成为真正进入业务流程的可靠系统。
              </p>
            </div>
          </div>

          <ol className="relative grid border-t border-line-dark bg-ink/70 backdrop-blur-md sm:absolute sm:inset-x-0 sm:bottom-0 sm:grid-cols-3">
            {APPROACH_STEPS.map((step) => (
              <li
                key={step.index}
                className="border-line-dark p-6 not-first:border-t sm:p-8 sm:not-first:border-t-0 sm:not-first:border-l"
              >
                <div className="flex items-center gap-3 font-mono text-xs text-klein-soft">
                  <span className="h-2 w-2 bg-klein" aria-hidden />
                  {step.index}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm text-white/50">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
