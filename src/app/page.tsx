"use client";

import ArchitecturalCard from "@/components/ArchitecturalCard";
import PageTransition from "@/components/PageTransition";
import SystemGraph from "@/components/SystemGraph";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <PageTransition>
      <main className="relative min-h-screen flex flex-col items-center px-6 overflow-hidden bg-transparent pt-32">
        <SystemGraph />
        <div className="relative z-10 max-w-4xl text-center space-y-8">
          <header className="space-y-4">
            <div className="flex items-center justify-center space-x-2 mono-signal">
              <span>S_ARCH_CORE [v1.0]</span>
              <span className="w-1 h-1 rounded-full bg-accent-primary animate-pulse" />
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter text-white uppercase leading-none">
              ROB<span className="text-accent-primary">/</span>CORE
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-secondary-text font-medium max-w-2xl mx-auto leading-tight px-4 md:px-0">
              Engineering Structured Intelligence for Complex Environments.
            </p>
            <div className="pt-4 flex justify-center items-center space-x-4 opacity-40 px-6">
              <span className="mono-signal text-[7px] sm:text-[8px] md:text-[10px] tracking-[0.2em] whitespace-normal md:whitespace-nowrap text-center">Core systems // Core architecture // Core logic // Core intelligence</span>
            </div>
          </header>

          <section className="pt-8 md:pt-12">
            <Link href="/architecture">
              <button className="group flex items-center space-x-4 mx-auto border border-white/10 px-6 py-3 md:px-8 md:py-4 bg-surface hover:border-accent-primary transition-all duration-300">
                <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-white">Explore Our Architecture</span>
                <ArrowRight className="w-4 h-4 text-accent-primary group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </section>
        </div>

        {/* Featured Platform: Lattice */}
        <div className="relative z-10 w-full max-w-7xl px-6 mt-32 space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-8">
            <div className="space-y-2">
              <span className="mono-signal">FLAGSHIP_PLATFORM</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tighter">LATTICE<span className="text-accent-primary">/</span>PM</h2>
            </div>
            <p className="text-secondary-text max-w-md text-sm md:text-base italic">
              "Project architecture that scales with context. Not a task manager—a structured planning engine."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ArchitecturalCard
              title="Structural Depth"
              subtitle="WBS / PBS / CBS / OBS"
              metadata="LAT_01"
            >
              Lattice adapts its structural depth based on project complexity, ensuring alignment across work, product, cost, and organizational breakdowns.
            </ArchitecturalCard>
            <ArchitecturalCard
              title="Dependency Logic"
              subtitle="Critical Path & Chain"
              metadata="LAT_02"
            >
              High-performance modeling for complex interdependencies. Optimize resource buffers and visualize critical chain paths in real-time.
            </ArchitecturalCard>
            <ArchitecturalCard
              title="Scenario Modeling"
              subtitle="Predictive Augmentation"
              metadata="LAT_03"
            >
              Subtle AI-driven optimization helps engineers model complex scenarios and identify structural risks before execution.
            </ArchitecturalCard>
          </div>
        </div>

        {/* Engineering Principles */}
        <div className="relative z-10 w-full max-w-7xl px-6 mt-32 space-y-12 mb-48">
          <div className="space-y-2 text-center">
            <span className="mono-signal">CORE_PRINCIPLES</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-tighter">ENGINEERING STANDARDS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-4 p-8 border-l border-white/10">
              <h4 className="text-white font-bold uppercase tracking-widest text-xs">Precision</h4>
              <p className="text-secondary-text text-sm">Eliminating ambiguity through rigid system definitions and clear architectural boundaries.</p>
            </div>
            <div className="space-y-4 p-8 border-l border-white/10">
              <h4 className="text-white font-bold uppercase tracking-widest text-xs">Structure</h4>
              <p className="text-secondary-text text-sm">Every element is a component of a larger logic. We architect for structural integrity first.</p>
            </div>
            <div className="space-y-4 p-8 border-l border-white/10">
              <h4 className="text-white font-bold uppercase tracking-widest text-xs">Performance</h4>
              <p className="text-secondary-text text-sm">Low-latency, high-availability systems designed for high-frequency professional use.</p>
            </div>
            <div className="space-y-4 p-8 border-l border-white/10">
              <h4 className="text-white font-bold uppercase tracking-widest text-xs">Durability</h4>
              <p className="text-secondary-text text-sm">Digital systems built to outlast market cycles, engineered with long-term stability in mind.</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-7xl px-6 mt-32 space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-8">
            <div className="space-y-2">
              <span className="mono-signal">SYSTEMS_PORTFOLIO</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tighter">ARCHITECTURAL OVERVIEW</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="group space-y-4">
              <div className="aspect-video bg-surface border border-white/5 overflow-hidden relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/diagnostic-viz.jpg"
                    alt="Diagnostic Intelligence System"
                    fill
                    className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 mono-signal text-[10px] z-10">CORE_ENG // 001</div>
              </div>
              <h3 className="text-white font-bold uppercase tracking-widest text-lg group-hover:text-accent-primary transition-colors">Diagnostic Intelligence System</h3>
              <p className="text-secondary-text text-sm max-w-md">A structured analytical environment for management consultants to identify root causes, surface systemic patterns, and translate organisational data into strategic insight. Designed to support diagnosis, maturity assessment, thematic analysis, and evidence-led transformation.</p>
            </div>
            <div className="group space-y-4">
              <div className="aspect-video bg-surface border border-white/5 overflow-hidden relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/competency-dash.png"
                    alt="Competency Intelligence Engine"
                    fill
                    className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 mono-signal text-[10px] z-10">CORE_ENG // 002</div>
              </div>
              <h3 className="text-white font-bold uppercase tracking-widest text-lg group-hover:text-accent-primary transition-colors">Competency Intelligence Engine</h3>
              <p className="text-secondary-text text-sm max-w-md">An integrated learning and capability architecture designed to align competency frameworks, resource intelligence, and structured development pathways. Built to give organisations visibility over capability maturity, skill progression, and deployment readiness — all within a unified digital environment.</p>
            </div>
          </div>
        </div>

        {/* Studio Capability Section */}
        <div className="relative z-10 w-full max-w-7xl px-6 mt-48 mb-48 text-center border-t border-white/5 pt-24">
          <div className="max-w-2xl mx-auto space-y-8">
            <span className="mono-signal">SYSTEM_PARTNERSHIPS</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tighter">BEYOND THE CORE</h2>
            <p className="text-secondary-text text-lg">
              Our independent platforms are built on a proprietary architecture. We occasionally extend this core to partner with organizations on bespoke high-complexity systems.
            </p>
            <a
              href="mailto:rob.marriott.development@googlemail.com"
              className="text-accent-primary font-mono text-sm uppercase tracking-widest hover:underline decoration-2 underline-offset-8"
            >
              Enquire about System Architecture Partnerships [&gt;]
            </a>
          </div>
        </div>

        <footer className="relative z-10 w-full border-t border-white/5 py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center space-x-4">
              <span className="text-white font-extrabold tracking-tighter text-xl uppercase">ROB<span className="text-accent-primary">/</span>CORE</span>
              <span className="h-4 w-px bg-white/10" />
              <span className="text-[10px] text-secondary-text mono-signal">London // UK</span>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
              <Link href="/privacy-policy" className="text-[10px] text-secondary-text mono-signal uppercase hover:text-accent-primary transition-colors">Privacy Policy</Link>
              <p className="text-[10px] text-secondary-text mono-signal uppercase">© 2026 RobCore Systems. All rights architected.</p>
            </div>
          </div>
        </footer>
      </main>
    </PageTransition>
  );
}
