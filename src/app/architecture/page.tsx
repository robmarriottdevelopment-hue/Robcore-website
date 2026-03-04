"use client";

import ArchitecturalCard from "@/components/ArchitecturalCard";
import PageTransition from "@/components/PageTransition";
import SystemGraph from "@/components/SystemGraph";
import { Shield, Cpu, Layers, Maximize, Zap, Anchor } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ArchitecturePage() {
    return (
        <PageTransition>
            <main className="relative min-h-screen bg-background overflow-hidden selection:bg-accent-primary selection:text-black pt-32 pb-48">
                <SystemGraph />

                {/* Profile Section */}
                <section className="relative z-10 max-w-7xl mx-auto px-6 pt-12 border-b border-white/5 pb-24">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                        <div className="space-y-8">
                            <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8 }}
                                className="mono-signal"
                            >
                                STUDIO_PROFILE // v1.0
                            </motion.div>
                            <motion.h1
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white uppercase tracking-tighter leading-none"
                            >
                                WHO <span className="text-accent-primary drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]">WE ARE</span>
                            </motion.h1>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 1, delay: 0.4 }}
                                className="space-y-6 text-lg sm:text-xl text-secondary-text border-l border-accent-primary/20 pl-4 md:pl-6 leading-relaxed"
                            >
                                <p>
                                    RobCore is a UK-based digital product studio focused on designing and engineering structured software systems for complex professional environments.
                                </p>
                                <p>
                                    We build platforms that help organisations manage complexity — clearly, reliably, and at scale.
                                </p>
                            </motion.div>
                        </div>
                        <motion.div
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="bg-surface/30 p-8 sm:p-12 border border-white/5 mt-8 md:mt-0 backdrop-blur-sm relative"
                        >
                            <div className="absolute top-0 right-0 w-8 h-8 border-r border-t border-accent-primary/20" />
                            <p className="text-secondary-text italic leading-relaxed relative z-10">
                                "Our work sits at the intersection of structure and technology. We do not build generic apps or lightweight tools. We design systems that organise information, processes, and decision-making in ways that make complexity usable."
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Capability Model */}
                <section className="relative z-10 max-w-7xl mx-auto px-6 py-32 space-y-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-2"
                    >
                        <span className="mono-signal text-accent-primary/60">CAPABILITY_MODEL</span>
                        <h2 className="text-4xl font-extrabold text-white uppercase tracking-tighter">WHAT WE DO</h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <ArchitecturalCard title="Complex Project Planning" metadata="CAP_01">
                            Our flagship platforms allow organisations to define context first, then apply the appropriate level of architectural depth. Systems adapt from simplicity to full structural modelling.
                        </ArchitecturalCard>
                        <ArchitecturalCard title="Learning & Capability" metadata="CAP_02">
                            Structuring learning and capability development into systemic environments that clarify progress and competence tracking.
                        </ArchitecturalCard>
                        <ArchitecturalCard title="Accreditation & Competency" metadata="CAP_03">
                            Designing digital backbones for professional accreditation, ensuring data integrity and long-term validity of competency records.
                        </ArchitecturalCard>
                        <ArchitecturalCard title="Process Modelling" metadata="CAP_04">
                            Building environments that clarify complex process structures without overwhelming the end-user. High-performance logic for operational clarity.
                        </ArchitecturalCard>
                    </div>
                </section>

                {/* Philosophy & Think Section */}
                <section className="relative z-10 bg-surface/50 py-32 border-y border-white/5">
                    <div className="max-w-7xl mx-auto px-6 space-y-24">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-center space-y-2"
                        >
                            <span className="mono-signal text-accent-primary/60">PHILOSOPHY_PRINCIPLES</span>
                            <h2 className="text-4xl font-extrabold text-white uppercase tracking-tighter">HOW WE THINK</h2>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="space-y-6">
                                <Layers className="text-accent-primary w-6 h-6" />
                                <h3 className="text-white font-bold uppercase tracking-widest text-sm text-accent-primary">Structure First</h3>
                                <p className="text-secondary-text text-sm leading-relaxed">
                                    We believe complexity must be structured before it can be scaled. We design environments that clarify structure without hiding necessary detail.
                                </p>
                            </div>
                            <div className="space-y-6">
                                <Cpu className="text-accent-primary w-6 h-6" />
                                <h3 className="text-white font-bold uppercase tracking-widest text-sm text-accent-primary">Architectural Logic</h3>
                                <p className="text-secondary-text text-sm leading-relaxed">
                                    We build at the architectural level — not just at the feature level. Every action is mathematically aligned with the broader system objective.
                                </p>
                            </div>
                            <div className="space-y-6">
                                <Shield className="text-accent-primary w-6 h-6" />
                                <h3 className="text-white font-bold uppercase tracking-widest text-sm text-accent-primary">Engineered Durability</h3>
                                <p className="text-secondary-text text-sm leading-relaxed">
                                    Modular, performance-first, and secure-by-design. Our goal is to engineer systems that remain robust as organisations evolve.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Bespoke Partnerships */}
                <section className="relative z-10 max-w-7xl mx-auto px-6 py-48 text-center sm:text-left">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-center">
                        <div className="md:col-span-2 space-y-8">
                            <span className="mono-signal">STRATEGIC_ENGAGEMENT</span>
                            <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tighter">BEYOND OUR PRODUCTS</h2>
                            <p className="text-xl text-secondary-text leading-relaxed">
                                RobCore partners with organisations that require bespoke system architecture where existing tools are insufficient. We engage at system level to design digital environments tailored to operational complexity.
                            </p>
                        </div>
                        <div className="flex justify-center md:justify-end">
                            <a
                                href="mailto:rob.marriott.development@googlemail.com"
                                className="h-48 w-48 rounded-full border border-accent-primary/20 flex items-center justify-center group hover:bg-accent-primary transition-all duration-500"
                            >
                                <span className="text-[10px] mono-signal text-white font-bold uppercase tracking-widest group-hover:text-black">INITIATE_ENQUIRY</span>
                            </a>
                        </div>
                    </div>
                </section>

                <footer className="relative z-10 w-full border-t border-white/5 pt-24 text-center">
                    <div className="mono-signal text-[10px] flex justify-center items-center gap-12 opacity-30 uppercase">
                        <span>UK_STUDIO_ARCH</span>
                        <span>© 2026 ROBCORE</span>
                        <Link href="/privacy-policy" className="hover:text-accent-primary transition-colors">Privacy Policy</Link>
                        <span>V1.P.MODEL</span>
                    </div>
                </footer>

            </main>
        </PageTransition>
    );
}
