import ArchitecturalCard from "@/components/ArchitecturalCard";
import PageTransition from "@/components/PageTransition";
import LatticeEngine3D from "@/components/LatticeEngine3D";
import { ArrowLeft, Layers, GitBranch, Cpu, Maximize } from "lucide-react";
import Link from "next/link";

export default function LatticePage() {
    return (
        <PageTransition>
            <main className="relative min-h-screen bg-background overflow-hidden selection:bg-accent-primary selection:text-black pt-32">
                {/* Hero */}
                <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-48">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
                        <div className="space-y-8">
                            <div className="mono-signal">CATEGORY: PERFORMANCE_PLANNING</div>
                            <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold text-white uppercase tracking-tighter leading-[0.9] sm:leading-none">
                                PROJECT ARCHITECTURE<span className="block text-accent-primary">THAT SCALES</span>
                            </h1>
                            <p className="text-lg sm:text-xl text-secondary-text max-w-lg italic border-l-2 border-accent-primary pl-6">
                                Lattice is a structured planning engine designed for high-stakes environments where precision is non-negotiable.
                            </p>
                        </div>
                        <div className="relative aspect-square border border-white/10 bg-surface/50 backdrop-blur-sm p-4 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 to-transparent" />
                            <div className="h-full w-full border border-white/5 relative">
                                <LatticeEngine3D />
                            </div>
                            <div className="absolute top-4 right-4 mono-signal text-[10px] z-20">VISUAL_SYS // v2.0_ORTHO</div>
                        </div>
                    </div>
                </section>

                {/* Core Features */}
                <section className="relative z-10 bg-surface py-32 border-y border-white/5">
                    <div className="max-w-7xl mx-auto px-6 space-y-24">
                        <div className="text-center space-y-2">
                            <span className="mono-signal">STRUCTURAL_CAPABILITIES</span>
                            <h2 className="text-4xl font-extrabold text-white uppercase tracking-tighter">THE PLANNING ENGINE</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="space-y-6">
                                <Layers className="text-accent-primary w-6 h-6" />
                                <h3 className="text-white font-bold uppercase tracking-widest text-sm">Adaptive Depth</h3>
                                <p className="text-secondary-text text-xs leading-relaxed">
                                    Automatically adjusts administrative overhead based on project complexity. Only deploy the structures you need.
                                </p>
                            </div>
                            <div className="space-y-6">
                                <GitBranch className="text-accent-primary w-6 h-6" />
                                <h3 className="text-white font-bold uppercase tracking-widest text-sm">WBS Logic</h3>
                                <p className="text-secondary-text text-xs leading-relaxed">
                                    Rigid Work Breakdown Structures with integrated Product and Organizational mapping (WBS/PBS/OBS).
                                </p>
                            </div>
                            <div className="space-y-6">
                                <Cpu className="text-accent-primary w-6 h-6" />
                                <h3 className="text-white font-bold uppercase tracking-widest text-sm">Critical Path</h3>
                                <p className="text-secondary-text text-xs leading-relaxed">
                                    Real-time dependency modeling with buffers optimized for Critical Chain Project Management (CCPM).
                                </p>
                            </div>
                            <div className="space-y-6">
                                <Maximize className="text-accent-primary w-6 h-6" />
                                <h3 className="text-white font-bold uppercase tracking-widest text-sm">Scale Invariant</h3>
                                <p className="text-secondary-text text-xs leading-relaxed">
                                    Engineered to handle 50,000+ dependencies with zero-latency visual updates and scenario simulations.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Narrative Section */}
                <section className="relative z-10 max-w-4xl mx-auto px-6 py-48 text-center space-y-8">
                    <span className="mono-signal">PHILOSOPHY</span>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tighter">CONTEXT_OVER_TASKS</h2>
                    <p className="text-secondary-text text-lg italic">
                        "The failure of modern project management tools is their focus on the task. Lattice focuses on the architecture of the project. By defining the context first, we ensure that every action is mathematically aligned with the objective."
                    </p>
                </section>

                {/* Footer */}
                <footer className="relative z-10 bg-background py-24 border-t border-white/5">
                    <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
                        <Link href="/" className="text-white font-extrabold tracking-tighter text-3xl uppercase">
                            ROB<span className="text-accent-primary">/</span>CORE
                        </Link>
                        <div className="mono-signal text-[10px] flex flex-col md:flex-row justify-center items-center gap-4 md:gap-12 opacity-50 uppercase">
                            <span>© 2026 ROBCORE SYSTEMS</span>
                            <Link href="/privacy-policy" className="hover:text-accent-primary transition-colors">Privacy Policy</Link>
                            <span>ENGINEERED_IN_UK</span>
                        </div>
                    </div>
                </footer>
            </main>
        </PageTransition>
    );
}
