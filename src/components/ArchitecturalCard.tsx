"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ArchitecturalCardProps {
    title: string;
    subtitle?: string;
    metadata?: string;
    children: ReactNode;
    className?: string;
}

export default function ArchitecturalCard({
    title,
    subtitle,
    metadata,
    children,
    className,
}: ArchitecturalCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={cn(
                "group relative border border-white/10 bg-surface p-8 space-y-6 hover:border-accent-primary transition-all duration-500",
                className
            )}
        >
            <header className="space-y-1">
                <div className="flex justify-between items-start">
                    <span className="mono-signal text-[10px] opacity-60">ID://{metadata || "SYS_CORE"}</span>
                    <div className="w-2 h-2 border border-accent-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-tight">{title}</h3>
                {subtitle && <p className="text-xs text-secondary-text uppercase tracking-widest font-semibold">{subtitle}</p>}
            </header>

            <div className="text-secondary-text text-sm leading-relaxed">
                {children}
            </div>

            <footer className="pt-4 flex items-center space-x-2">
                <div className="h-px flex-grow bg-white/10 group-hover:bg-accent-primary/20 transition-colors" />
                <span className="text-[10px] font-mono opacity-40">0x//882</span>
            </footer>
        </motion.div>
    );
}
