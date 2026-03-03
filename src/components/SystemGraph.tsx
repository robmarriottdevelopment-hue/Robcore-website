"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useSystemStore } from "@/store/useSystemStore";

interface Node {
    id: number;
    x: number;
    y: number;
}

interface Link {
    from: number;
    to: number;
}

export default function SystemGraph() {
    const [nodes, setNodes] = useState<Node[]>([]);
    const [links, setLinks] = useState<Link[]>([]);
    const [center, setCenter] = useState({ x: 0, y: 0 });
    const { mouseCoords } = useSystemStore();

    useEffect(() => {
        // Generate a structured but organic set of nodes
        const newNodes: Node[] = [];
        const newLinks: Link[] = [];
        const count = 16;

        setCenter({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

        for (let i = 0; i < count; i++) {
            newNodes.push({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
            });
        }

        // Connect nodes in a "structured" way
        for (let i = 0; i < count; i++) {
            if (i > 0 && i % 4 !== 0) newLinks.push({ from: i - 1, to: i });
            if (i % 3 === 0 && i + 3 < count) newLinks.push({ from: i, to: i + 3 });
        }

        setNodes(newNodes);
        setLinks(newLinks);

        const handleResize = () => {
            setCenter({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Calculate parallax offsets
    const getParallax = (coord: number, centerCoord: number) => {
        return (coord - centerCoord) * 0.01;
    };

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {links.map((link, idx) => {
                    const fromNode = nodes[link.from];
                    const toNode = nodes[link.to];
                    if (!fromNode || !toNode) return null;

                    return (
                        <motion.line
                            key={`link-${idx}`}
                            x1={fromNode.x + getParallax(mouseCoords.x, center.x)}
                            y1={fromNode.y + getParallax(mouseCoords.y, center.y)}
                            x2={toNode.x + getParallax(mouseCoords.x, center.x)}
                            y2={toNode.y + getParallax(mouseCoords.y, center.y)}
                            stroke="var(--color-accent-primary)"
                            strokeWidth="0.05"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 0.15 }}
                            transition={{ duration: 3, delay: idx * 0.05, ease: "easeInOut" }}
                        />
                    );
                })}
                {nodes.map((node) => (
                    <motion.circle
                        key={`node-${node.id}`}
                        cx={node.x + getParallax(mouseCoords.x, center.x)}
                        cy={node.y + getParallax(mouseCoords.y, center.y)}
                        r="0.2"
                        fill="var(--color-accent-primary)"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.6 }}
                        transition={{ duration: 1.5, delay: node.id * 0.05 }}
                    />
                ))}
            </svg>
        </div>
    );
}
