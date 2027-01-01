import { Fragment, type ReactNode } from "react";
import { CopyValue } from "@/components/copy-value";
import {
  ArrowUpRightIcon,
  BilibiliIcon,
  GitHubIcon,
  MailIcon,
  QqIcon,
  TelegramIcon,
  XIcon,
} from "@/components/icons";
import { Nav } from "@/components/nav";
import { RuntimeCounter } from "@/components/runtime-counter";

const techIcons = [
  "https://skillicons.dev/icons?i=arch,bash,cloudflare,debian,docker,flask,git,github,gmail",
  "https://skillicons.dev/icons?i=go,linux,md,nginx,py,twitter,ubuntu,vscode,wordpress",
];

const keywords = [
  "选择困难症",
  "宅",
  "摄影",
  "懒癌患者",
  "喵喵喵",
  "话痨",
  "技术宅",
  "Minecraft",
  "IT民工",
];

type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
};

const contactLinks: ContactLink[] = [
  {
    label: "BiliBili",
    value: "主页",
    href: "https://space.bilibili.com/3546576966388461",
    icon: <BilibiliIcon />,
  },
  {
    label: "X",
    value: "xhdndmm",
    href: "https://x.com/xhdndmm",
    icon: <XIcon />,
  },
  {
    label: "邮箱",
    value: "xhdndmm@gmail.com",
    href: "mailto:xhdndmm@gmail.com",
    icon: <MailIcon />,
  },
  {
    label: "GitHub",
    value: "xhdndmm",
    href: "https://github.com/xhdndmm",
    icon: <GitHubIcon />,
  },
  {
    label: "Telegram",
    value: "@xhdndmm",
    href: "https://t.me/xhdndmm",
    icon: <TelegramIcon />,
  },
];

const quickLinks = [
  { label: "捐赠", href: "https://afdian.com/a/xhdndmm" },
  { label: "个人博客", href: "https://blog.xhdndmm.net" },
  { label: "一个按钮", href: "https://abutton.xhdndmm.net" },
  { label: "QQ闲聊群", href: "https://qm.qq.com/q/XvL4h2GRKm" },
  { label: "mc服务器群", href: "https://qm.qq.com/q/ow0Wt88YTu" },
];

const footerLinks = [
  {
    label: "网站协议",
    href: "https://github.com/xhdndmm/web/blob/main/README.md#%E5%8D%8F%E8%AE%AE",
  },
  { label: "网站源码仓库", href: "https://github.com/xhdndmm/web" },
  { label: "问题反馈", href: "https://github.com/xhdndmm/web/issues" },
];

export default function HomePage() {
  return (
    <>
      <Nav />

      <main id="main-content">
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 className="hero-title">
                你好，我是
                <br />
                <span className="hero-name">喜欢电脑的猫咪</span>
              </h1>
              <p className="hero-quote">世界破破烂烂，小猫缝缝补补</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="https://github.com/xhdndmm?tab=repositories">
                  查看项目
                </a>
                <a className="btn btn-ghost" href="#contact">
                  联系我
                </a>
              </div>
            </div>

            <aside className="hero-side">
              <div className="glass-card hero-card">
                <h3 className="card-label">常用技术</h3>
                <div className="tech-icons">
                  {techIcons.map((src) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={src}
                      src={src}
                      loading="lazy"
                      alt="常用技术"
                    />
                  ))}
                </div>
              </div>

              <div className="glass-card hero-card">
                <h3 className="card-label">个人关键词</h3>
                <p className="keyword-cloud">
                  {keywords.map((keyword, index) => (
                    <Fragment key={keyword}>
                      {index > 0 ? " " : null}
                      <span className="keyword">
                        <span aria-hidden="true">#</span>
                        {keyword}
                      </span>
                    </Fragment>
                  ))}
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <div className="section-heading">
              <h2>常用社交媒体&amp;联系方式</h2>
            </div>

            <div className="contact-layout">
              <div className="contact-grid">
                {contactLinks.map((item) => {
                  const isExternal = item.href.startsWith("http");

                  return (
                    <a
                      key={item.label}
                      className="contact-card"
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                    >
                      <span className="contact-icon">{item.icon}</span>
                      <span className="contact-meta">
                        <span className="contact-label">{item.label}</span>
                        <span className="contact-value">{item.value}</span>
                      </span>
                      <span className="contact-action" aria-hidden="true">
                        <ArrowUpRightIcon />
                      </span>
                    </a>
                  );
                })}

                <CopyValue
                  label="QQ"
                  value="2301901096"
                  icon={<QqIcon />}
                />
              </div>

              <aside className="glass-card contact-aside">
                <p className="contact-note">
                  联系我时，请注意：
                  <br />
                  1.初次联系时，请备注来意。
                  <br />
                  2.请不要向我发送广告等垃圾信息。
                  <br />
                  <a
                    className="text-link"
                    href="https://github.com/xhdndmm/about_myself#%E7%A4%BE%E4%BA%A4%E6%B4%BB%E5%8A%A8%E5%8F%8A%E5%85%B6%E6%B3%A8%E6%84%8F%E4%BA%8B%E9%A1%B9"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    更多……
                  </a>
                </p>

                <div className="aside-divider" />

                <div className="quick-links">
                  {quickLinks.map((link) => (
                    <a
                      key={link.label}
                      className="chip-link"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="about" className="section section-last">
          <div className="container">
            <div className="section-heading">
              <h2>关于网站</h2>
            </div>

            <div className="glass-card about-card">
              <p className="about-text">
                网站运行了
                <RuntimeCounter />
                <br />
                *只有xhdndmm.net这个域名是“喜欢电脑的猫咪”的域名，其他均不是，请注意辨别！*
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p className="footer-copy">
            Copyright © 2024 喜欢电脑的猫咪 |{" "}
            <a
              href={footerLinks[0].href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {footerLinks[0].label}
            </a>{" "}
            |{" "}
            <a
              href={footerLinks[1].href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {footerLinks[1].label}
            </a>{" "}
            |{" "}
            <a
              href={footerLinks[2].href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {footerLinks[2].label}
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
