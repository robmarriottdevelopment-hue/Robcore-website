"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: "SYS_HOME", href: "/" },
        { name: "STUDIO_ARCH", href: "/architecture" },
        { name: "LATTICE/PM", href: "/lattice" },
    ];

    const emailLink = "mailto:rob.marriott.development@googlemail.com";

    return (
        <>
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

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "text-[10px] mono-signal font-bold tracking-widest uppercase transition-colors",
                                    pathname === link.href ? "text-accent-primary" : "text-secondary-text hover:text-white"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <span className="h-4 w-px bg-white/10" />
                        <a
                            href={emailLink}
                            className="text-[10px] mono-signal font-bold tracking-widest uppercase bg-white/5 border border-white/10 px-4 py-2 hover:bg-accent-primary hover:text-background transition-all duration-300"
                        >
                            ENQUIRE
                        </a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden p-2 text-white border border-white/10 rounded group"
                    >
                        {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Drawer */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[45] lg:hidden bg-background pt-24 px-6"
                    >
                        <div className="flex flex-col space-y-8">
                            <div className="space-y-4">
                                <span className="mono-signal text-[10px] opacity-40 uppercase tracking-widest">Navigation_Index</span>
                                <div className="flex flex-col space-y-6">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.name}
                                            href={link.href}
                                            onClick={() => setIsMenuOpen(false)}
                                            className={cn(
                                                "text-2xl font-extrabold tracking-tighter uppercase",
                                                pathname === link.href ? "text-accent-primary" : "text-white"
                                            )}
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-8 border-t border-white/5 space-y-6">
                                <span className="mono-signal text-[10px] opacity-40 uppercase tracking-widest">Connect_Portal</span>
                                <a
                                    href={emailLink}
                                    className="flex items-center space-x-4 group"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent-primary transition-colors">
                                        <Mail className="w-5 h-5 text-white group-hover:text-background" />
                                    </div>
                                    <div className="flex flex-col text-left">
                                        <span className="text-white font-bold uppercase tracking-widest text-sm">Send Enquiry</span>
                                        <span className="text-secondary-text text-[10px] mono-signal">rob.marriott.development@...</span>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
