"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  FileDown,
  Globe,
  Layers,
  Menu,
  Monitor,
  Moon,
  Search,
  Shield,
  Sun,
  TrendingUp,
  X,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { AnimatedCounter, MagneticWrapper } from "./MotionPrimitives";
import {
  CERT_ARCHIVE_GROUPS,
  EDUCATION,
  EXPERIENCES,
  FLAGSHIP_CERTS,
  HUB_DATA,
  HubKey,
  LANGUAGES,
} from "../lib/data";

gsap.registerPlugin(ScrollTrigger);

const GlobalFootprintGlobe = dynamic(
  () => import("./GlobalFootprintGlobe"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#6D7665]">
        Loading 3D Globe...
      </div>
    ),
  }
);

const LINKEDIN_URL = "https://www.linkedin.com/in/bhubanchand/";

export default function PortfolioClient() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const [selectedHub, setSelectedHub] = useState<HubKey>("cambridge");
  const [expFilter, setExpFilter] = useState<"all" | "current" | "saas" | "early">("all");
  const [certFilter, setCertFilter] = useState<"all" | "seo" | "ai" | "content" | "security">("all");
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const pillarsRef = useRef<HTMLDivElement>(null);
  const expSectionRef = useRef<HTMLElement>(null);
  const expTrackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const hub = HUB_DATA[selectedHub];

  const filteredExperiences = EXPERIENCES.filter(
    (exp) => expFilter === "all" || exp.tags.includes(expFilter)
  );

  const filteredCerts = FLAGSHIP_CERTS.filter(
    (cert) => certFilter === "all" || cert.category === certFilter
  );

  const totalArchiveCount = CERT_ARCHIVE_GROUPS.reduce((acc, g) => acc + g.items.length, 0);

  // Toggle dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  // Lenis Smooth Scroll + GSAP ScrollTrigger Setup
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Desktop-only GSAP Sticky Stacking (Growth Pillars) & Horizontal Scroll (Experience)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // 1. Sticky stacking subtle scale on Growth Pillars
      if (pillarsRef.current) {
        const cards = gsap.utils.toArray<HTMLElement>(".pillar-stack-card", pillarsRef.current);
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          gsap.to(card, {
            scale: 0.95,
            opacity: 0.85,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 110px",
              end: "bottom 110px",
              scrub: true,
            },
          });
        });
      }

      // 2. Pinned horizontal sliding cards for Experience (when viewing All Roles)
      if (expFilter === "all" && expSectionRef.current && expTrackRef.current) {
        const track = expTrackRef.current;
        const container = expSectionRef.current;
        const getScrollDistance = () => {
          const parentWidth = track.parentElement?.clientWidth || container.clientWidth;
          // Account for container horizontal padding (80px) + 24px breathing room after last card
          return Math.max(0, track.scrollWidth - parentWidth + 104);
        };

        if (getScrollDistance() > 40) {
          gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: container,
              pin: true,
              scrub: 0.75,
              start: "top top",
              end: () => `+=${getScrollDistance()}`,
              invalidateOnRefresh: true,
            },
          });
        }
      }
    });

    return () => {
      mm.revert();
    };
  }, [expFilter]);

  const scrollToAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#FFFFFF] text-[#141712] transition-colors duration-300 selection:bg-[#B58900]/15 selection:text-[#B58900] dark:bg-[#0A0A0A] dark:text-[#F5F5F5]"
    >
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#B58900] to-[#FACC15]"
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 h-[72px] border-b border-[#141712]/10 bg-[#FFFFFF]/85 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-[#0A0A0A]/85">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-5 md:px-10">
          <a
            href="#top"
            onClick={(e) => scrollToAnchor(e, "#top")}
            className="flex items-center gap-2.5 font-semibold tracking-tight"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#141712] font-display text-base text-[#FFFFFF] transition-colors hover:bg-[#B58900] dark:bg-[#FACC15] dark:text-[#0A0A0A]">
              BC
            </span>
            <span className="text-[15px]">Bhuban Chand</span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {[
              ["#overview", "Overview"],
              ["#impact", "Impact"],
              ["#experience", "Experience"],
              ["#skills", "Capabilities"],
              ["#credentials", "Credentials"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={(e) => scrollToAnchor(e, href)}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-[#4A5243] transition-colors hover:bg-[#141712]/[0.05] hover:text-[#141712] dark:text-[#A0A0A0] dark:hover:bg-white/10 dark:hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="grid h-9 w-9 place-items-center rounded-full border border-[#141712]/12 bg-white text-[#141712] transition-colors hover:border-[#B58900] dark:border-white/15 dark:bg-[#161616] dark:text-[#FACC15]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0A66C2]/25 bg-[#0A66C2]/[0.08] px-3 py-1.5 text-xs font-semibold text-[#0A66C2] transition-all hover:bg-[#0A66C2] hover:text-white dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="/assets/Bhuban-Chand-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[#141712] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#B58900] dark:bg-white dark:text-[#0A0A0A] dark:hover:bg-[#FACC15] md:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>PDF</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-[#141712]/12 bg-white dark:border-white/15 dark:bg-[#161616] lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-30 flex flex-col justify-between bg-[#FFFFFF]/98 p-6 backdrop-blur-lg dark:bg-[#0A0A0A]/98 lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {[
                ["#overview", "01", "Overview"],
                ["#impact", "02", "Growth Pillars"],
                ["#experience", "03", "Experience"],
                ["#skills", "04", "Capabilities"],
                ["#credentials", "05", "Credentials"],
                ["#education", "06", "Education"],
              ].map(([href, num, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => scrollToAnchor(e, href)}
                  className="flex items-center gap-4 border-b border-[#141712]/10 py-3.5 font-display text-2xl dark:border-white/10"
                >
                  <span className="font-mono text-xs text-[#B58900] dark:text-[#FACC15]">{num}</span>
                  <span>{label}</span>
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B58900] py-3.5 text-sm font-semibold text-white dark:bg-[#FACC15] dark:text-[#0A0A0A]"
              >
                Connect on LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="/assets/Bhuban-Chand-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#141712] py-3.5 text-sm font-medium text-white dark:bg-white dark:text-[#0A0A0A]"
              >
                View / Download CV (PDF)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* HERO SECTION — Full-bleed Half-Left Interactive Hollow Dotted 3D Globe */}
        <section
          id="overview"
          className="relative overflow-hidden bg-white pb-10 pt-6 transition-colors dark:bg-[#0A0A0A] sm:pb-14 sm:pt-10 lg:flex lg:min-h-[calc(100vh-72px)] lg:items-center lg:py-16"
        >
          {/* Ambient Subtle Glow */}
          <div className="pointer-events-none absolute -right-40 -top-40 h-[460px] w-[460px] rounded-full bg-[#FACC15]/10 blur-3xl dark:bg-[#FACC15]/[0.06]" />

          {/* Giant Tilted Hollow Dotted 3D Globe emerging from the left */}
          <div className="pointer-events-auto absolute -left-[145px] -top-6 aspect-square h-[360px] w-[360px] sm:-left-[165px] sm:-top-8 sm:h-[460px] sm:w-[460px] lg:-left-[230px] lg:top-1/2 lg:h-[700px] lg:w-[700px] lg:-translate-y-1/2 xl:-left-[170px] xl:h-[780px] xl:w-[780px]">
            <GlobalFootprintGlobe
              selectedHub={selectedHub}
              onSelectHub={setSelectedHub}
              isDark={isDark}
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pt-[215px] sm:pt-[250px] md:px-10 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl bg-white/85 p-3 backdrop-blur-[3px] dark:bg-[#0A0A0A]/80 lg:ml-auto lg:w-[58%] lg:bg-white/75 lg:p-4 dark:lg:bg-[#0A0A0A]/70 xl:w-[54%]"
            >
              <h1 className="mb-4 font-display text-[3.4rem] leading-[0.9] tracking-[-0.03em] sm:text-[4.6rem] lg:text-[5.4rem]">
                <motion.span
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 }}
                  className="block"
                >
                  Bhuban
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.18 }}
                  className="mt-[-0.18em] block pl-2 font-script text-[1.15em] font-normal tracking-normal text-[#B58900] dark:text-[#FACC15]"
                >
                  Chand
                </motion.span>
              </h1>

              <p className="mb-3 text-xl font-semibold tracking-tight text-[#141712] dark:text-white sm:text-2xl">
                Digital Growth Specialist &amp;
                <br />
                Marketing Strategist
              </p>

              <p className="mb-5 max-w-[54ch] text-[15.5px] leading-relaxed text-[#4A5243] dark:text-[#A0A0A0]">
                Helping <strong className="font-semibold text-[#141712] dark:text-white">agtech</strong>,{" "}
                <strong className="font-semibold text-[#141712] dark:text-white">fintech</strong>, and{" "}
                <strong className="font-semibold text-[#141712] dark:text-white">Zero Trust security</strong> teams turn search visibility and demand campaigns into measurable pipeline.
                <br />
                Currently driving growth remotely from India for{" "}
                <strong className="font-semibold text-[#141712] dark:text-white">SourceTrace</strong> and{" "}
                <strong className="font-semibold text-[#141712] dark:text-white">Renga Technologies</strong>.
              </p>

              {/* Promoted Animated Stats */}
              <div className="mb-5 grid grid-cols-3 gap-3 rounded-2xl border border-[#141712]/12 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#161616]">
                <div className="border-r border-[#141712]/10 pr-2 dark:border-white/10">
                  <div className="font-display text-2xl font-medium text-[#B58900] dark:text-[#FACC15] sm:text-[28px]">
                    <AnimatedCounter value={28} suffix="+" />
                  </div>
                  <div className="mt-0.5 text-xs text-[#4A5243] dark:text-[#A0A0A0]">
                    Countries Reached
                  </div>
                </div>
                <div className="border-r border-[#141712]/10 px-2 dark:border-white/10">
                  <div className="font-display text-2xl font-medium text-[#B58900] dark:text-[#FACC15] sm:text-[28px]">
                    <AnimatedCounter value={3} />
                  </div>
                  <div className="mt-0.5 text-xs text-[#4A5243] dark:text-[#A0A0A0]">
                    Continents Active
                  </div>
                </div>
                <div className="pl-2">
                  <div className="font-display text-2xl font-medium text-[#B58900] dark:text-[#FACC15] sm:text-[28px]">
                    <AnimatedCounter value={56} suffix="+" />
                  </div>
                  <div className="mt-0.5 text-xs text-[#4A5243] dark:text-[#A0A0A0]">
                    Certifications
                  </div>
                </div>
              </div>

              {/* Interactive Hub Selector + Current Role Strip */}
              <div className="mb-6 rounded-2xl border border-[#B58900]/25 bg-[#FEFCE8]/85 p-3 dark:border-[#FACC15]/20 dark:bg-[#161616]">
                <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6D7665] dark:text-[#A0A0A0]">
                    Global Hubs:
                  </span>
                  {(Object.keys(HUB_DATA) as HubKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedHub(key)}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-all ${
                        selectedHub === key
                          ? "border-[#141712] bg-[#141712] text-white dark:border-[#FACC15] dark:bg-[#FACC15] dark:text-[#0A0A0A]"
                          : "border-[#141712]/12 bg-white text-[#4A5243] hover:border-[#B58900] dark:border-white/10 dark:bg-[#0A0A0A] dark:text-[#A0A0A0]"
                      }`}
                    >
                      {HUB_DATA[key].label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 shadow-sm dark:bg-[#0A0A0A]">
                  <div className="flex min-w-0 items-center gap-2">
                    <Briefcase className="h-4 w-4 shrink-0 text-[#B58900] dark:text-[#FACC15]" />
                    <p className="truncate text-xs text-[#141712] dark:text-[#F5F5F5] sm:text-[13px]">
                      <strong className="mr-1 font-semibold text-[#B58900] dark:text-[#FACC15]">
                        {hub.prefix}
                      </strong>
                      <span>{hub.org}</span>
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#FDE047] bg-[#FEF9C3] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#856404] dark:border-[#FACC15]/30 dark:bg-[#FACC15]/15 dark:text-[#FACC15]">
                    {hub.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <MagneticWrapper>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2.5 rounded-[10px] bg-[#B58900] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#B58900]/25 transition-all hover:bg-[#8F6B00] dark:bg-[#FACC15] dark:text-[#0A0A0A] dark:hover:bg-[#EAB308]"
                  >
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </MagneticWrapper>
                <MagneticWrapper>
                  <a
                    href="#experience"
                    onClick={(e) => scrollToAnchor(e, "#experience")}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-[#141712]/20 bg-white px-5 py-3 text-sm font-semibold text-[#141712] transition-all hover:border-[#141712] dark:border-white/15 dark:bg-[#161616] dark:text-white dark:hover:border-[#FACC15]"
                  >
                    <span>Explore Work</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </MagneticWrapper>
              </div>
            </motion.div>
          </div>
        </section>

        {/* KINETIC MARQUEE */}
        <div className="overflow-hidden border-y border-[#141712]/12 bg-white py-3.5 dark:border-white/10 dark:bg-[#111111]">
          <div className="flex w-max animate-[marquee_32s_linear_infinite] items-center gap-7 font-mono text-xs font-medium tracking-[0.14em] text-[#4A5243] hover:[animation-play-state:paused] dark:text-[#A0A0A0]">
            {[
              "AGTECH · 28 COUNTRIES",
              "FINTECH · AFRICA & SOUTH ASIA",
              "ZERO TRUST SECURITY SAAS",
              "B2B & SAAS DEMAND",
              "INTERNATIONAL SEO & AI SEARCH",
              "CHANNEL & DEMAND GROWTH",
              "AGTECH · 28 COUNTRIES",
              "FINTECH · AFRICA & SOUTH ASIA",
              "ZERO TRUST SECURITY SAAS",
              "B2B & SAAS DEMAND",
              "INTERNATIONAL SEO & AI SEARCH",
              "CHANNEL & DEMAND GROWTH",
            ].map((item, i) => (
              <React.Fragment key={i}>
                <span>{item}</span>
                <span className="text-[#B58900] dark:text-[#FACC15]">✦</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 01 / GROWTH PILLARS — Sticky Stacking Cards on Desktop, Smooth Stagger on Mobile */}
        <section id="impact" className="py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-5 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
            >
              <div>
                <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#B58900] dark:text-[#FACC15]">
                  01 / GROWTH PILLARS
                </span>
                <h2 className="font-display text-3xl tracking-tight sm:text-[2.6rem]">
                  Where Strategy Meets Pipeline
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm text-[#4A5243] dark:text-[#A0A0A0]">
                Core arenas where search intelligence, demand campaigns, and channel architecture compound into measurable reach.
              </p>
            </motion.div>

            <div ref={pillarsRef} className="flex flex-col gap-5 md:gap-7">
              {/* Pillar 1 */}
              <motion.article
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileTap={{ scale: 0.985 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
                style={{ top: "86px" }}
                className="pillar-stack-card sticky flex flex-col justify-between gap-3 rounded-2xl border border-[#141712]/12 border-l-4 border-l-[#B58900] bg-white p-6 shadow-md dark:border-white/10 dark:border-l-[#FACC15] dark:bg-[#161616] md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#B58900]/10 text-[#B58900] dark:bg-[#FACC15]/15 dark:text-[#FACC15]">
                      <Globe className="h-4 w-4" />
                    </span>
                    <Badge variant="live">Agtech · Global</Badge>
                  </div>
                  <span className="rounded-full border border-[#141712]/12 bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider dark:border-white/10 dark:bg-[#0A0A0A]">
                    28 COUNTRIES
                  </span>
                </div>
                <h3 className="font-display text-2xl font-medium sm:text-3xl">
                  Traceability &amp; Sustainability Search Engine
                </h3>
                <p className="max-w-[68ch] text-sm leading-relaxed text-[#4A5243] dark:text-[#A0A0A0] sm:text-base">
                  Shaping how SourceTrace’s <strong className="text-[#141712] dark:text-white">DATAGREEN</strong> platform is discovered globally — aligning SEO, content, and demand campaigns around deforestation-rule readiness and smallholder supply chains.
                </p>
              </motion.article>

              {/* Pillar 2 */}
              <motion.article
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileTap={{ scale: 0.985 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ type: "spring", stiffness: 220, damping: 24, delay: 0.04 }}
                style={{ top: "98px" }}
                className="pillar-stack-card sticky flex flex-col justify-between gap-3 rounded-2xl border border-[#141712]/12 border-l-4 border-l-[#B58900] bg-white p-6 shadow-md dark:border-white/10 dark:border-l-[#FACC15] dark:bg-[#161616] md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#B58900]/10 text-[#B58900] dark:bg-[#FACC15]/15 dark:text-[#FACC15]">
                      <TrendingUp className="h-4 w-4" />
                    </span>
                    <Badge variant="accent">Fintech &amp; IT</Badge>
                  </div>
                  <span className="rounded-full border border-[#141712]/12 bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider dark:border-white/10 dark:bg-[#0A0A0A]">
                    AFRICA · SOUTH ASIA
                  </span>
                </div>
                <h3 className="font-display text-2xl font-medium sm:text-3xl">
                  Cross-Border Fintech Strategy
                </h3>
                <p className="max-w-[68ch] text-sm leading-relaxed text-[#4A5243] dark:text-[#A0A0A0] sm:text-base">
                  Guiding digital presence and campaign analytics for <strong className="text-[#141712] dark:text-white">Renga Technologies</strong> and <strong className="text-[#141712] dark:text-white">Renga Finsuite</strong> across transfers, credit, and insurance.
                </p>
              </motion.article>

              {/* Pillar 3 */}
              <motion.article
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileTap={{ scale: 0.985 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ type: "spring", stiffness: 220, damping: 24, delay: 0.08 }}
                style={{ top: "110px" }}
                className="pillar-stack-card sticky flex flex-col justify-between gap-3 rounded-2xl border border-[#141712]/12 border-l-4 border-l-[#EAB308] bg-white p-6 shadow-md dark:border-white/10 dark:border-l-[#FACC15] dark:bg-[#161616] md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#EAB308]/15 text-[#B58900] dark:text-[#FACC15]">
                      <Shield className="h-4 w-4" />
                    </span>
                    <Badge variant="gold">Security SaaS</Badge>
                  </div>
                  <span className="rounded-full border border-[#141712]/12 bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider dark:border-white/10 dark:bg-[#0A0A0A]">
                    ZERO TRUST · ABM
                  </span>
                </div>
                <h3 className="font-display text-2xl font-medium sm:text-3xl">
                  Partner &amp; Intent-Led Demand
                </h3>
                <p className="max-w-[68ch] text-sm leading-relaxed text-[#4A5243] dark:text-[#A0A0A0] sm:text-base">
                  Built reseller &amp; MSSP channel programs at <strong className="text-[#141712] dark:text-white">InstaSafe</strong> (4-role progression in 12 months) and executed intent-data ABM campaigns at <strong className="text-[#141712] dark:text-white">Aurigastar</strong>.
                </p>
              </motion.article>

              {/* Pillar 4 */}
              <motion.a
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileTap={{ scale: 0.985 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ type: "spring", stiffness: 220, damping: 24, delay: 0.1 }}
                style={{ top: "122px" }}
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pillar-stack-card sticky flex flex-col justify-between gap-3 rounded-2xl border border-[#141712] bg-[#141712] p-6 text-[#FFFFFF] shadow-lg transition-colors hover:border-[#FACC15] dark:border-white/15 dark:bg-[#1B1B1A] md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#FDE047]/15 px-3 py-1 font-mono text-[11px] tracking-widest text-[#FDE047]">
                    PUBLIC VOICE
                  </span>
                  <span className="text-sm font-semibold text-[#FDE047]">Visit LinkedIn ↗</span>
                </div>
                <h3 className="font-display text-2xl font-medium sm:text-3xl">
                  B2B Growth, Search Strategy &amp; Pipeline Thinking
                </h3>
                <p className="max-w-[68ch] text-sm leading-relaxed text-white/80 sm:text-base">
                  Sharing practical notes on B2B SaaS demand, international SEO, AI search systems, and revenue-focused marketing on LinkedIn.
                </p>
              </motion.a>
            </div>
          </div>
        </section>

        {/* 02 / EXPERIENCE — Pinned Horizontal Sliding Cards on Desktop, Clean Vertical Stack on Mobile */}
        <section
          ref={expSectionRef}
          id="experience"
          className="overflow-hidden border-y border-[#141712]/12 bg-[#FEFCE8] py-16 transition-colors dark:border-white/10 dark:bg-[#111111] md:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-10">
            <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#B58900] dark:text-[#FACC15]">
                  02 / EXPERIENCE
                </span>
                <h2 className="font-display text-3xl tracking-tight sm:text-[2.6rem]">
                  Career Trajectory
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm text-[#4A5243] dark:text-[#A0A0A0]">
                From independent freelance work and Bengaluru Zero Trust security SaaS to leading global agtech and fintech growth remotely.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="mb-7 flex items-center gap-2 overflow-x-auto pb-1">
              {(
                [
                  ["all", "All Roles", 6],
                  ["current", "Current Seats", 2],
                  ["saas", "Agtech, Fintech & SaaS", 4],
                  ["early", "Freelance & Early", 2],
                ] as const
              ).map(([key, label, count]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setExpFilter(key)}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                    expFilter === key
                      ? "border-[#141712] bg-[#141712] text-white dark:border-[#FACC15] dark:bg-[#FACC15] dark:text-[#0A0A0A]"
                      : "border-[#141712]/12 bg-white text-[#4A5243] hover:border-[#141712]/30 dark:border-white/10 dark:bg-[#161616] dark:text-[#A0A0A0]"
                  }`}
                >
                  <span>{label}</span>
                  <span className="font-mono text-xs opacity-70">{count}</span>
                </button>
              ))}
            </div>

            {/* Mobile Swipe Hint */}
            {expFilter === "all" && (
              <div className="mb-3 flex items-center justify-between md:hidden">
                <span className="font-mono text-[11px] font-medium text-[#6D7665] dark:text-[#A0A0A0]">
                  Swipe cards to explore →
                </span>
                <span className="font-mono text-[11px] text-[#B58900] dark:text-[#FACC15]">
                  {filteredExperiences.length} roles
                </span>
              </div>
            )}

            {/* Horizontal Swipeable Deck on Mobile + GSAP Pinned Horizontal Track on Desktop */}
            <div
              ref={expTrackRef}
              className={`flex gap-4 ${
                expFilter === "all"
                  ? "-mx-5 flex-row snap-x snap-mandatory overflow-x-auto px-5 pb-4 md:mx-0 md:snap-none md:items-stretch md:gap-6 md:overflow-visible md:px-0 md:pb-0"
                  : "flex-col gap-5"
              }`}
            >
              {filteredExperiences.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 26, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileTap={{ scale: 0.985 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ type: "spring", stiffness: 220, damping: 24, delay: Math.min(idx * 0.05, 0.2) }}
                  style={{
                    background: isDark
                      ? `linear-gradient(135deg, rgba(${exp.brandRgb}, 0.07), rgba(${exp.brandRgb}, 0.03)), #161616`
                      : `linear-gradient(135deg, rgba(${exp.brandRgb}, 0.03), rgba(${exp.brandRgb}, 0.03)), #ffffff`,
                    borderColor: isDark
                      ? `rgba(${exp.brandRgb}, 0.28)`
                      : `rgba(${exp.brandRgb}, 0.16)`,
                  }}
                  className={`flex flex-col justify-between rounded-2xl border p-5 shadow-sm transition-shadow hover:shadow-md sm:p-7 ${
                    expFilter === "all"
                      ? "w-[86vw] shrink-0 snap-center sm:w-[74vw] md:w-[440px] lg:w-[480px]"
                      : ""
                  } ${exp.current ? "border-l-4 border-l-[#B58900] dark:border-l-[#FACC15]" : ""}`}
                >
                  <div>
                    <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[#141712]/10 pb-4 dark:border-white/10 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-3.5">
                        <div
                          style={{
                            borderColor: `rgba(${exp.brandRgb}, 0.28)`,
                          }}
                          className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border bg-white p-2 shadow-sm"
                        >
                          <img
                            src={exp.logo}
                            alt={`${exp.company} logo`}
                            className="h-full w-full rounded object-contain"
                          />
                        </div>
                        <div>
                          <div className="mb-1.5 flex flex-wrap gap-1.5">
                            {exp.badges.map((b, i) => (
                              <Badge key={i} variant={b.variant}>
                                {b.label}
                              </Badge>
                            ))}
                          </div>
                          <h3 className="font-display text-xl font-medium sm:text-2xl">
                            {exp.company}
                          </h3>
                          <p className="text-xs text-[#6D7665] dark:text-[#A0A0A0] sm:text-sm">
                            {exp.meta}
                          </p>
                        </div>
                      </div>
                      <div className="sm:text-right">
                        <div className="text-sm font-semibold text-[#141712] dark:text-white">
                          {exp.role}
                        </div>
                        <time className="font-mono text-xs text-[#B58900] dark:text-[#FACC15]">
                          {exp.dates}
                        </time>
                      </div>
                    </div>

                    {exp.bullets && (
                      <ul className="space-y-2">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="relative pl-4 text-sm leading-relaxed text-[#4A5243] before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-[#B58900] dark:text-[#B5B5B5] dark:before:bg-[#FACC15]"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}

                    {exp.single && (
                      <p className="text-sm leading-relaxed text-[#4A5243] dark:text-[#B5B5B5]">
                        {exp.single}
                      </p>
                    )}

                    {exp.ladder && (
                      <div className="relative space-y-3 pl-4 before:absolute before:bottom-2 before:left-1 before:top-2 before:w-px before:bg-[#141712]/12 dark:before:bg-white/15">
                        {exp.ladder.map((step, i) => (
                          <div key={i} className="relative">
                            <span className="absolute -left-[15px] top-1.5 h-2 w-2 rounded-full border-2 border-[#B58900] bg-white dark:border-[#FACC15] dark:bg-[#161616]" />
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h4 className="text-sm font-semibold text-[#141712] dark:text-white">
                                {step.role}
                              </h4>
                              <span className="font-mono text-[11px] text-[#6D7665] dark:text-[#A0A0A0]">
                                {step.date}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#4A5243] dark:text-[#B5B5B5]">
                              {step.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {exp.skillPills && (
                    <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                      {exp.skillPills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-md border border-[#141712]/10 bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#4A5243] dark:border-white/10 dark:bg-[#0A0A0A] dark:text-[#CCCCCC]"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / CAPABILITIES */}
        <section id="skills" className="py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-5 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className="mb-9"
            >
              <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#B58900] dark:text-[#FACC15]">
                03 / CAPABILITIES
              </span>
              <h2 className="font-display text-3xl tracking-tight sm:text-[2.6rem]">
                Skills &amp; Craft
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  key: "search",
                  num: "01 · ORGANIC DISCOVERY",
                  title: "Search",
                  summary:
                    "Technical & international search visibility, competitive intelligence, and pipeline-oriented keyword architecture.",
                  tokens: ["SEO", "International SEO", "Keywords", "Ahrefs", "Semrush", "Competitor Analysis"],
                  Icon: Search,
                },
                {
                  key: "campaigns",
                  num: "02 · DEMAND & PARTNER",
                  title: "Campaigns",
                  summary:
                    "Full-funnel campaign execution, partner & reseller channel design, and analytical performance attribution.",
                  tokens: ["Campaign Management", "Channel Design", "Content", "Social", "Analysis"],
                  Icon: Layers,
                },
                {
                  key: "tools",
                  num: "03 · PLATFORMS & RIGOR",
                  title: "Tools & Operations",
                  summary:
                    "CMS publishing, visual communication, SaaS GTM readiness, and quality-assurance discipline.",
                  tokens: ["WordPress", "Canva", "Communications", "Quality Assurance", "SaaS"],
                  Icon: Monitor,
                },
              ].map(({ key, num, title, summary, tokens, Icon }, idx) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col rounded-2xl border border-[#141712]/12 bg-white p-6 shadow-sm transition-colors hover:border-[#B58900] dark:border-white/10 dark:bg-[#161616] dark:hover:border-[#FACC15]"
                >
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-[#B58900]/10 text-[#B58900] dark:bg-[#FACC15]/15 dark:text-[#FACC15]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] font-medium tracking-wider text-[#6D7665] dark:text-[#A0A0A0]">
                    {num}
                  </span>
                  <h3 className="mt-1 mb-2 font-display text-2xl font-medium">{title}</h3>
                  <p className="mb-5 text-sm leading-relaxed text-[#4A5243] dark:text-[#A0A0A0]">
                    {summary}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {tokens.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#141712]/10 bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#141712] dark:border-white/10 dark:bg-[#0A0A0A] dark:text-[#E5E5E5]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / CREDENTIALS */}
        <section
          id="credentials"
          className="border-y border-[#141712]/12 bg-[#FEFCE8] py-16 transition-colors dark:border-white/10 dark:bg-[#111111] md:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end"
            >
              <div>
                <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#B58900] dark:text-[#FACC15]">
                  04 / CREDENTIALS
                </span>
                <h2 className="font-display text-3xl tracking-tight sm:text-[2.6rem]">
                  Licenses &amp; Certifications
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["all", "Featured (9)"],
                    ["seo", "Search & SEO"],
                    ["ai", "AI & Strategy"],
                    ["security", "Security"],
                    ["content", "Design"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCertFilter(key)}
                    className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                      certFilter === key
                        ? "border-[#141712] bg-[#141712] text-white dark:border-[#FACC15] dark:bg-[#FACC15] dark:text-[#0A0A0A]"
                        : "border-[#141712]/12 bg-white text-[#4A5243] hover:border-[#141712]/30 dark:border-white/10 dark:bg-[#161616] dark:text-[#A0A0A0]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredCerts.map((cert, idx) => (
                  <motion.a
                    layout
                    key={cert.title}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
                    whileHover={{ y: -3 }}
                    className="group flex flex-col justify-between gap-4 rounded-2xl border border-[#141712]/12 bg-white p-5 shadow-sm transition-shadow hover:border-[#B58900]/45 hover:shadow-md dark:border-white/10 dark:bg-[#161616] dark:hover:border-[#FACC15]/50"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#141712]/10 bg-[#FFFFFF] p-1.5">
                          <img
                            src={cert.logo}
                            alt={`${cert.issuer} logo`}
                            className="h-full w-full rounded object-contain"
                          />
                        </div>
                        <div>
                          <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B58900] dark:text-[#FACC15]">
                            {cert.issuer}
                          </span>
                          <span className="font-mono text-[11px] text-[#6D7665] dark:text-[#A0A0A0]">
                            {cert.status}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#6D7665] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B58900] dark:group-hover:text-[#FACC15]" />
                    </div>

                    <h3 className="text-base font-semibold leading-snug text-[#141712] dark:text-white">
                      {cert.title}
                    </h3>

                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md border border-[#141712]/10 bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[11px] text-[#4A5243] dark:border-white/10 dark:bg-[#0A0A0A] dark:text-[#CCCCCC]">
                        {cert.credentialId ? `ID · ${cert.credentialId}` : cert.tag}
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#B58900] dark:text-[#FACC15]">
                        Show credential
                      </span>
                    </div>
                  </motion.a>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAllCerts((v) => !v)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#141712]/18 bg-white px-5 py-2.5 text-sm font-semibold text-[#141712] shadow-sm transition-all hover:border-[#B58900] hover:text-[#B58900] dark:border-white/15 dark:bg-[#161616] dark:text-white dark:hover:border-[#FACC15] dark:hover:text-[#FACC15]"
              >
                <span>
                  {showAllCerts
                    ? "Hide Full Certification Archive"
                    : `View All ${totalArchiveCount + FLAGSHIP_CERTS.length} Verified Certifications`}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    showAllCerts ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            <AnimatePresence>
              {showAllCerts && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35 }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {CERT_ARCHIVE_GROUPS.map((group) => (
                      <div
                        key={group.groupTitle}
                        className="rounded-2xl border border-[#141712]/12 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#161616]"
                      >
                        <div className="mb-3 flex items-center justify-between border-b border-[#141712]/10 pb-2.5 dark:border-white/10">
                          <h3 className="font-display text-lg font-medium text-[#141712] dark:text-white">
                            {group.groupTitle}
                          </h3>
                          <span className="font-mono text-xs text-[#6D7665] dark:text-[#A0A0A0]">
                            {group.items.length}
                          </span>
                        </div>
                        <ul className="divide-y divide-[#141712]/[0.07] dark:divide-white/10">
                          {group.items.map((item) => (
                            <li key={item.title} className="py-2.5 first:pt-0 last:pb-0">
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <img
                                    src={item.logo}
                                    alt={item.issuer}
                                    className="h-5 w-5 shrink-0 rounded bg-white object-contain p-0.5"
                                  />
                                  <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-[#141712] dark:text-white">
                                      {item.title}
                                    </p>
                                    <p className="font-mono text-[11px] text-[#6D7665] dark:text-[#A0A0A0]">
                                      {item.issuer} · {item.year}
                                      {item.id ? ` · ID ${item.id}` : ""}
                                    </p>
                                  </div>
                                </div>
                                {item.url && (
                                  <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="shrink-0 rounded-full border border-[#141712]/12 px-2.5 py-1 font-mono text-[11px] font-medium text-[#B58900] transition-colors hover:border-[#B58900] hover:bg-[#B58900] hover:text-white dark:border-white/15 dark:text-[#FACC15] dark:hover:bg-[#FACC15] dark:hover:text-[#0A0A0A]"
                                  >
                                    Verify ↗
                                  </a>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* 05 & 06 / EDUCATION & COMMUNICATION */}
        <section id="education" className="py-16 md:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 md:px-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#B58900] dark:text-[#FACC15]">
                05 / EDUCATION
              </span>
              <h2 className="mb-6 font-display text-3xl tracking-tight sm:text-[2.4rem]">
                Academic Background
              </h2>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.school}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-[#141712]/12 bg-white p-5 shadow-sm transition-transform hover:-translate-y-0.5 dark:border-white/10 dark:bg-[#161616]"
                  >
                    <div>
                      <h3 className="text-base font-semibold text-[#141712] dark:text-white">
                        {edu.school}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A5243] dark:text-[#A0A0A0]">
                        {edu.degree}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-medium text-[#B58900] dark:text-[#FACC15]">
                      {edu.year}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#B58900] dark:text-[#FACC15]">
                06 / LANGUAGES &amp; REACH
              </span>
              <h2 className="mb-6 font-display text-3xl tracking-tight sm:text-[2.4rem]">
                Communication
              </h2>
              <div className="mb-5 space-y-3">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl border border-[#141712]/12 bg-white px-4 py-3.5 shadow-sm dark:border-white/10 dark:bg-[#161616]"
                  >
                    <div className="mb-2 flex items-baseline justify-between">
                      <span className="font-semibold text-[#141712] dark:text-white">{lang.name}</span>
                      <span className="font-mono text-xs text-[#6D7665] dark:text-[#A0A0A0]">
                        {lang.level}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#FEFCE8] dark:bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#B58900] to-[#FACC15]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl border border-[#141712] bg-[#141712] p-5 text-[#FFFFFF] transition-transform hover:-translate-y-0.5 hover:border-[#B58900] dark:border-white/15 dark:bg-[#161616] dark:hover:border-[#FACC15]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-widest text-white/65">
                    DIRECT PROFILE
                  </span>
                  <span className="text-xs font-semibold text-[#FDE047]">LinkedIn ↗</span>
                </div>
                <div className="mt-1.5 mb-1 font-display text-3xl text-[#FDE047]">Let’s Connect</div>
                <p className="text-xs leading-relaxed text-white/80">
                  Open to strategic growth, search, and B2B marketing conversations across agtech, fintech, and SaaS.
                </p>
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#141712]/12 bg-[#FFFFFF] py-8 transition-colors dark:border-white/10 dark:bg-[#0A0A0A]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center md:px-10">
          <div className="flex items-center gap-3.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#141712] font-display text-base text-[#FFFFFF] dark:bg-[#FACC15] dark:text-[#0A0A0A]">
              BC
            </span>
            <div>
              <p className="text-sm font-semibold">Bhuban Chand</p>
              <p className="text-xs text-[#6D7665] dark:text-[#A0A0A0]">
                Digital Growth Specialist · Remote from India
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0A66C2] hover:underline dark:text-[#38BDF8]"
            >
              LinkedIn ↗
            </a>
            <a
              href="#top"
              onClick={(e) => scrollToAnchor(e, "#top")}
              className="text-[#4A5243] hover:text-[#B58900] dark:text-[#A0A0A0] dark:hover:text-[#FACC15]"
            >
              Back to top ↑
            </a>
            <a
              href="/assets/Bhuban-Chand-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4A5243] hover:text-[#B58900] dark:text-[#A0A0A0] dark:hover:text-[#FACC15]"
            >
              CV (PDF) ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
