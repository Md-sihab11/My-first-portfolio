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

export function Hero() {
  const verifiedSocials = getVerifiedSocialLinks();

  return (
    <section className="relative overflow-hidden bg-[#040912] pt-12 pb-16 sm:pt-20 sm:pb-28">
      <style dangerouslySetInnerHTML={{ __html: heroStyles }} />

      {/* Blue-neon cinematic backdrop */}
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
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left: text content */}
          <div className="hero-content min-w-0 lg:col-span-8 space-y-6 sm:space-y-8 md:space-y-6 lg:space-y-8">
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

          {/* Right: orbiting tech stack around the portrait */}
          <div className="hero-portrait min-w-0 lg:col-span-4">
            <div className="relative mx-auto w-full max-w-[320px] px-2 py-4 sm:max-w-[400px]">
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
              <p className="mt-8 text-center font-mono text-xs font-medium text-[#7dd3fc] sm:mt-10">
                MERN Stack Developer
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
