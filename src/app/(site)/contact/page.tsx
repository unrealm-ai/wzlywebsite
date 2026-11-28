import { ArrowUpRight, Mail, MapPin, MessageSquare } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/nav";

export const metadata = buildPageMetadata({
  title: "商务联系",
  description:
    "了解未知领域如何帮助你的团队落地 AI 与智能体技术 —— 商务合作、技术咨询、产品演示均可联系我们。",
  path: "/contact",
});

const CONTACTS = [
  {
    icon: Mail,
    label: "商务邮箱",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: MessageSquare,
    label: "合作方向",
    value: "产品咨询 · 企业方案 · 技术合作",
  },
  {
    icon: MapPin,
    label: "公司地址",
    value: "中国 · 杭州",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact / 商务联系"
        index="Reply within 1 business day"
        title={
          <>
            一起开启
            <br />
            <span className="text-klein">AI 落地之旅</span>
          </>
        }
        description="不论你是想从 0 开始探索，还是已经规划好场景需要落地，我们都可以一起开始。"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12">
            {/* 左：联系方式 */}
            <aside className="lg:col-span-4">
              <ul className="border-t border-line">
                {CONTACTS.map((c) => {
                  const Icon = c.icon;
                  const inner = (
                    <>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-paper-2 text-klein">
                        <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="eyebrow block text-muted">{c.label}</span>
                        <span className="mt-1 block break-all text-[17px] font-medium">
                          {c.value}
                        </span>
                      </span>
                      {c.href && (
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-klein"
                          aria-hidden
                        />
                      )}
                    </>
                  );
                  return (
                    <li key={c.label} className="border-b border-line">
                      {c.href ? (
                        <a href={c.href} className="group flex items-center gap-4 py-6">
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 py-6">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-10 rounded-[24px] bg-ink p-6 text-white sm:p-8">
                <p className="eyebrow text-white/50">Response</p>
                <p className="mt-4 text-2xl leading-[1.4] font-medium">
                  我们会在 1 个工作日内与你取得联系。
                </p>
              </div>
            </aside>

            {/* 右：表单 */}
            <div id="contact-form" className="lg:col-span-7 lg:col-start-6">
              <div className="eyebrow flex justify-between border-t border-ink pt-4 text-ink">
                <span>发送合作需求</span>
                <span className="text-muted">Form / 01</span>
              </div>
              <div className="mt-10">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
