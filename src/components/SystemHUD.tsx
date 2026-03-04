"use client";

import { useSystemStore } from "@/store/useSystemStore";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function SystemHUD() {
    const mouseCoords = useSystemStore(state => state.mouseCoords);
    const systemStatus = useSystemStore(state => state.systemStatus);
    const activeContext = useSystemStore(state => state.activeContext);
    const scrollProgress = useSystemStore(state => state.scrollProgress);
    const setMouseCoords = useSystemStore(state => state.setMouseCoords);
    const setScrollProgress = useSystemStore(state => state.setScrollProgress);
    const setActiveContext = useSystemStore(state => state.setActiveContext);

    const [latency, setLatency] = useState(12);
    const pathname = usePathname();

    useEffect(() => {
        // Update context based on route - with condition to avoid unnecessary re-renders
        if (pathname === "/" && activeContext !== "ROBCORE") setActiveContext("ROBCORE");
        else if (pathname === "/lattice" && activeContext !== "LATTICE") setActiveContext("LATTICE");
        else if (pathname === "/architecture" && activeContext !== "SYSTEMS") setActiveContext("SYSTEMS");

        const handleMouseMove = (e: MouseEvent) => {
            setMouseCoords({ x: e.clientX, y: e.clientY });
        };

        const handleScroll = () => {
            requestAnimationFrame(() => {
                const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
                const progress = totalScroll > 0 ? window.scrollY / totalScroll : 0;
                setScrollProgress(progress);
            });
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("scroll", handleScroll);

        const latencyInterval = setInterval(() => {
            setLatency(10 + Math.floor(Math.random() * 5));
        }, 3000);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("scroll", handleScroll);
            clearInterval(latencyInterval);
        };
    }, [pathname, activeContext, setActiveContext, setMouseCoords, setScrollProgress]);

    return (
        <div className="fixed inset-0 z-[40] pointer-events-none p-6 mix-blend-difference">
            {/* Top Left: Context & Status - Shifted down significantly on mobile */}
            <div
                className="absolute left-6 flex flex-col items-start space-y-1"
                style={{ top: '96px' }}
            >
                <div className="flex items-center space-x-2">
                    <span className="mono-signal text-[10px] opacity-40">CTX_CURRENT //</span>
                    <span className="text-[10px] text-white font-bold tracking-widest uppercase">{activeContext}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <span className="mono-signal text-[10px] opacity-40">SYS_STATE //</span>
                    <span className={latency > 14 ? "text-accent-primary animate-pulse text-[10px] font-bold" : "text-white text-[10px] font-bold"}>
                        {systemStatus}
                    </span>
                </div>
            </div>

            {/* Top Right: Metrics - Hidden on mobile to avoid overlap with nav links */}
            <div
                className="absolute right-6 flex flex-col items-end space-y-1 md:flex"
                style={{ top: '96px' }}
            >
                <div className="hidden md:flex items-center space-x-2">
                    <span className="text-[10px] text-white font-bold tracking-widest uppercase">{latency}MS</span>
                    <span className="mono-signal text-[10px] opacity-40">// LATENCY_SYS</span>
                </div>
                <div className="hidden md:flex items-center space-x-2">
                    <span className="text-[10px] text-white font-bold tracking-widest uppercase">{(scrollProgress * 100).toFixed(2)}%</span>
                    <span className="mono-signal text-[10px] opacity-40">// DEPTH_SCROLL</span>
                </div>
            </div>

            {/* Bottom Corners: Coordinates - Hidden on mobile for less clutter */}
            <div className="absolute bottom-6 left-6 hidden sm:block">
                <div className="flex items-center space-x-2 opacity-40">
                    <span className="mono-signal text-[10px]">X_{mouseCoords.x.toString().padStart(4, '0')}</span>
                    <span className="h-2 w-px bg-white/20" />
                    <span className="mono-signal text-[10px]">Y_{mouseCoords.y.toString().padStart(4, '0')}</span>
                </div>
            </div>

            <div className="absolute bottom-6 right-6">
                <span className="mono-signal text-[7px] sm:text-[8px] opacity-20 uppercase">ENGR_CORE_V1.R.S_ARCH // UK</span>
            </div>

            {/* Frame Brackets - Hidden on mobile */}
            <div className="hidden md:block absolute top-4 left-4 w-4 h-4 border-l border-t border-white/10" />
            <div className="hidden md:block absolute top-4 right-4 w-4 h-4 border-r border-t border-white/10" />
            <div className="hidden md:block absolute bottom-4 left-4 w-4 h-4 border-l border-b border-white/10" />
            <div className="hidden md:block absolute bottom-4 right-4 w-4 h-4 border-r border-b border-white/10" />
        </div>
    );
}
