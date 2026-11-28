import { BookOpenText, Boxes, UsersRound, Workflow } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";

const USE_CASES = [
  {
    title: "知识与研究",
    desc: "连接内部知识与外部信息，辅助检索、归纳、分析和内容生产。",
    icon: BookOpenText,
  },
  {
    title: "流程自动化",
    desc: "将重复、规则明确的工作拆解为可执行任务，减少人工切换成本。",
    icon: Workflow,
  },
  {
    title: "团队协作",
    desc: "让 AI 员工进入团队工作流，协助处理日常任务与跨角色协作。",
    icon: UsersRound,
  },
  {
    title: "模型工程",
    desc: "统一管理模型接入、提示词与运行情况，支持持续迭代。",
    icon: Boxes,
  },
] as const;

export function UseCases() {
  return (
    <section className="py-24 sm:py-36">
      <Container>
        <SectionHeader
          index="03"
          label="Use Cases / 应用场景"
          title={
            <>
              让 AI 进入
              <br />
              真实工作现场
            </>
          }
          description="从知识密集型工作到重复流程自动化，从团队协作到企业内部系统集成，围绕真实任务设计 AI 能力。"
        />

        <ul className="mt-14 grid border-t border-l border-line sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {USE_CASES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden border-r border-b border-line p-6 sm:p-8"
              >
                {/* 悬停时自下而上的电光蓝填充 */}
                <span
                  className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-klein transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100"
                  aria-hidden
                />
                <div className="relative flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-paper-2 text-klein transition-colors duration-500 group-hover:bg-white">
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                  </span>
                  <span className="font-mono text-xs text-subtle transition-colors duration-500 group-hover:text-white/70">
                    0{idx + 1}
                  </span>
                </div>
                <div className="relative">
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] transition-colors duration-500 group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.85] text-muted transition-colors duration-500 group-hover:text-white/80">
                    {item.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
