"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";

interface InteractiveVideoCardProps {
    title: string;
    description: string;
    videoSrc: string;
    thumbnailSrc: string;
    metadata: string;
    onClick: () => void;
}

export default function InteractiveVideoCard({
    title,
    description,
    videoSrc,
    thumbnailSrc,
    metadata,
    onClick,
}: InteractiveVideoCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            className="group space-y-4 cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onClick}
        >
            <div className="aspect-video bg-surface border border-white/5 overflow-hidden relative">
                <motion.div
                    animate={{ scale: isHovered ? 1.05 : 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="absolute inset-0"
                >
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className={`w-full h-full object-cover transition-opacity duration-700 ${isHovered ? 'opacity-80' : 'opacity-40'}`}
                    >
                        <source src={videoSrc} type="video/mp4" />
                    </video>
                </motion.div>

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Play Button Overlay */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
                    className="absolute inset-0 flex items-center justify-center z-20"
                >
                    <div className="w-12 h-12 rounded-full border border-white/20 bg-black/40 backdrop-blur-sm flex items-center justify-center group-hover:border-accent-primary transition-colors">
                        <Play className="w-5 h-5 text-white fill-current translate-x-0.5" />
                    </div>
                </motion.div>

                <div className="absolute bottom-4 left-4 mono-signal text-[10px] z-10">{metadata}</div>
            </div>
            
            <h3 className="text-white font-bold uppercase tracking-widest text-lg group-hover:text-accent-primary transition-colors">
                {title}
            </h3>
            <p className="text-secondary-text text-sm max-w-md">
                {description}
            </p>
        </div>
    );
}
