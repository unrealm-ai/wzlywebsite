"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/nav";
import { cn } from "@/lib/utils";

const TOPICS = [
  "企业 AI 解决方案",
  "Harness Cloud",
  "Kikonow",
  "Atlas 2.0",
  "技术合作",
  "其他需求",
] as const;

const fieldClass =
  "peer w-full border-0 border-b border-line-strong bg-transparent px-0 pt-7 pb-3 text-[16px] text-ink placeholder:text-subtle/70 transition-colors focus:border-klein focus:ring-0 focus:outline-none";

const labelClass =
  "eyebrow pointer-events-none absolute top-0 left-0 text-muted peer-focus:text-klein";

/** 静态站点：提交时生成邮件草稿，由用户在本地邮件客户端确认发送 */
export function ContactForm() {
  const [topic, setTopic] = useState<string>(TOPICS[0]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const company = String(data.get("company") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");

    const subject = `【合作需求】${topic}${company ? ` · ${company}` : ""}`;
    const body = [
      `姓名：${name}`,
      `公司：${company || "-"}`,
      `工作邮箱：${email}`,
      `合作方向：${topic}`,
      "",
      "需求描述：",
      message,
    ].join("\n");

    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="relative">
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="请填写您的姓名"
            className={fieldClass}
          />
          <label htmlFor="name" className={labelClass}>
            姓名 *
          </label>
        </div>
        <div className="relative">
          <input
            id="company"
            name="company"
            autoComplete="organization"
            placeholder="请填写公司名称"
            className={fieldClass}
          />
          <label htmlFor="company" className={labelClass}>
            公司
          </label>
        </div>
      </div>

      <div className="relative">
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className={fieldClass}
        />
        <label htmlFor="email" className={labelClass}>
          工作邮箱 *
        </label>
      </div>

      <fieldset>
        <legend className="eyebrow text-muted">合作方向</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <label
              key={t}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-klein",
                topic === t
                  ? "border-klein bg-klein text-white"
                  : "border-line-strong text-ink hover:border-ink",
              )}
            >
              <input
                type="radio"
                name="topic"
                value={t}
                checked={topic === t}
                onChange={() => setTopic(t)}
                className="sr-only"
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="relative">
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="请简要描述您的业务场景、目标或希望解决的问题..."
          className={cn(fieldClass, "resize-y")}
        />
        <label htmlFor="message" className={labelClass}>
          需求描述 *
        </label>
      </div>

      <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[13px] leading-relaxed text-muted">
          提交后将打开本地邮件客户端，由您确认并发送邮件。
        </p>
        <button
          type="submit"
          className="group inline-flex h-13 shrink-0 items-center justify-center gap-3 rounded-full bg-klein px-7 text-[15px] font-medium text-white transition-colors hover:bg-ink"
        >
          发送合作需求
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </button>
      </div>
    </form>
  );
}
