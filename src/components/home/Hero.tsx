<<<<<<< HEAD
import React from "react";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getVerifiedSocialLinks } from "@/data/social-links";
import { SocialCard } from "@/components/social/SocialCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { techIconsData } from "@/data/tech-icons";

/* Hero-only keyframes so the neon lighting stays scoped to this section. */
const heroStyles = `
@keyframes heroNeon{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.07)}}
@keyframes heroStreak{0%,100%{opacity:.4}50%{opacity:.85}}
@keyframes heroFadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
.hero-neon{transform-origin:80% 40%;animation:heroNeon 6s ease-in-out infinite}
.hero-streak{animation:heroStreak 8s ease-in-out infinite}
.hero-content{animation:heroFadeUp .9s cubic-bezier(.22,.68,.35,1) both}
.hero-portrait{animation:heroFadeUp 1.1s cubic-bezier(.22,.68,.35,1) .15s both}
.hero-grid{
  background-image:linear-gradient(to right,rgba(56,189,248,.08) 1px,transparent 1px),
                   linear-gradient(to bottom,rgba(56,189,248,.08) 1px,transparent 1px);
  background-size:64px 64px;
  -webkit-mask-image:radial-gradient(ellipse 70% 70% at 70% 45%,black 10%,transparent 80%);
  mask-image:radial-gradient(ellipse 70% 70% at 70% 45%,black 10%,transparent 80%);
}
@media (prefers-reduced-motion:reduce){
  .hero-neon,.hero-streak,.hero-content,.hero-portrait{animation:none}
}
`;

export function Hero() {
  const verifiedSocials = getVerifiedSocialLinks();

  return (
    <section className="relative overflow-hidden bg-[#040912] pt-14 pb-20 sm:pt-20 sm:pb-28">
      <style dangerouslySetInnerHTML={{ __html: heroStyles }} />

      {/* ── Blue-neon cinematic backdrop ─────────────────────────── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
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

      <Container size="lg" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* ── Left: text content ─────────────────────────────────── */}
          <div className="hero-content lg:col-span-8 space-y-8">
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
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                <span className="text-[#f2f8ff]">Hi, I&apos;m </span>
                <span className="bg-[linear-gradient(100deg,#ffffff_0%,#a9d8ff_55%,#38bdf8_100%)] bg-clip-text text-transparent">
                  Md Shihab Sharar
                </span>
              </h1>
              <p className="pt-2 text-lg sm:text-xl leading-relaxed text-[#a9bcd4] max-w-2xl">
                I&apos;m {siteConfig.intro}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                href="/projects"
                variant="primary"
                size="lg"
                className="bg-[linear-gradient(180deg,#3b9bff_0%,#1565e8_100%)] text-[#031024] shadow-[0_10px_35px_-10px_rgba(59,130,246,0.85)] hover:brightness-110 focus-visible:ring-[#38bdf8]/60"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                href={siteConfig.resumeUrl}
                variant="secondary"
                size="lg"
                download="Shihab_Sharar_CV.pdf"
                className="border-[#38bdf8]/40 bg-[#071426]/70 text-[#d9edff] backdrop-blur-sm hover:border-[#38bdf8]/70 hover:bg-[#0b2240] focus-visible:ring-[#38bdf8]/60"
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

          {/* ── Right: orbiting tech stack around the portrait ─────── */}
          <div className="hero-portrait lg:col-span-4">
            <div className="relative mx-auto w-full max-w-[400px] px-2 py-4">
              <div className="relative aspect-square w-full">
                {/* Circular Orbit Ring */}
                <div className="absolute inset-[7%] rounded-full border border-[#38bdf8]/30 shadow-[0_0_40px_-12px_rgba(56,189,248,0.6)]" />

                {/* Animated tech stack with external image icons */}
                {techIconsData.map((tech, index, arr) => {
                  const angle = (index * 360) / arr.length;

                  return (
                    <div
                      key={tech.name}
                      title={tech.name}
                      className="pointer-events-none absolute inset-0"
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      <div className="absolute left-1/2 top-[3%] -translate-x-1/2 -translate-y-1/2">
                        <div
                          className="animate-tech-float flex h-10 w-10 items-center justify-center rounded-full border border-[#38bdf8]/25 bg-[#0a1930]/95 shadow-[0_0_20px_-8px_rgba(56,189,248,0.7)] transition-transform duration-300 hover:scale-110 sm:h-12 sm:w-12"
                          style={{
                            animationDelay: `${index * -0.25}s`,
                            transform: `rotate(${-angle}deg)`,
                          }}
                        >
                          <div className="relative h-6 w-6 sm:h-7 sm:w-7">
                            <Image
                              src={tech.iconUrl}
                              alt={tech.name}
                              fill
                              sizes="48px"
                              className="object-contain"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Center profile photo */}
                <div className="absolute left-1/2 top-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-[#38bdf8]/70 bg-[#071426] shadow-[0_0_50px_-12px_rgba(56,189,248,0.8)]">
                  <Image
                    src="/images/profile/sh.png"
                    alt="Picture of Md Sihab Sharar"
                    fill
                    priority
                    sizes="(max-width: 768px) 62vw, 248px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Developer Label */}
              <p className="mt-10 text-center font-mono text-xs font-medium text-[#7dd3fc]">
                MERN Stack Developer
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
=======
import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Anton, Poppins } from "next/font/google";
import { siteConfig } from "@/data/site";
import { getVerifiedSocialLinks } from "@/data/social-links";

const anton = Anton({ weight: "400", subsets: ["latin"], display: "swap" });
const poppins = Poppins({ weight: ["500", "600", "700"], subsets: ["latin"], display: "swap" });

const heroStyles = `
@keyframes heroFade{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes heroLine{from{opacity:0;transform:scaleX(0)}to{opacity:1;transform:scaleX(1)}}
@keyframes heroTitle{
  from{opacity:0;transform:translateY(34px);clip-path:inset(0 -10% 100% -10%)}
  to{opacity:1;transform:none;clip-path:inset(-30% -10% -30% -10%)}
}
@keyframes heroPortrait{from{opacity:0;transform:translateY(44px) scale(1.04)}to{opacity:1;transform:none}}
@keyframes heroFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes heroGlowIn{from{opacity:0}to{opacity:.8}}
@keyframes heroGlow{0%,100%{opacity:.8;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}
@keyframes heroPulse{
  0%,100%{box-shadow:0 0 30px -4px rgba(255,110,40,.55),inset 0 1px 0 rgba(255,255,255,.35)}
  50%{box-shadow:0 0 46px -2px rgba(255,110,40,.85),inset 0 1px 0 rgba(255,255,255,.35)}
}
.hero-glow{transform-origin:0% 47%;animation:heroGlowIn 1.6s ease-out both,heroGlow 6s ease-in-out 1.6s infinite}
.hero-eyebrow{animation:heroFade .8s cubic-bezier(.22,.68,.35,1) .05s both}
.hero-line-l{transform-origin:right center;animation:heroLine .9s cubic-bezier(.22,.68,.35,1) .15s both}
.hero-line-r{transform-origin:left center;animation:heroLine .9s cubic-bezier(.22,.68,.35,1) .15s both}
.hero-title{animation:heroTitle 1.1s cubic-bezier(.22,.68,.35,1) .25s both}
.hero-portrait-wrap{animation:heroPortrait 1.2s cubic-bezier(.22,.68,.35,1) .5s both,heroFloat 8s ease-in-out 1.9s infinite}
.hero-cta1{animation:heroFade .8s cubic-bezier(.22,.68,.35,1) .95s both,heroPulse 3.6s ease-in-out 2s infinite}
.hero-cta2{animation:heroFade .8s cubic-bezier(.22,.68,.35,1) 1.07s both}
.hero-prof{animation:heroFade .7s cubic-bezier(.22,.68,.35,1) both;animation-delay:calc(1.25s + var(--i) * .08s)}

/* Fade the suit into the black background just above the buttons (same on every screen size) */
.hero-portrait-img{
  object-fit:contain;
  -webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 74%,transparent 97%);
  mask-image:linear-gradient(to bottom,#000 0%,#000 74%,transparent 97%);
}
@media (prefers-reduced-motion:reduce){
  .hero-glow,.hero-eyebrow,.hero-line-l,.hero-line-r,.hero-title,.hero-portrait-wrap,.hero-cta1,.hero-cta2,.hero-prof{animation:none}
}
`;

const PROFILE_LABELS: Record<string, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  codeforces: "Codeforces",
  leetcode: "LeetCode",
  hackerrank: "HackerRank",
};
const PROFILE_ORDER = Object.keys(PROFILE_LABELS);
const rank = (key: string) => {
  const i = PROFILE_ORDER.indexOf(key);
  return i === -1 ? 99 : i;
};

export function Hero() {
  const profiles = getVerifiedSocialLinks()
    .map((link) => {
      const key = String(link.platform).toLowerCase();
      const l = link as unknown as { url?: string; href?: string };
      return { key, label: PROFILE_LABELS[key] ?? String(link.platform), href: l.url ?? l.href ?? "#" };
    })
    .sort((a, b) => rank(a.key) - rank(b.key));

  return (
    /*
      Mobile (<640px): same composition as desktop, scaled to the phone width.
      Height = 128vw (capped at 560px) so every % position below stays proportional.
      Desktop (>=640px): unchanged, 1024:572 aspect.
    */
    <section
      className={`${poppins.className} relative w-full overflow-hidden bg-[#040302] max-sm:h-[min(128vw,560px)] sm:aspect-[1024/572] sm:min-h-[560px]`}
    >
      <style dangerouslySetInnerHTML={{ __html: heroStyles }} />

      {/* ── Backdrop glow ─────────────────────────────────────────── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-glow absolute inset-0 bg-[radial-gradient(ellipse_22%_36%_at_0%_47%,rgba(255,112,10,0.95)_0%,rgba(255,84,0,0.5)_38%,rgba(255,70,0,0.12)_72%,transparent_100%)]" />
      </div>

      {/* ── Eyebrow ─────────────────────────────────────────────────── */}
      <div className="absolute inset-x-0 z-10 flex items-center justify-center max-sm:top-[4%] max-sm:gap-[2.5vw] sm:top-[5.8%] sm:gap-[1.2vw]">
        <span
          aria-hidden="true"
          className="hero-line-l h-[1.5px] bg-gradient-to-r from-transparent to-[#ff7a2e] max-sm:w-[12vw] sm:w-[clamp(2rem,20vw,22rem)]"
        />
        <span className="hero-eyebrow font-bold uppercase tracking-[0.05em] text-white max-sm:text-[clamp(0.7rem,3.3vw,1rem)] sm:text-[clamp(0.85rem,1.95vw,1.5rem)]">
          Software Developer
        </span>
        <span
          aria-hidden="true"
          className="hero-line-r h-[1.5px] bg-gradient-to-l from-transparent to-[#ff7a2e] max-sm:w-[12vw] sm:w-[clamp(2rem,20vw,22rem)]"
        />
      </div>

      {/* ── Headline (z-[1] = behind the portrait) ──────────────────── */}
      {/* 15vw keeps "BUILD DIFFERENT" at ~90% of the screen width, so it never gets clipped. */}
      <div className="pointer-events-none absolute inset-x-0 z-[1] -translate-y-1/2 max-sm:top-[43%] sm:top-[49.5%]">
        <div className="[transform:scaleY(1.31)]">
          <h1
            className={`${anton.className} hero-title whitespace-nowrap bg-[linear-gradient(180deg,#f58b3f_0%,#ee6a2c_50%,#d6431f_100%)] bg-clip-text text-center text-[15vw] leading-[0.86] text-transparent drop-shadow-[0_0_40px_rgba(255,100,20,0.22)]`}
          >
            <span className="sr-only">Md Sihab Sharar — </span>
            BUILD DIFFERENT
          </h1>
        </div>
      </div>

      {/* ── Portrait (z-10 = in front of the headline) ──────────────── */}
      <div className="absolute left-1/2 z-10 aspect-[1195/896] -translate-x-1/2 max-sm:top-[12%] max-sm:w-[92%] sm:top-[12%] sm:w-[55%]">
        <div className="hero-portrait-wrap relative h-full w-full">
          <Image
            src="/images/profile/hero-reference.png"
            alt="Picture of Md Sihab Sharar"
            fill
            priority
            sizes="(max-width: 639px) 92vw, 55vw"
            className="hero-portrait-img"
          />
        </div>
      </div>

      {/* ── Buttons ─────────────────────────────────────────────────── */}
      <div className="absolute inset-x-0 z-20 flex items-center justify-center max-sm:top-[71.5%] max-sm:gap-3 sm:top-[80%] sm:gap-[1.8vw]">
        <Link
          href="/projects"
          className="hero-cta1 inline-flex items-center justify-center rounded-[10px] bg-[linear-gradient(180deg,#ff8f45_0%,#f0601f_100%)] font-semibold text-[#24100a] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff7a2e] max-sm:h-11 max-sm:px-[4.6vw] max-sm:text-[clamp(0.8rem,3.5vw,0.95rem)] sm:h-[clamp(44px,4.9vw,56px)] sm:px-[clamp(1.25rem,2.2vw,1.75rem)] sm:text-[clamp(0.9rem,1.7vw,1.15rem)]"
        >
          Explore Projects
        </Link>
        <a
          href={siteConfig.resumeUrl}
          download="Shihab_Sharar_CV.pdf"
          className="hero-cta2 inline-flex items-center justify-center rounded-[10px] border border-[#ffb27a]/35 bg-[#0d0a08] font-semibold text-white transition hover:border-[#ffb27a]/70 hover:bg-[#1a120d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb27a] max-sm:h-11 max-sm:px-[4.6vw] max-sm:text-[clamp(0.8rem,3.5vw,0.95rem)] sm:h-[clamp(44px,4.9vw,56px)] sm:px-[clamp(1.25rem,2.2vw,1.75rem)] sm:text-[clamp(0.9rem,1.7vw,1.15rem)]"
        >
          Download CV
        </a>
      </div>

      {/* ── Profiles ─────────────────────────────────────────────────── */}
      <div className="absolute inset-x-0 z-20 flex flex-wrap items-center justify-center gap-x-[0.5em] gap-y-1 px-4 font-medium max-sm:top-[86.5%] max-sm:text-[clamp(0.68rem,3vw,0.8rem)] sm:top-[92.2%] sm:text-[clamp(0.7rem,1.45vw,1rem)]">
        <span
          className="hero-prof mr-[0.2em] font-bold tracking-[0.02em] text-[#d9773a]"
          style={{ "--i": 0 } as CSSProperties}
        >
          PROFILES:
        </span>
        {profiles.map((p, i) => (
          <Fragment key={p.key}>
            <span
              className="hero-prof inline-flex items-center gap-[0.5em]"
              style={{ "--i": i + 1 } as CSSProperties}
            >
              {i > 0 && (
                <span aria-hidden="true" className="text-white/50">·</span>
              )}
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ece6e0] transition hover:text-[#ff9a52] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9a52]"
              >
                {p.label}
              </a>
            </span>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
>>>>>>> a347ecbfb9bfa95b9db680de3e663782a7ee1a27
