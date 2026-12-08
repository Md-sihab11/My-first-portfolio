"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Download, FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getVerifiedSocialLinks } from "@/data/social-links";
import { getSocialIcon, SocialCard } from "@/components/social/SocialCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import LanyardBadge from "@/components/home/LanyardBadge";

/* Hero-only keyframes so the neon lighting stays scoped to this section. */
const heroStyles = `
@keyframes heroNeon{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.07)}}
@keyframes heroStreak{0%,100%{opacity:.4}50%{opacity:.85}}
@keyframes heroFadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes heroGridDrift{from{background-position:0 0,0 0}to{background-position:64px 64px,64px 64px}}
.hero-neon{transform-origin:80% 40%;animation:heroNeon 6s ease-in-out infinite}
.hero-streak{animation:heroStreak 8s ease-in-out infinite}
.hero-content{animation:heroFadeUp .9s cubic-bezier(.22,.68,.35,1) both}
.hero-portrait{animation:heroFadeUp 1.1s cubic-bezier(.22,.68,.35,1) .15s both}
.hero-grid{
  background-image:linear-gradient(to right,rgba(56,189,248,.08) 1px,transparent 1px),
                   linear-gradient(to bottom,rgba(56,189,248,.08) 1px,transparent 1px);
  background-size:64px 64px;
  background-position:0 0,0 0;
  animation:heroGridDrift 16s linear infinite;
  -webkit-mask-image:radial-gradient(ellipse 70% 70% at 70% 45%,black 10%,transparent 80%);
  mask-image:radial-gradient(ellipse 70% 70% at 70% 45%,black 10%,transparent 80%);
}
@media (prefers-reduced-motion:reduce){
  .hero-neon,.hero-streak,.hero-content,.hero-portrait,.hero-grid{animation:none}
}
`;

/* ---------- Lanyard back side ---------- */

const lanyardAccent = "#266ce1";
const lanyardAccentSoft = "#bcdcfb";
const lanyardInk = "#f2f8ff";
const lanyardMuted = "#93a9c4";
const lanyardBorder = "#1c1f26";
const lanyardFont = "var(--font-sans), system-ui, sans-serif";

function BackCategory({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <section
      style={{
        marginTop: 3,
        paddingTop: 3,
        borderTop: `1px solid ${lanyardBorder}`,
      }}
    >
      <h3
        style={{
          margin: "0 0 2px",
          color: lanyardAccent,
          fontFamily: lanyardFont,
          fontSize: 6.5,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        {title}
      </h3>
      <ul
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          columnGap: 4,
          rowGap: 1.5,
          margin: 0,
          padding: 0,
          listStyle: "none",
        }}
      >
        {items.map((item) => (
          <li
            key={item}
            style={{
              minWidth: 0,
              color: lanyardMuted,
              fontFamily: lanyardFont,
              fontSize: 6.8,
              fontWeight: 500,
              lineHeight: 1.13,
              letterSpacing: "0.003em",
              overflowWrap: "anywhere",
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function stopLanyardEvent(event: React.SyntheticEvent) {
  event.stopPropagation();
}

function Github({ className = "h-2 w-2" }: { className?: string }) {
  return getSocialIcon("GitHub", className);
}

function Linkedin({ className = "h-2 w-2" }: { className?: string }) {
  return getSocialIcon("LinkedIn", className);
}

function BackLink({
  href,
  label,
  icon,
  external = false,
  download = false,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download || undefined}
      data-lanyard-link
      aria-label={label}
      onPointerDown={stopLanyardEvent}
      onPointerUp={stopLanyardEvent}
      onPointerCancel={stopLanyardEvent}
      onClick={stopLanyardEvent}
      onKeyDown={stopLanyardEvent}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        minWidth: 0,
        padding: "3px 2px",
        border: `1px solid ${lanyardBorder}`,
        borderRadius: 5,
        backgroundColor: "rgba(38,108,225,0.055)",
        color: lanyardAccentSoft,
        fontFamily: lanyardFont,
        fontSize: 6.2,
        fontWeight: 700,
        lineHeight: 1.08,
        letterSpacing: "0.025em",
        textDecoration: "none",
        textTransform: "uppercase",
      }}
    >
      <span aria-hidden="true" style={{ display: "inline-flex", flexShrink: 0, color: lanyardAccent }}>
        {icon}
      </span>
      <span style={{ minWidth: 0 }}>{label}</span>
    </a>
  );
}

const backTechnologyGroups = [
  {
    title: "Programming Languages",
    items: ["C", "C++", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Frontend Development",
    items: [
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "DaisyUI",
      "shadcn/ui",
      "Lucide React",
      "Sonner",
      "React Toastify",
    ],
  },
  {
    title: "Backend Development",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Java Technologies (Fundamentals)",
    items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "MongoDB Atlas", "MySQL"],
  },
  {
    title: "Authentication & Payments",
    items: ["Better Auth", "JWT", "OAuth 2.0", "Stripe Checkout", "Webhooks"],
  },
  {
    title: "Developer Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "IntelliJ IDEA",
      "Postman",
      "Swagger",
      "Vercel",
      "Render",
      "ImgBB",
    ],
  },
] as const;

function LanyardBack() {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "8px 9px 7px",
        backgroundColor: "#0c1015",
        backgroundImage:
          "radial-gradient(circle at 50% 0%, rgba(38, 108, 225, 0.13), transparent 42%), linear-gradient(180deg, rgba(255,255,255,0.025), transparent 34%)",
        color: lanyardMuted,
        boxShadow: `inset 0 0 0 1px ${lanyardBorder}`,
        fontFamily: lanyardFont,
        overflow: "hidden",
      }}
    >
      <header style={{ marginBottom: 3, paddingBottom: 3, borderBottom: `1px solid ${lanyardBorder}` }}>
        <div
          style={{
            color: lanyardAccent,
            fontSize: 6.2,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          DEVELOPER PROFILE
        </div>
        <h2
          style={{
            margin: "3px 0 0",
            color: lanyardInk,
            fontFamily: lanyardFont,
            fontSize: 11.5,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "0.01em",
            textTransform: "uppercase",
          }}
        >
          MD SIHAB SHARAR MAZUMDER
        </h2>
        <p
          style={{
            margin: "3px 0 0",
            color: lanyardAccentSoft,
            fontSize: 7.25,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: "0.055em",
            textTransform: "uppercase",
          }}
        >
          JUNIOR SOFTWARE ENGINEER
        </p>
        <p
          style={{
            margin: "2px 0 0",
            color: lanyardMuted,
            fontSize: 6.4,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: "0.045em",
            textTransform: "uppercase",
          }}
        >
          DHAKA, BANGLADESH
        </p>
      </header>

      <div style={{ minHeight: 0 }}>
        {backTechnologyGroups.map((group) => (
          <BackCategory key={group.title} title={group.title} items={group.items} />
        ))}
      </div>

      <nav
        aria-label="Professional links"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 3,
          marginTop: 4,
          paddingTop: 4,
          borderTop: `1px solid ${lanyardBorder}`,
        }}
      >
        <BackLink
          href="https://github.com/Md-sihab11"
          label="GitHub"
          icon={<Github className="h-3 w-3" />}
          external
        />
        <BackLink
          href="https://www.linkedin.com/in/mdsihab-sharar/"
          label="LinkedIn"
          icon={<Linkedin className="h-3 w-3" />}
          external
        />
        <BackLink href={siteConfig.resumeUrl} label="CV / Resume" icon={<FileText className="h-3 w-3" />} download />
      </nav>
    </div>
  );
}

function LanyardFront() {
  return (
    <div className="relative h-full w-full">
      <Image
        src="/images/profile/cardimg.png"
        alt="MD SIHAB SHARAR MAZUMDER developer ID card"
        fill
        priority
        sizes="280px"
        className="object-cover"
      />
    </div>
  );
}

export function Hero() {
  const verifiedSocials = getVerifiedSocialLinks();

  return (
    <section className="relative overflow-visible bg-[#040912] pt-12 pb-16 sm:pt-20 sm:pb-28 md:min-h-[832px]">
      <style dangerouslySetInnerHTML={{ __html: heroStyles }} />

      {/* Blue-neon cinematic backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#040912_0%,#071426_45%,#0a1b34_100%)]" />

        {/* Electric blue light behind the portrait */}
        <div className="hero-neon absolute -right-10 top-[2%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(37,124,255,0.38),rgba(0,180,255,0.14)_45%,transparent_72%)] blur-[90px]" />

        {/* Cool wash on the text side */}
        <div className="absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,150,255,0.16),transparent_70%)] blur-[90px]" />

        {/* Diagonal neon light streaks */}
        <div className="hero-streak absolute left-[8%] top-[-20%] h-[140%] w-[18%] rotate-[24deg] bg-[linear-gradient(to_bottom,transparent,rgba(56,160,255,0.14)_45%,transparent)] blur-[60px]" />
        <div className="hero-streak absolute right-[18%] top-[-20%] h-[140%] w-[16%] -rotate-[20deg] bg-[linear-gradient(to_bottom,transparent,rgba(0,200,255,0.12)_50%,transparent)] blur-[70px]" style={{ animationDelay: "1.4s" }} />

        <div className="hero-grid absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_55%_45%,transparent_35%,rgba(2,6,14,0.75)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-[linear-gradient(to_top,rgba(4,9,18,0.95),transparent)]" />
      </div>

      <Container size="lg" className="relative">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left: text content */}
          <div className="hero-content min-w-0 lg:col-span-7 space-y-6 sm:space-y-8 md:space-y-6 lg:space-y-8">
            {/* Status Pill */}
            <Badge
              variant="accent"
              className="gap-2.5 rounded-full border-[#38bdf8]/30 bg-[#0b1c33]/80 px-3.5 py-1.5 font-mono text-xs font-normal text-[#bfe6ff] shadow-[0_0_25px_-10px_rgba(56,189,248,0.7)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38bdf8] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38bdf8]" />
              </span>
              <span className="text-[#bfe6ff]">{siteConfig.role}</span>
            </Badge>

            {/* Editorial Headline */}
            <div className="space-y-4">
              <h1 className="break-words text-3xl sm:text-4xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                <span className="text-[#f2f8ff]">Hi, I&apos;m </span>
                <span className="bg-[linear-gradient(100deg,#ffffff_0%,#a9d8ff_55%,#38bdf8_100%)] bg-clip-text text-transparent">
                  Md Shihab Sharar
                </span>
              </h1>
              <p className="pt-2 text-base sm:text-lg lg:text-xl leading-relaxed text-[#a9bcd4] max-w-2xl">
                I&apos;m {siteConfig.intro}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4 md:gap-3 lg:gap-4">
              <Button
                href="/projects"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto bg-[linear-gradient(180deg,#3b9bff_0%,#1565e8_100%)] text-[#031024] shadow-[0_10px_35px_-10px_rgba(59,130,246,0.85)] hover:brightness-110 focus-visible:ring-[#38bdf8]/60"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                href={siteConfig.resumeUrl}
                variant="secondary"
                size="lg"
                download="Shihab_Sharar_CV.pdf"
                className="w-full sm:w-auto border-[#38bdf8]/40 bg-[#071426]/70 text-[#d9edff] backdrop-blur-sm hover:border-[#38bdf8]/70 hover:bg-[#0b2240] focus-visible:ring-[#38bdf8]/60"
              >
                <Download className="h-4 w-4" />
                Download CV
              </Button>
            </div>

            {/* Verified Profiles Row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-3">
              <span className="mr-1 font-mono text-xs text-[#7dd3fc]">Profiles:</span>
              {verifiedSocials.map((link) => (
                <SocialCard
                  key={link.platform}
                  link={link}
                  variant="icon-only"
                  className="min-h-[42px] min-w-[42px] border-white/10 bg-[#0b1c33]/70 text-[#bfe6ff] hover:border-[#38bdf8]/60 hover:bg-[#12335c] hover:text-[#67e8f9] focus-visible:ring-[#38bdf8]"
                />
              ))}
            </div>
          </div>

          {/* Right: interactive lanyard ID card hanging from the navbar area */}
          <div className="hero-portrait relative mx-auto h-[640px] w-full max-w-[360px] min-w-0 md:mx-0 md:max-w-none lg:col-span-5 md:-mt-20 md:self-start">
            <LanyardBadge
              front={<LanyardFront />}
              back={<LanyardBack />}
              cardWidth={280}
              flipButton={false}
              height="640px"
              className="h-full w-full"
              canvasExtraHeight={600}
              canvasBleedX={320}
              canvasBleedLeftX={800}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
