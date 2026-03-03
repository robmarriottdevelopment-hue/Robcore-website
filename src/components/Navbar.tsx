"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-6 md:py-6 border-b border-white/5 bg-background/80 backdrop-blur-md"
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link href="/" className="flex items-center space-x-2 group">
                    <span className="text-white font-extrabold tracking-tighter text-lg md:text-xl uppercase">
                        ROB<span className="text-accent-primary">/</span>CORE
                    </span>
                </Link>

                <div className="flex items-center space-x-3 md:space-x-6 lg:space-x-8">
                    <Link
                        href="/"
                        className={cn(
                            "text-[9px] md:text-[10px] mono-signal font-bold tracking-widest uppercase transition-colors",
                            pathname === "/" ? "text-accent-primary" : "text-secondary-text hover:text-white"
                        )}
                    >
                        SYS_HOME
                    </Link>
                    <Link
                        href="/architecture"
                        className={cn(
                            "text-[9px] md:text-[10px] mono-signal font-bold tracking-widest uppercase transition-colors",
                            pathname === "/architecture" ? "text-accent-primary" : "text-secondary-text hover:text-white"
                        )}
                    >
                        STUDIO_ARCH
                    </Link>
                    <Link
                        href="/lattice"
                        className={cn(
                            "text-[9px] md:text-[10px] mono-signal font-bold tracking-widest uppercase transition-colors",
                            pathname === "/lattice" ? "text-accent-primary" : "text-secondary-text hover:text-white"
                        )}
                    >
                        LATTICE/PM
                    </Link>
                    <span className="h-4 w-px bg-white/10 hidden lg:block" />
                    <button className="hidden lg:block text-[10px] mono-signal font-bold tracking-widest uppercase text-secondary-text hover:text-white transition-colors">
                        PARTNERSHIPS
                    </button>
                    {/* Mobile Menu Placeholder - For MVP polish */}
                    <button className="lg:hidden p-1 border border-white/10 rounded group">
                        <span className="text-[8px] mono-signal font-bold text-secondary-text group-hover:text-accent-primary">MENU</span>
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}
