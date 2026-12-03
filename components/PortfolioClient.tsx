"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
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
  Search,
  Shield,
  TrendingUp,
  X,
} from "lucide-react";
import { Badge } from "./ui/badge";
import {
  CERT_ARCHIVE_GROUPS,
  EDUCATION,
  EXPERIENCES,
  FLAGSHIP_CERTS,
  HUB_DATA,
  HubKey,
  LANGUAGES,
} from "../lib/data";

const GlobalFootprintGlobe = dynamic(
  () => import("./GlobalFootprintGlobe"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[250px] w-full items-center justify-center rounded-xl bg-[#FFFFFF] font-mono text-xs text-[#6D7665] sm:h-[275px]">
        Loading 3D Global Footprint...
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
  const [activeSkill, setActiveSkill] = useState<"search" | "campaigns" | "tools" | null>(null);
  const [certFilter, setCertFilter] = useState<"all" | "seo" | "ai" | "content" | "security">("all");
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const hub = HUB_DATA[selectedHub];

  const filteredExperiences = EXPERIENCES.filter(
    (exp) => expFilter === "all" || exp.tags.includes(expFilter)
  );

  const filteredCerts = FLAGSHIP_CERTS.filter(
    (cert) => certFilter === "all" || cert.category === certFilter
  );

  const totalArchiveCount = CERT_ARCHIVE_GROUPS.reduce((acc, g) => acc + g.items.length, 0);

  const handleSkillClick = (group: "search" | "campaigns" | "tools") => {
    const next = activeSkill === group ? null : group;
    setActiveSkill(next);
    if (next) {
      document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#FFFFFF] text-[#141712] selection:bg-[#65A30D]/15 selection:text-[#65A30D]">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#65A30D] to-[#A3E635]"
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 h-[72px] border-b border-[#141712]/10 bg-[#FFFFFF]/85 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-5 md:px-10">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#141712] font-display text-base text-[#FFFFFF] transition-colors hover:bg-[#65A30D]">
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
                className="rounded-full px-3.5 py-2 text-sm font-medium text-[#4A5243] transition-colors hover:bg-[#141712]/[0.05] hover:text-[#141712]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border border-[#141712]/10 bg-white px-3 py-1.5 text-xs font-medium text-[#4A5243] md:inline-flex">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#65A30D]" />
              Remote · India
            </span>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0A66C2]/25 bg-[#0A66C2]/[0.08] px-3 py-1.5 text-xs font-semibold text-[#0A66C2] transition-all hover:bg-[#0A66C2] hover:text-white"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="/assets/Bhuban-Chand-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[#141712] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#65A30D] md:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>PDF</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-[#141712]/12 bg-white lg:hidden"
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
            className="fixed inset-x-0 top-[72px] bottom-0 z-30 flex flex-col justify-between bg-[#FFFFFF]/98 p-6 backdrop-blur-lg lg:hidden"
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
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-4 border-b border-[#141712]/10 py-3.5 font-display text-2xl"
                >
                  <span className="font-mono text-xs text-[#65A30D]">{num}</span>
                  <span>{label}</span>
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#65A30D] py-3.5 text-sm font-semibold text-white"
              >
                Connect on LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="/assets/Bhuban-Chand-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#141712] py-3.5 text-sm font-medium text-white"
              >
                View / Download CV (PDF)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* HERO SECTION */}
        <section id="overview" className="py-10 md:py-16 lg:py-20">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-5 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#141712]/12 bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#141712]">
                <span className="h-2 w-2 rounded-full bg-[#65A30D]" />
                AVAILABLE FOR STRATEGIC GROWTH · INDIA · REMOTE
              </div>

              <h1 className="mb-5 font-display text-[3.5rem] leading-[0.9] tracking-[-0.03em] sm:text-[4.6rem] lg:text-[5.5rem]">
                <span className="block">Bhuban</span>
                <span className="mt-[-0.18em] block pl-2 font-script text-[1.15em] font-normal tracking-normal text-[#65A30D]">
                  Chand
                </span>
              </h1>

              <p className="mb-3.5 text-xl font-semibold tracking-tight text-[#141712] sm:text-2xl">
                Digital Growth Specialist &amp;
                <br />
                Marketing Strategist
              </p>

              <p className="mb-6 max-w-[54ch] text-[15.5px] leading-relaxed text-[#4A5243]">
                Helping <strong className="font-semibold text-[#141712]">agtech</strong>,{" "}
                <strong className="font-semibold text-[#141712]">fintech</strong>, and{" "}
                <strong className="font-semibold text-[#141712]">Zero Trust security</strong> teams turn search visibility and demand campaigns into measurable pipeline.
                <br />
                Currently driving growth remotely from India for{" "}
                <strong className="font-semibold text-[#141712]">SourceTrace</strong> and{" "}
                <strong className="font-semibold text-[#141712]">Renga Technologies</strong>.
              </p>

              {/* Promoted Key Stats */}
              <div className="mb-7 grid grid-cols-3 gap-3 rounded-2xl border border-[#141712]/12 bg-white p-4 shadow-sm">
                <div className="border-r border-[#141712]/10 pr-2">
                  <div className="font-display text-2xl font-medium text-[#65A30D] sm:text-[28px]">28+</div>
                  <div className="mt-0.5 text-xs text-[#4A5243]">Countries Reached</div>
                </div>
                <div className="border-r border-[#141712]/10 px-2">
                  <div className="font-display text-2xl font-medium text-[#65A30D] sm:text-[28px]">3</div>
                  <div className="mt-0.5 text-xs text-[#4A5243]">Continents Active</div>
                </div>
                <div className="pl-2">
                  <div className="font-display text-2xl font-medium text-[#65A30D] sm:text-[28px]">56+</div>
                  <div className="mt-0.5 text-xs text-[#4A5243]">Certifications</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-[10px] bg-[#65A30D] px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#65A30D]/25 transition-all hover:-translate-y-0.5 hover:bg-[#4D7C0F]"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#experience"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-[#141712]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[#141712] transition-all hover:-translate-y-0.5 hover:border-[#141712]"
                >
                  <span>Explore Work</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Right: 3D Three.js Global Footprint Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[22px] border border-[#141712]/12 bg-white p-5 shadow-[0_18px_42px_-12px_rgba(23,20,18,0.1)] sm:p-6"
            >
              <div className="mb-2 text-center">
                <span className="block text-xs font-semibold tracking-[0.24em] text-[#141712]">
                  GLOBAL FOOTPRINT
                </span>
                <div className="relative mx-auto mt-3 h-px w-3/4 bg-[#141712]/12">
                  <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#65A30D]" />
                </div>
              </div>

              {/* Three.js / React Three Fiber Interactive 3D Globe */}
              <GlobalFootprintGlobe selectedHub={selectedHub} onSelectHub={setSelectedHub} />

              {/* Hub Selector Pills */}
              <div className="mb-3 flex justify-center gap-1.5">
                {(Object.keys(HUB_DATA) as HubKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedHub(key)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                      selectedHub === key
                        ? "border-[#141712] bg-[#141712] text-white"
                        : "border-[#141712]/12 bg-[#FFFFFF] text-[#4A5243] hover:border-[#141712]/30"
                    }`}
                  >
                    {HUB_DATA[key].label}
                  </button>
                ))}
              </div>

              {/* Current Role Banner */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#65A30D]/15 bg-[#65A30D]/[0.065] px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#65A30D]/20 bg-white text-[#65A30D]">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <p className="truncate text-xs text-[#141712] sm:text-[13px]">
                    <strong className="mr-1 font-semibold text-[#65A30D]">{hub.prefix}</strong>
                    <span>{hub.org}</span>
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#65A30D]/20 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#65A30D]">
                  {hub.status}
                </span>
              </div>
              <p className="mt-2.5 text-center font-mono text-[11px] text-[#6D7665]">
                Drag globe to rotate · Click any hub to inspect role
              </p>
            </motion.div>
          </div>
        </section>

        {/* KINETIC MARQUEE */}
        <div className="overflow-hidden border-y border-[#141712]/12 bg-white py-3.5">
          <div className="flex w-max animate-[marquee_32s_linear_infinite] items-center gap-7 font-mono text-xs font-medium tracking-[0.14em] text-[#4A5243] hover:[animation-play-state:paused]">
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
                <span className="text-[#65A30D]">✦</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* GROWTH PILLARS BENTO */}
        <section id="impact" className="py-14 md:py-20">
          <div className="mx-auto max-w-[1200px] px-5 md:px-10">
            <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#65A30D]">
                  01 / GROWTH PILLARS
                </span>
                <h2 className="font-display text-3xl tracking-tight sm:text-[2.6rem]">
                  Where Strategy Meets Pipeline
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm text-[#4A5243]">
                Core arenas where search intelligence, demand campaigns, and channel architecture compound into measurable reach.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <motion.article
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#141712]/12 border-l-4 border-l-[#65A30D] bg-white p-6 shadow-sm lg:col-span-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#65A30D]/10 text-[#65A30D]">
                      <Globe className="h-4 w-4" />
                    </span>
                    <Badge variant="live">Agtech · Global</Badge>
                  </div>
                  <span className="rounded-full border border-[#141712]/12 bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider">
                    28 COUNTRIES
                  </span>
                </div>
                <h3 className="font-display text-2xl font-medium">
                  Traceability &amp; Sustainability Search Engine
                </h3>
                <p className="text-sm leading-relaxed text-[#4A5243]">
                  Shaping how SourceTrace’s <strong>DATAGREEN</strong> platform is discovered globally — aligning SEO, content, and demand campaigns around deforestation-rule readiness and smallholder supply chains.
                </p>
              </motion.article>

              <motion.article
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#141712]/12 border-l-4 border-l-[#65A30D] bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#65A30D]/10 text-[#65A30D]">
                      <TrendingUp className="h-4 w-4" />
                    </span>
                    <Badge variant="accent">Fintech &amp; IT</Badge>
                  </div>
                  <span className="rounded-full border border-[#141712]/12 bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider">
                    AFRICA · SOUTH ASIA
                  </span>
                </div>
                <h3 className="font-display text-xl font-medium">Cross-Border Fintech Strategy</h3>
                <p className="text-sm leading-relaxed text-[#4A5243]">
                  Guiding digital presence and campaign analytics for <strong>Renga Technologies</strong> and <strong>Renga Finsuite</strong> across transfers, credit, and insurance.
                </p>
              </motion.article>

              <motion.article
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#141712]/12 border-l-4 border-l-[#84CC16] bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#84CC16]/10 text-[#84CC16]">
                      <Shield className="h-4 w-4" />
                    </span>
                    <Badge variant="gold">Security SaaS</Badge>
                  </div>
                  <span className="rounded-full border border-[#141712]/12 bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider">
                    ZERO TRUST · ABM
                  </span>
                </div>
                <h3 className="font-display text-xl font-medium">Partner &amp; Intent-Led Demand</h3>
                <p className="text-sm leading-relaxed text-[#4A5243]">
                  Built reseller &amp; MSSP channel programs at <strong>InstaSafe</strong> (4-role progression in 12 months) and executed intent-data ABM campaigns at <strong>Aurigastar</strong>.
                </p>
              </motion.article>

              <motion.a
                whileHover={{ y: -4 }}
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#141712] bg-[#141712] p-6 text-[#FFFFFF] shadow-sm transition-colors hover:border-[#65A30D] lg:col-span-2"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#BEF264]/15 px-3 py-1 font-mono text-[11px] tracking-widest text-[#BEF264]">
                    PUBLIC VOICE
                  </span>
                  <span className="text-sm font-semibold text-[#BEF264]">Visit LinkedIn ↗</span>
                </div>
                <h3 className="font-display text-2xl font-medium">
                  B2B Growth, Search Strategy &amp; Pipeline Thinking
                </h3>
                <p className="text-sm leading-relaxed text-[#FFFFFF]/80">
                  Sharing practical notes on B2B SaaS demand, international SEO, AI search systems, and revenue-focused marketing on LinkedIn.
                </p>
              </motion.a>
            </div>
          </div>
        </section>

        {/* EXPERIENCE TIMELINE */}
        <section id="experience" className="border-y border-[#141712]/12 bg-[#F7FBE8] py-14 md:py-20">
          <div className="mx-auto max-w-[1200px] px-5 md:px-10">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#65A30D]">
                  02 / EXPERIENCE
                </span>
                <h2 className="font-display text-3xl tracking-tight sm:text-[2.6rem]">
                  Career Trajectory
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm text-[#4A5243]">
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
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                    expFilter === key
                      ? "border-[#141712] bg-[#141712] text-white"
                      : "border-[#141712]/12 bg-white text-[#4A5243] hover:border-[#141712]/30"
                  }`}
                >
                  <span>{label}</span>
                  <span className="font-mono text-xs opacity-70">{count}</span>
                </button>
              ))}
              {activeSkill && (
                <button
                  type="button"
                  onClick={() => setActiveSkill(null)}
                  className="ml-auto shrink-0 rounded-full border border-[#65A30D] bg-[#65A30D]/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#65A30D]"
                >
                  Clear skill highlight ×
                </button>
              )}
            </div>

            {/* Experience Cards with 3% Brand Tint & Company Logos */}
            <div className="flex flex-col gap-5">
              <AnimatePresence mode="popLayout">
                {filteredExperiences.map((exp) => {
                  const isHighlighted = activeSkill ? exp.skills.includes(activeSkill) : false;
                  const isDimmed = activeSkill ? !isHighlighted : false;

                  return (
                    <motion.article
                      layout
                      key={exp.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: isDimmed ? 0.35 : 1, y: 0, scale: isDimmed ? 0.99 : 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        background: `linear-gradient(135deg, rgba(${exp.brandRgb}, 0.03), rgba(${exp.brandRgb}, 0.03)), #ffffff`,
                        borderColor: isHighlighted
                          ? "#65A30D"
                          : `rgba(${exp.brandRgb}, 0.16)`,
                      }}
                      className={`rounded-2xl border p-5 shadow-sm transition-shadow hover:shadow-md sm:p-7 ${
                        exp.current ? "border-l-4 border-l-[#65A30D]" : ""
                      } ${isHighlighted ? "ring-2 ring-[#65A30D]/30" : ""}`}
                    >
                      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[#141712]/10 pb-4 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-3.5">
                          <div
                            style={{
                              background: `linear-gradient(135deg, rgba(${exp.brandRgb}, 0.04), rgba(${exp.brandRgb}, 0.04)), #ffffff`,
                              borderColor: `rgba(${exp.brandRgb}, 0.24)`,
                            }}
                            className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border p-2 shadow-sm"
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
                            <p className="text-xs text-[#6D7665] sm:text-sm">{exp.meta}</p>
                          </div>
                        </div>
                        <div className="sm:text-right">
                          <div className="text-sm font-semibold text-[#141712] sm:text-base">
                            {exp.role}
                          </div>
                          <time className="font-mono text-xs text-[#65A30D]">{exp.dates}</time>
                        </div>
                      </div>

                      {exp.bullets && (
                        <ul className="space-y-2">
                          {exp.bullets.map((bullet, idx) => (
                            <li
                              key={idx}
                              className="relative pl-4 text-sm leading-relaxed text-[#4A5243] before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-[#65A30D]"
                            >
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}

                      {exp.single && (
                        <p className="text-sm leading-relaxed text-[#4A5243]">{exp.single}</p>
                      )}

                      {exp.ladder && (
                        <div className="relative space-y-3.5 pl-4 before:absolute before:bottom-2 before:left-1 before:top-2 before:w-px before:bg-[#141712]/12">
                          {exp.ladder.map((step, i) => (
                            <div key={i} className="relative">
                              <span className="absolute -left-[15px] top-1.5 h-2 w-2 rounded-full border-2 border-[#65A30D] bg-white" />
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h4 className="text-sm font-semibold text-[#141712]">{step.role}</h4>
                                <span className="font-mono text-[11px] text-[#6D7665]">{step.date}</span>
                              </div>
                              <p className="mt-0.5 text-xs leading-relaxed text-[#4A5243] sm:text-sm">
                                {step.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {exp.skillPills && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {exp.skillPills.map((pill) => (
                            <span
                              key={pill}
                              className="rounded-md border border-[#141712]/10 bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#4A5243]"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* CAPABILITIES SECTION */}
        <section id="skills" className="py-14 md:py-20">
          <div className="mx-auto max-w-[1200px] px-5 md:px-10">
            <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#65A30D]">
                  03 / CAPABILITIES
                </span>
                <h2 className="font-display text-3xl tracking-tight sm:text-[2.6rem]">
                  Skills &amp; Craft
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm text-[#4A5243]">
                Click any discipline card to highlight matching roles in the Career Trajectory above.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  key: "search" as const,
                  num: "01 · ORGANIC DISCOVERY",
                  title: "Search",
                  summary:
                    "Technical & international search visibility, competitive intelligence, and pipeline-oriented keyword architecture.",
                  tokens: ["SEO", "International SEO", "Keywords", "Ahrefs", "Semrush", "Competitor Analysis"],
                  Icon: Search,
                },
                {
                  key: "campaigns" as const,
                  num: "02 · DEMAND & PARTNER",
                  title: "Campaigns",
                  summary:
                    "Full-funnel campaign execution, partner & reseller channel design, and analytical performance attribution.",
                  tokens: ["Campaign Management", "Channel Design", "Content", "Social", "Analysis"],
                  Icon: Layers,
                },
                {
                  key: "tools" as const,
                  num: "03 · PLATFORMS & RIGOR",
                  title: "Tools & Operations",
                  summary:
                    "CMS publishing, visual communication, SaaS GTM readiness, and quality-assurance discipline.",
                  tokens: ["WordPress", "Canva", "Communications", "Quality Assurance", "SaaS"],
                  Icon: Monitor,
                },
              ].map(({ key, num, title, summary, tokens, Icon }) => {
                const selected = activeSkill === key;
                return (
                  <motion.button
                    key={key}
                    type="button"
                    whileHover={{ y: -4 }}
                    onClick={() => handleSkillClick(key)}
                    className={`flex flex-col rounded-2xl border bg-white p-6 text-left shadow-sm transition-all ${
                      selected
                        ? "border-2 border-[#65A30D] bg-[#65A30D]/[0.03] shadow-md"
                        : "border-[#141712]/12 hover:border-[#65A30D]"
                    }`}
                  >
                    <div
                      className={`mb-4 grid h-11 w-11 place-items-center rounded-xl transition-colors ${
                        selected
                          ? "bg-[#65A30D] text-white"
                          : "bg-[#65A30D]/10 text-[#65A30D]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-medium tracking-wider text-[#6D7665]">
                      {num}
                    </span>
                    <h3 className="mt-1 mb-2 font-display text-2xl font-medium">{title}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-[#4A5243]">{summary}</p>
                    <div className="mb-5 flex flex-wrap gap-1.5">
                      {tokens.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[#141712]/10 bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#141712]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="mt-auto font-mono text-xs font-semibold text-[#65A30D]">
                      {selected ? "Active filter · Click to clear ✓" : "Click to highlight matching roles →"}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        {/* CREDENTIALS SECTION (With Official Brand Logos + Clean Expandable Archive) */}
        <section id="credentials" className="border-y border-[#141712]/12 bg-[#F7FBE8] py-14 md:py-20">
          <div className="mx-auto max-w-[1200px] px-5 md:px-10">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#65A30D]">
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
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                      certFilter === key
                        ? "border-[#141712] bg-[#141712] text-white"
                        : "border-[#141712]/12 bg-white text-[#4A5243] hover:border-[#141712]/30"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Flagship 9 Credential Cards with Brand Logos */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredCerts.map((cert) => (
                  <motion.a
                    layout
                    key={cert.title}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    whileHover={{ y: -3 }}
                    className="group flex flex-col justify-between gap-4 rounded-2xl border border-[#141712]/12 bg-white p-5 shadow-sm transition-shadow hover:border-[#65A30D]/40 hover:shadow-md"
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
                          <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#65A30D]">
                            {cert.issuer}
                          </span>
                          <span className="font-mono text-[11px] text-[#6D7665]">{cert.status}</span>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#6D7665] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#65A30D]" />
                    </div>

                    <div>
                      <h3 className="text-base font-semibold leading-snug text-[#141712]">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md border border-[#141712]/10 bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[11px] text-[#4A5243]">
                        {cert.credentialId ? `ID · ${cert.credentialId}` : cert.tag}
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#65A30D]">
                        Show credential
                      </span>
                    </div>
                  </motion.a>
                ))}
              </AnimatePresence>
            </div>

            {/* Uncluttered Expandable Full Archive */}
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAllCerts((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-[#141712]/18 bg-white px-5 py-2.5 text-sm font-semibold text-[#141712] shadow-sm transition-all hover:border-[#65A30D] hover:text-[#65A30D]"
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
                        className="rounded-2xl border border-[#141712]/12 bg-white p-5 shadow-sm"
                      >
                        <div className="mb-3 flex items-center justify-between border-b border-[#141712]/10 pb-2.5">
                          <h3 className="font-display text-lg font-medium text-[#141712]">
                            {group.groupTitle}
                          </h3>
                          <span className="font-mono text-xs text-[#6D7665]">
                            {group.items.length}
                          </span>
                        </div>
                        <ul className="divide-y divide-[#141712]/[0.07]">
                          {group.items.map((item) => (
                            <li key={item.title} className="py-2.5 first:pt-0 last:pb-0">
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <img
                                    src={item.logo}
                                    alt={item.issuer}
                                    className="h-5 w-5 shrink-0 rounded object-contain"
                                  />
                                  <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-[#141712]">
                                      {item.title}
                                    </p>
                                    <p className="font-mono text-[11px] text-[#6D7665]">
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
                                    className="shrink-0 rounded-full border border-[#141712]/12 px-2.5 py-1 font-mono text-[11px] font-medium text-[#65A30D] transition-colors hover:border-[#65A30D] hover:bg-[#65A30D] hover:text-white"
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

        {/* EDUCATION & COMMUNICATION */}
        <section id="education" className="py-14 md:py-20">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 md:px-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
            <div>
              <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#65A30D]">
                05 / EDUCATION
              </span>
              <h2 className="mb-6 font-display text-3xl tracking-tight sm:text-[2.4rem]">
                Academic Background
              </h2>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.school}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-[#141712]/12 bg-white p-5 shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    <div>
                      <h3 className="text-base font-semibold text-[#141712]">{edu.school}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A5243]">{edu.degree}</p>
                    </div>
                    <span className="font-mono text-xs font-medium text-[#65A30D]">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-2 block font-mono text-xs font-medium tracking-[0.14em] text-[#65A30D]">
                06 / LANGUAGES &amp; REACH
              </span>
              <h2 className="mb-6 font-display text-3xl tracking-tight sm:text-[2.4rem]">
                Communication
              </h2>
              <div className="mb-5 space-y-3">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl border border-[#141712]/12 bg-white px-4 py-3.5 shadow-sm"
                  >
                    <div className="mb-2 flex items-baseline justify-between">
                      <span className="font-semibold text-[#141712]">{lang.name}</span>
                      <span className="font-mono text-xs text-[#6D7665]">{lang.level}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#F7FBE8]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#65A30D] to-[#A3E635]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl border border-[#141712] bg-[#141712] p-5 text-[#FFFFFF] transition-transform hover:-translate-y-0.5 hover:border-[#65A30D]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-widest text-[#FFFFFF]/65">
                    DIRECT PROFILE
                  </span>
                  <span className="text-xs font-semibold text-[#BEF264]">LinkedIn ↗</span>
                </div>
                <div className="mt-1.5 mb-1 font-display text-3xl text-[#BEF264]">Let’s Connect</div>
                <p className="text-xs leading-relaxed text-[#FFFFFF]/80">
                  Open to strategic growth, search, and B2B marketing conversations across agtech, fintech, and SaaS.
                </p>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#141712]/12 bg-[#FFFFFF] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center md:px-10">
          <div className="flex items-center gap-3.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#141712] font-display text-base text-[#FFFFFF]">
              BC
            </span>
            <div>
              <p className="text-sm font-semibold">Bhuban Chand</p>
              <p className="text-xs text-[#6D7665]">
                Digital Growth Specialist · Remote from India
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0A66C2] hover:underline"
            >
              LinkedIn ↗
            </a>
            <a href="#top" className="text-[#4A5243] hover:text-[#65A30D]">
              Back to top ↑
            </a>
            <a
              href="/assets/Bhuban-Chand-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4A5243] hover:text-[#65A30D]"
            >
              CV (PDF) ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
