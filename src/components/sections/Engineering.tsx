import { Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { cn } from "@/lib/utils";

const ARCH_LAYERS = [
  { index: "L3", label: "业务层", desc: "流程 · 场景 · 应用", highlight: false },
  { index: "L2", label: "Agent 层", desc: "规划 · 工具调用 · 执行", highlight: true },
  { index: "L1", label: "模型 + 数据层", desc: "多模型路由 · 知识 · 上下文", highlight: false },
] as const;

const PLATFORM_ITEMS = ["治理", "审计", "可观测", "运维"] as const;

const CAPABILITIES = ["可治理", "可交付", "可持续"] as const;

/** 层与层之间的数据流动连接线 */
function Connector() {
  return (
    <div className="relative mx-auto flex h-10 w-full max-w-[60%] justify-between" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span key={i} className="relative h-full w-px overflow-hidden bg-white/10">
          <span
            className="absolute inset-x-0 top-0 h-1/3 animate-flow bg-linear-to-b from-transparent via-klein-soft to-transparent"
            style={{ animationDelay: `${i * 0.6}s` }}
          />
        </span>
      ))}
    </div>
  );
}

export function Engineering() {
  return (
    <section className="bg-ink py-24 text-white sm:py-36">
      <Container>
        <SectionHeader
          tone="dark"
          index="02"
          label="Engineering / 工程能力"
          title={
            <>
              不止于模型调用，
              <br />
              <span className="text-white/40">更关注系统如何工作</span>
            </>
          }
          description="企业级 AI 的价值不只在于模型回答得多好，更在于它能否接入真实业务、稳定执行任务、被团队理解和管理，并在持续使用中不断优化。"
        />

        <div className="mt-14 grid gap-4 sm:mt-20 lg:grid-cols-12">
          {/* 架构图 */}
          <div className="rounded-[24px] border border-line-dark bg-ink-2 p-4 sm:p-6 lg:col-span-9">
            <div className="eyebrow flex justify-between px-1 pb-5 text-white/40">
              <span>Unrealm AI System</span>
              <span>Architecture / 01</span>
            </div>

            {ARCH_LAYERS.map((layer, idx) => (
              <div key={layer.label}>
                {idx > 0 && <Connector />}
                <div
                  className={cn(
                    "grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-1 rounded-2xl px-5 py-6 sm:grid-cols-[56px_1fr_auto] sm:px-7 sm:py-8",
                    layer.highlight
                      ? "bg-klein text-white"
                      : "border border-line-dark bg-ink-3/60",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-xs",
                      layer.highlight ? "text-white/70" : "text-white/40",
                    )}
                  >
                    {layer.index}
                  </span>
                  <span className="text-xl font-semibold tracking-[-0.01em] sm:text-2xl">
                    {layer.label}
                  </span>
                  <span
                    className={cn(
                      "col-start-2 text-sm sm:col-start-auto",
                      layer.highlight ? "text-white/80" : "text-white/50",
                    )}
                  >
                    {layer.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* 平台侧栏 */}
          <aside className="flex flex-col rounded-[24px] border border-line-dark p-6 sm:p-7 lg:col-span-3">
            <div className="eyebrow flex justify-between text-white/40">
              <span>Platform</span>
              <span>贯穿全程</span>
            </div>
            <ul className="mt-6 flex-1 divide-y divide-white/10 border-y border-line-dark">
              {PLATFORM_ITEMS.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-5 text-lg"
                >
                  <span>{item}</span>
                  <span className="font-mono text-xs text-white/35">
                    P{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-white/45">
              治理、审计、可观测与运维能力横向贯穿每一层。
            </p>
          </aside>
        </div>

        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-2">
            {CAPABILITIES.map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm"
              >
                <Check className="h-3.5 w-3.5 text-klein-soft" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
          <p className="eyebrow text-white/40">
            业务驱动 · Agent 编排 · 模型与数据支撑 · 平台能力贯穿全程
          </p>
        </div>
      </Container>
    </section>
  );
}
