import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";

export const PRINCIPLES = [
  {
    num: "01",
    en: "Research",
    title: "研究先行",
    desc: "持续跟踪模型推理、多智能体协同与工具调用，把前沿能力转化为可验证的技术路径。",
  },
  {
    num: "02",
    en: "Engineering",
    title: "工程收敛",
    desc: "以系统架构、可观测和稳定性为约束，让 AI 能力真正进入生产环境。",
  },
  {
    num: "03",
    en: "Delivery",
    title: "产品落地",
    desc: "从用户场景出发，把复杂技术转化为清晰、可靠、可持续使用的产品体验。",
  },
] as const;

export function AboutBand() {
  return (
    <section className="py-24 sm:py-36">
      <Container>
        <div className="eyebrow flex items-center justify-between border-t border-line pt-4 text-muted">
          <span className="flex items-center gap-3">
            <span className="h-2 w-2 bg-klein" aria-hidden />
            About / 关于我们
          </span>
          <span>(05)</span>
        </div>

        <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display text-[clamp(2.25rem,4.4vw,4rem)]">
              一群把未知
              <br />
              <span className="text-klein">变成系统的人</span>
            </h2>
            <ButtonLink href="/about" variant="outline" className="mt-10">
              认识团队
            </ButtonLink>
          </div>

          <div className="lg:col-span-8">
            <p className="text-[clamp(1.375rem,2.3vw,2.125rem)] leading-[1.6] font-medium tracking-[-0.015em] text-ink">
              我们相信，AI 的价值不在于一次惊艳演示，而在于能否
              <span className="text-klein">被组织稳定地使用、持续地治理</span>
              ，并在真实工作流中产生确定结果。
            </p>
            <p className="mt-8 max-w-2xl text-[15px] leading-[1.9] text-muted">
              未知领域由研究、工程与产品团队共同组成，专注于把大模型与智能体技术转化为企业可落地、可治理、可持续运行的产品。因此，我们同时关注模型能力、工程系统与产品体验：既向前探索边界，也向内打磨可靠性。
            </p>

            <ol className="mt-14 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-3">
              {PRINCIPLES.map((p) => (
                <li key={p.num} className="bg-paper p-6 sm:p-7">
                  <div className="eyebrow flex justify-between text-subtle">
                    <span className="text-klein">{p.num}</span>
                    <span>{p.en}</span>
                  </div>
                  <h3 className="mt-10 text-xl font-semibold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-[1.85] text-muted">
                    {p.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
