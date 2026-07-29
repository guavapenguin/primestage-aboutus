import positioningBg from "@/public/positioning-visual.jpg";
import logoOrnament from "@/public/logo-ornament.png";
import logoText from "@/public/logo-text.png";
import storyPhoto from "@/public/story-visual.jpg";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  MessagesSquare,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

// 待確認：「開始探索 / 探索直播內容 / 加入對話」三個 CTA 目前一律指向官網首頁作為佔位。
//   待直播內容頁網址確認後，改這一行即可三處同時生效（非死連結，可安全上線）。
const PLATFORM_URL = "https://primestage.live";

// 創作者招募入口：導向對外公開的官方 LINE 帳號。
// ver 0716：舊連結(lin.ee/6Kybh2L)是已簽約直播主專用的官方 LINE，改為對外招募用連結。
const CREATOR_LINE_URL = "https://lin.ee/61Qkh80";

// ──────────────────────────────────────────────────────────────────────────
//  全站文案集中於此 —— 校對 / 改字只要改這個物件即可。
//  內文取自 Notion 規格截圖；標題已確認，較長的段落為盡力辨識，
//  請以此處為準逐句校對後再上線。標點一律使用繁中全形（，、。？）。
// ──────────────────────────────────────────────────────────────────────────
const content = {
  brand: "與星共舞",
  hero: {
    eyebrow: "輕知識直播互動平台",
    title: "關於與星共舞",
    tagline: "Every interaction moves you forward.",
    intro: "一個讓你透過直播互動，輕鬆獲得知識、靈感與溫暖陪伴的全新空間。",
    actions: [
      { label: "開始探索", href: PLATFORM_URL, primary: true, external: false },
      { label: "成為創作者", href: CREATOR_LINE_URL, primary: false, external: true },
    ],
  },
  positioning: {
    // ver 0716：標題及文字融入品牌名稱（heading 以 \n 斷行，搭配 CSS white-space: pre-line）。
    heading: "拾起遺落的靈感微光：\n一場關於自我覺察的優雅漫步",
    // ver 0729：全段改寫為「星辰／內在之星」意象（標題不變）。
    // 斷行依需求單原稿，順帶避免「獨特微光，」被自然折行擠成孤行。
    lead: "與星共舞 Primestage 是你的精神主舞台，\n即將點亮你內在的獨特微光，",
    bodyBefore: [
      "每個人都是一顆獨立運行的星辰，",
      "你心中那個充滿天賦、不被現實拉扯的理想狀態，",
      "就是你本自具足的「內在之星」，",
      "它不必是夜空中最亮的那顆，",
      "卻擁有屬於自己的獨特軌道。",
    ],
    emphasis: "進步，不一定要很用力。",
    bodyAfter: [
      "在這裡，你不需要扮演完美，",
      "我們一起聊天、提問、交換觀點，",
      "讓彼此的微光交織出意想不到的火花，",
      "在共舞互動的節奏裡，讓思維一步步升級。",
    ],
  },
  story: {
    eyebrow: "我們的起點",
    // ver 0729：標題與內文改寫為星空意象（heading 以 \n 斷行，搭配 CSS white-space: pre-line）。
    heading: "不願你在浩瀚的宇宙裡，\n獨自寂寞地閃爍。",
    body: [
      "在這個資訊爆炸、人卻越來越孤單的年代，我們想在無垠的夜空裡，打造一個能匯聚點點星光的地方。在「與星共舞」你不需要一個人的孤獨飛行。",
      "真正的成長從不是各自埋頭苦撐，而是每個星軌交會時的真誠互動。你的頻率會被聽見，你的迷茫會被接住，然後帶著彼此的光芒，一起優雅地往前走。",
    ],
    link: "加入對話",
    href: PLATFORM_URL,
  },
  services: {
    eyebrow: "我們提供什麼",
    // 斷在逗號處，避免自然折行把「有感」兩字孤零零留在第二行（搭配 CSS white-space: pre-line）。
    heading: "三大核心直播體驗，\n讓知識與陪伴更有感",
    subheading: "每一次互動，都讓你更貼近自己想成為的樣子。",
    cards: [
      {
        no: "01",
        Icon: BookOpen,
        title: "輕知識分享",
        body: "把生活、知識、成長、心情，融進一段段輕鬆的內容，讓學習像聊天一樣自然。",
      },
      {
        no: "02",
        Icon: MessagesSquare,
        title: "雙向直播互動",
        body: "不只是看，而是參與。即時聊天、互動連線，讓每一場直播都因你而不同。",
      },
      {
        no: "03",
        Icon: Sparkles,
        title: "靈感與陪伴",
        body: "在數位世界裡，給你溫暖的陪伴與靈感，讓每個此刻都有人同行。",
      },
    ],
  },
  cta: {
    heading: "想找生活靈感？歡迎加入這場思想的共舞",
    subheading: "如果你也是這樣的人，這裡就是為你而設的舞台。",
    points: [
      "想隨時補一點生活靈感的你",
      "在直播間想找到比互動更深的內容",
      "喜歡支持新世代知識型主播",
      "在零碎時光裡渴望陪伴的你",
      "想為生活多學一點、也多一點力量",
    ],
    button: "探索直播內容",
    href: PLATFORM_URL,
  },
  footer: {
    tagline: "新世代輕知識 · 直播互動平台",
    copyright: "© 2026 與星共舞 Prime Stage. All rights reserved.",
  },
} as const;

function Ornament({ light = false }: { light?: boolean }) {
  return (
    <Image
      src={logoOrnament}
      alt=""
      aria-hidden
      className={`ornament${light ? " ornament-light" : ""}`}
      style={{ height: "auto" }}
    />
  );
}

export default function AboutPage() {
  return (
    <main className="about">
      {/* ── 01 · Hero ─────────────────────────────────────────── */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="aurora" aria-hidden>
          <span className="aurora-layer aurora-violet" />
          <span className="aurora-layer aurora-gold" />
          <span className="aurora-layer aurora-coral" />
          <span className="aurora-grain" />
        </div>

        <div className="hero-inner">
          <Image
            src={logoText}
            alt={content.brand}
            className="hero-logo"
            style={{ height: "auto" }}
            priority
          />
          {/*
            ver 0729：規格的 <H1> 是「關於與星共舞｜輕知識直播互動平台」一整句。
            原本拆成 eyebrow <p> + <h1>，H1 只涵蓋前半；改為副標併入 <h1>，
            全句成為單一標題（「｜」由換行承擔，不重複顯示分隔符號）。
          */}
          <h1 id="hero-title" className="hero-title anim-fade-up-2">
            {content.hero.title}
            <span className="hero-eyebrow">{content.hero.eyebrow}</span>
          </h1>
          <p className="hero-tagline anim-fade-up-3">{content.hero.tagline}</p>
          <p className="hero-intro anim-fade-up-4">{content.hero.intro}</p>
          <div className="hero-actions anim-fade-up-4">
            {content.hero.actions.map(({ label, href, primary, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`hero-button${primary ? " hero-button-primary" : " hero-button-ghost"}`}
              >
                {label}
                <ArrowRight size={18} aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <span className="scroll-cue" aria-hidden>
          <span className="scroll-cue-dot" />
        </span>
      </section>

      {/* ── 02 · 品牌定位氛圍（左文右圖） ───────────────────────── */}
      <section className="positioning" aria-labelledby="positioning-title">
        <Image
          src={positioningBg}
          alt=""
          aria-hidden
          fill
          className="positioning-bg"
          sizes="100vw"
          placeholder="blur"
        />
        <div className="positioning-inner reveal">
          <Ornament />
          <h2 id="positioning-title" className="positioning-heading">
            {content.positioning.heading}
          </h2>
          <div className="positioning-body">
            <p className="positioning-lead">{content.positioning.lead}</p>
            {content.positioning.bodyBefore.map((line, i) => (
              <p key={`pb-${i}`} className="positioning-line">
                {line}
              </p>
            ))}
            <p className="positioning-emphasis">{content.positioning.emphasis}</p>
            {content.positioning.bodyAfter.map((line, i) => (
              <p key={`pa-${i}`} className="positioning-line">
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 · 我們的起點(品牌故事) ─────────────────────────── */}
      <section className="story" aria-labelledby="story-title">
        <div className="story-inner">
          <div className="story-copy reveal">
            <p className="eyebrow eyebrow-ink">{content.story.eyebrow}</p>
            <h2 id="story-title" className="story-heading">
              {content.story.heading}
            </h2>
            {content.story.body.map((p, i) => (
              <p key={i} className="story-paragraph">
                {p}
              </p>
            ))}
            <a className="text-link" href={content.story.href}>
              {content.story.link}
              <ArrowRight size={16} aria-hidden />
            </a>
          </div>

          <div className="story-visual reveal">
            <Image
              src={storyPhoto}
              alt="暖陽灑進擺著書本、盆栽、冒著熱氣的馬克杯與蠟燭的木質書桌一角"
              className="story-visual-img"
              sizes="(max-width: 860px) 90vw, 40vw"
              placeholder="blur"
            />
          </div>
        </div>
      </section>

      {/* ── 04 · 三大核心體驗(平台核心服務) ───────────────────── */}
      <section className="services" aria-labelledby="services-title">
        <div className="services-inner">
          <header className="services-head reveal">
            <p className="eyebrow eyebrow-ink">{content.services.eyebrow}</p>
            <h2 id="services-title" className="services-heading">
              {content.services.heading}
            </h2>
            <p className="services-sub">{content.services.subheading}</p>
          </header>

          <ul className="services-grid">
            {content.services.cards.map(({ no, Icon, title, body }) => (
              <li key={no} className="service-card reveal">
                <span className="service-icon" aria-hidden>
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <span className="service-no" aria-hidden>
                  {no}
                </span>
                <h3 className="service-title">{title}</h3>
                <p className="service-body">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 05 · 適合誰來這裡(結尾 CTA) ───────────────────────── */}
      <section className="cta" aria-labelledby="cta-title">
        <div className="cta-inner reveal">
          <Ornament light />
          <h2 id="cta-title" className="cta-heading">
            {content.cta.heading}
          </h2>
          <p className="cta-sub">{content.cta.subheading}</p>

          <ul className="cta-list">
            {content.cta.points.map((point) => (
              <li key={point} className="cta-list-item">
                <CheckCircle2 size={20} aria-hidden className="cta-check" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <a className="cta-button" href={content.cta.href}>
            {content.cta.button}
            <ArrowRight size={18} aria-hidden />
          </a>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer className="site-footer">
        <Image
          src={logoText}
          alt={content.brand}
          className="footer-logo"
          style={{ height: "auto" }}
        />
        <p className="footer-tagline">{content.footer.tagline}</p>
        <p className="footer-copy">{content.footer.copyright}</p>
      </footer>
    </main>
  );
}
