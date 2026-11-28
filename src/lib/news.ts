import { KIKOTEAM_LAUNCH_BODY } from "@/content/news/kikoteam-launch";

/** 文章正文块 —— 用结构化数据描述，渲染见 components/article/ArticleBody */
export type ArticleBlock =
  | { type: "lead"; text: string }
  | { type: "p"; text: string }
  | { type: "h2"; eyebrow?: string; text: string }
  | { type: "quote"; text: string }
  | { type: "statement"; eyebrow?: string; text: string }
  | {
      type: "figure";
      src: string;
      alt: string;
      caption?: string;
      width: number;
      height: number;
      /** 动图：不做任何处理，原样输出 */
      animated?: boolean;
    };

export interface NewsLink {
  label: string;
  href: string;
}

export interface NewsItem {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  /** 封面图（public 下路径）与尺寸 */
  cover?: { src: string; width: number; height: number; alt: string };
  /** 文首快捷链接，如开源地址、体验地址 */
  links?: NewsLink[];
  /** 正文；缺省时详情页显示摘要 */
  body?: ArticleBlock[];
  /** 首发来源 */
  source?: NewsLink;
}

// 按日期倒序排列；首页取第一条作为头条
export const NEWS_ITEMS: NewsItem[] = [
  {
    slug: "kikoteam-launch",
    title: "Kikoteam 正式发布：从个人提效，迈向组织提效",
    excerpt:
      "Kikoteam，一个面向组织协作的企业级 AI 员工平台。让 AI 员工拥有清晰的岗位权责、持续推进目标的能力，在企业协作中真正接得住、推得动、管得住。",
    date: "2026-11-28",
    category: "产品发布",
    cover: {
      src: "/news/kikoteam-launch/cover.webp",
      width: 1280,
      height: 544,
      alt: "Kikoteam 产品正式发布：从个人提效，迈向组织提效",
    },
    links: [
      { label: "开源地址", href: "https://github.com/unrealm-ai/kikoteam" },
      { label: "抢鲜体验", href: "https://kiko.weizhilingyu.com/" },
    ],
    body: KIKOTEAM_LAUNCH_BODY,
    source: {
      label: "未知领域AI 公众号",
      href: "https://mp.weixin.qq.com/s/QAvArPF3jv6O8Q3VGKmEWw",
    },
  },
  {
    slug: "welcome",
    title: "未知领域正式发布：探索智能体的新边界",
    excerpt:
      "我们相信，下一代生产力源自人与智能体的协作。今天，我们正式向公众介绍未知领域。",
    date: "2026-05-10",
    category: "公司动态",
  },
  {
    slug: "atlas-2-0",
    title: "unrealm-ai Atlas 2.0：企业级大模型平台重大更新",
    excerpt:
      "新版本带来多模型路由、Prompt 版本管理与更完善的可观测能力。",
    date: "2026-04-22",
    category: "产品更新",
  },
  {
    slug: "agent-studio-preview",
    title: "Agent Cloud 公测开启，1 秒启动云上工作 Agent",
    excerpt:
      "云上托管的 Agents 支持多内核与多模型自由切换，可协作执行，也可在后台自动完成任务。",
    date: "2026-04-05",
    category: "产品发布",
  },
];

export function getNewsItem(slug: string) {
  return NEWS_ITEMS.find((item) => item.slug === slug);
}
