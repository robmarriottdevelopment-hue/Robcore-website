"use client";

import PageTransition from "@/components/PageTransition";
import SystemGraph from "@/components/SystemGraph";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicyPage() {
    return (
        <PageTransition>
            <main className="relative min-h-screen bg-background overflow-hidden selection:bg-accent-primary selection:text-black pt-32 pb-48">
                <SystemGraph />

                <section className="relative z-10 max-w-4xl mx-auto px-6 pt-12">
                    <Link href="/" className="inline-flex items-center space-x-2 text-secondary-text hover:text-accent-primary transition-colors group mb-12">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span className="mono-signal text-[10px] uppercase font-bold tracking-widest">RET_CORE_SYS</span>
                    </Link>

                    <div className="space-y-8 mb-16">
                        <div className="mono-signal text-accent-primary/60">SYSTEM_LEGAL // v1.0</div>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white uppercase tracking-tighter leading-none">
                            PRIVACY <span className="text-accent-primary">POLICY</span>
                        </h1>
                        <p className="text-secondary-text text-sm mono-signal uppercase tracking-widest">Effective Date: March 4, 2026</p>
                    </div>

                    <div className="space-y-12 text-secondary-text leading-relaxed prose prose-invert max-w-none">
                        <div className="space-y-4">
                            <h2 className="text-white font-bold uppercase tracking-widest text-sm border-l border-accent-primary/40 pl-4">1.0 INTRODUCTION</h2>
                            <p>
                                At RobCore Systems, we architect digital environments with precision and integrity. This Privacy Policy outlines how we handle information within our systems and platforms. We are committed to transparency in our data practices.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-white font-bold uppercase tracking-widest text-sm border-l border-accent-primary/40 pl-4">2.0 DATA COLLECTION</h2>
                            <p>
                                Our platforms are designed for professional use. We collect minimal personal information necessary for system operation:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Account information (Name, Professional Email)</li>
                                <li>System usage telemetry (to optimize performance and structural depth)</li>
                                <li>Communication data (when you contact us regarding partnerships or support)</li>
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-white font-bold uppercase tracking-widest text-sm border-l border-accent-primary/40 pl-4">3.0 USE OF DATA</h2>
                            <p>
                                Data architected within RobCore is used exclusively for:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Providing and maintaining our core services</li>
                                <li>Improving structural integrity and performance models</li>
                                <li>Facilitating secure professional engagements</li>
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-white font-bold uppercase tracking-widest text-sm border-l border-accent-primary/40 pl-4">4.0 DATA RETENTION</h2>
                            <p>
                                We retain information for as long as necessary to fulfill the purposes outlined in this policy or as required by law. As an engineering studio, we prioritize the stability and long-term validity of structured data.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-white font-bold uppercase tracking-widest text-sm border-l border-accent-primary/40 pl-4">5.0 THIRD-PARTY SERVICES</h2>
                            <p>
                                We may utilize high-performance third-party infrastructure to host our systems. These partners are selected for their security standards and architectural reliability. We do not sell your data to third parties.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-white font-bold uppercase tracking-widest text-sm border-l border-accent-primary/40 pl-4">6.0 SECURITY</h2>
                            <p>
                                Security is intrinsic to our architecture. We implement robust technical and organizational measures to protect your data from unauthorized access, loss, or alteration.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-white font-bold uppercase tracking-widest text-sm border-l border-accent-primary/40 pl-4">7.0 CONTACT INFORMATION</h2>
                            <p>
                                For inquiries regarding our privacy practices or data architecture, please contact our systems office:
                            </p>
                            <p className="text-accent-primary font-mono text-sm underline underline-offset-4">
                                rob.marriott.development@googlemail.com
                            </p>
                        </div>
                    </div>
                </section>

                <footer className="relative z-10 w-full border-t border-white/5 py-12 px-6 mt-24">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="flex items-center space-x-4">
                            <span className="text-white font-extrabold tracking-tighter text-xl uppercase">ROB<span className="text-accent-primary">/</span>CORE</span>
                            <span className="h-4 w-px bg-white/10" />
                            <span className="text-[10px] text-secondary-text mono-signal">London // UK</span>
                        </div>
                        <p className="text-[10px] text-secondary-text mono-signal uppercase">© 2026 RobCore Systems. All rights architected.</p>
                    </div>
                </footer>
            </main>
        </PageTransition>
    );
}
