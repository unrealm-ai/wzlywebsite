import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { PageHero } from "@/components/sections/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { PRINCIPLES } from "@/components/sections/AboutBand";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "关于我们",
  description:
    "未知领域（unrealm-ai）由 AI 研究、工程与产品团队组成，致力于把前沿智能技术真正落地。",
  path: "/about",
});

const TEAM_MEMBERS = [
  {
    photo: "/team/yan-su.webp",
    name: "严肃",
    title: "AI Native 产品与技术负责人",
    focus: "全面负责公司 AI Native 产品与技术，主导制定公司 AI Native 战略方向，推动产品创新与技术落地。",
  },
  {
    photo: "/team/hu-jian-v2.webp",
    name: "胡健",
    title: "首席研究员",
    focus: "负责大模型与智能体的前沿研究，制定算法研究路线，推动关键技术验证与研究成果转化。",
  },
  {
    photo: "/team/wu-hao.webp",
    name: "吴昊",
    title: "研究员",
    focus: "专注模型能力与智能体方法研究，开展实验评估与应用场景探索，连接前沿技术与实际业务需求。",
  },
  {
    photo: "/team/wang-kai.webp",
    name: "王凯",
    title: "产品总监",
    focus: "负责产品规划与用户体验，深入识别行业需求，将 AI 能力转化为清晰、易用且有业务价值的产品。",
  },
  {
    photo: "/team/chen-junwen-v2.webp",
    name: "陈俊文",
    title: "AI 工程技术总监",
    focus: "负责 AI 工程体系、平台架构与生产化落地；负责核心系统工程、工具链与稳定性建设。",
  },
] as const;

const MILESTONES = [
  { year: "2024", title: "公司创立", desc: "由 AI 研究、工程与产品团队共同发起。" },
  { year: "2025", title: "首款产品发布", desc: "unrealm-ai Atlas 1.0 上线，服务首批企业客户。" },
  { year: "2026", title: "智能体平台公测", desc: "Agent Cloud 与 Compass 行业助手发布。" },
] as const;

const APPROACH_STEPS = [
  { index: "01", title: "研究判断", desc: "探索模型推理、多智能体协同与工具调用" },
  { index: "02", title: "工程实现", desc: "以系统架构、可观测与稳定性为基础" },
  { index: "03", title: "产品交付", desc: "从真实场景出发，打磨可靠的产品体验" },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About / 关于未知领域"
        index="Est. 2024"
        title={
          <>
            一群把未知
            <br />
            <span className="text-klein">变成系统的人</span>
          </>
        }
        description="让前沿 AI 能力，经过研究、工程与产品的协同，成为企业可以持续使用的系统。"
        aside={
          <ol className="border-t border-line">
            {APPROACH_STEPS.map((step) => (
              <li
                key={step.index}
                className="grid grid-cols-[40px_1fr] gap-x-4 border-b border-line py-4"
              >
                <span className="font-mono text-xs leading-7 text-klein">
                  {step.index}
                </span>
                <div>
                  <p className="font-medium">{step.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        }
      />

      {/* 使命 */}
      <section className="py-24 sm:py-36">
        <Container>
          <SectionHeader
            index="01"
            label="Mission / 使命"
            title="让可靠的 AI，进入真实业务现场"
          />
          <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-12">
            <div className="space-y-6 text-lg leading-[1.9] text-muted lg:col-span-6 lg:col-start-7">
              <p>
                <span className="text-ink">
                  我们相信，AI 的价值不在于一次惊艳演示，
                </span>
                而在于能否被组织稳定地使用、持续地治理，并在真实工作流中产生确定结果。
              </p>
              <p>
                因此，未知领域同时关注模型能力、工程系统和产品体验：既向前探索边界，也向内打磨可靠性。
              </p>
            </div>
          </div>

          <ol className="mt-16 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:mt-24 lg:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <li
                key={p.num}
                className="flex min-h-[300px] flex-col justify-between bg-paper p-6 sm:p-8"
              >
                <div className="eyebrow flex justify-between text-subtle">
                  <span className="text-klein">{p.num}</span>
                  <span>{p.en}</span>
                </div>
                <div>
                  <h3 className="text-3xl font-semibold tracking-[-0.02em]">
                    {p.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-[15px] leading-[1.85] text-muted">
                    {p.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 团队 */}
      <section id="team" className="bg-ink py-24 text-white sm:py-36">
        <Container>
          <SectionHeader
            tone="dark"
            index="02"
            label="Team / 团队介绍"
            title="团队介绍"
            description="小而扎实的核心团队，把研究判断、工程能力和产品直觉放在同一张桌上协作。"
          />

          <ul className="mt-14 grid gap-4 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member, idx) => (
              <li
                key={member.name}
                className="group overflow-hidden rounded-[24px] border border-line-dark bg-ink-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={member.photo}
                    alt={`${member.name}的 AI 生成示意照片`}
                    width={768}
                    height={768}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover grayscale transition-[filter,transform] duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <span className="eyebrow absolute top-4 left-4 rounded-full bg-ink/70 px-2.5 py-1 text-white/80 backdrop-blur">
                    0{idx + 1}
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="text-2xl font-semibold">{member.name}</h3>
                  <p className="mt-1.5 text-sm text-klein-soft">
                    {member.title}
                  </p>
                  <p className="mt-5 text-sm leading-[1.85] text-white/55">
                    {member.focus}
                  </p>
                </div>
              </li>
            ))}

            {/* 第六格：品牌块，补齐网格 */}
            <li className="relative isolate flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[24px] bg-klein p-6 sm:p-7">
              <span className="eyebrow text-white/70">Research · Engineering · Delivery</span>
              <p className="text-2xl leading-[1.5] font-medium tracking-[-0.01em]">
                研究判断、工程能力和产品直觉，放在同一张桌上。
              </p>
            </li>
          </ul>
        </Container>
      </section>

      {/* 发展历程 */}
      <section className="py-24 sm:py-36">
        <Container>
          <SectionHeader index="03" label="Timeline / 发展历程" title="发展历程" />

          <ol className="relative mt-14 grid gap-10 sm:mt-20 lg:grid-cols-3 lg:gap-6">
            <span
              className="absolute top-[7px] right-0 left-0 hidden h-px bg-line-strong lg:block"
              aria-hidden
            />
            {MILESTONES.map((item, idx) => (
              <li key={item.year} className="relative">
                <span
                  className={
                    idx === MILESTONES.length - 1
                      ? "relative block h-[15px] w-[15px] bg-klein"
                      : "relative block h-[15px] w-[15px] border border-ink bg-paper"
                  }
                  aria-hidden
                />
                <p className="mt-8 font-mono text-[clamp(3rem,6vw,5.5rem)] leading-none font-medium tracking-[-0.06em]">
                  {item.year}
                </p>
                <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 max-w-xs text-[15px] leading-[1.8] text-muted">
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ContactSection />
    </>
  );
}
