"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrthographicCamera, Box, Line } from "@react-three/drei";
import * as THREE from "three";
import { useSystemStore } from "@/store/useSystemStore";

function StructureNode({ position, size }: { position: [number, number, number], size: [number, number, number] }) {
    const meshRef = useRef<THREE.Mesh>(null);
    const { scrollProgress } = useSystemStore();

    useFrame(() => {
        if (!meshRef.current) return;
        // Animate scale based on scroll
        meshRef.current.scale.y = THREE.MathUtils.lerp(0.1, 1, scrollProgress * 2);
    });

    return (
        <Box ref={meshRef} args={size} position={position}>
            <meshStandardMaterial
                color="#10B981"
                transparent
                opacity={0.1}
                wireframe={false}
                emissive="#10B981"
                emissiveIntensity={0.2}
            />
            <Line
                points={[
                    [0, 0, 0], [0, size[1], 0]
                ] as any}
                color="#10B981"
                lineWidth={1}
                opacity={0.5}
                transparent
            />
        </Box>
    );
}

function ProjectArchitecture() {
    const groupRef = useRef<THREE.Group>(null);
    const { scrollProgress } = useSystemStore();

    useFrame(() => {
        if (!groupRef.current) return;
        groupRef.current.rotation.y = scrollProgress * Math.PI * 0.5;
    });

    const subNodes = [
        { pos: [-3, 2, 3], size: [2, 0.1, 2] as [number, number, number] },
        { pos: [3, 2, -3], size: [2, 0.1, 2] as [number, number, number] },
        { pos: [3, 2, 3], size: [2, 0.1, 2] as [number, number, number] },
        { pos: [-3, 2, -3], size: [2, 0.1, 2] as [number, number, number] },
        // Secondary level
        { pos: [-4, 4, 4], size: [1, 0.1, 1] as [number, number, number] },
        { pos: [-2, 4, 4], size: [1, 0.1, 1] as [number, number, number] },
        { pos: [4, 4, -4], size: [1, 0.1, 1] as [number, number, number] },
        { pos: [4, 4, -2], size: [1, 0.1, 1] as [number, number, number] },
    ];

    const lines = [
        [[0, 0, 0], [-3, 2, 3]],
        [[0, 0, 0], [3, 2, -3]],
        [[0, 0, 0], [3, 2, 3]],
        [[0, 0, 0], [-3, 2, -3]],
        // Secondary connections
        [[-3, 2, 3], [-4, 4, 4]],
        [[-3, 2, 3], [-2, 4, 4]],
        [[3, 2, -3], [4, 4, -4]],
        [[3, 2, -3], [4, 4, -2]],
    ];

    return (
        <group ref={groupRef}>
            {/* Root */}
            <StructureNode position={[0, 0, 0]} size={[4, 0.2, 4]} />

            {/* Nodes */}
            {subNodes.map((node, i) => (
                <StructureNode key={i} position={node.pos as [number, number, number]} size={node.size} />
            ))}

            {/* Connecting Lines */}
            {lines.map((points, i) => (
                <Line
                    key={i}
                    points={points as any}
                    color="#10B981"
                    opacity={0.15}
                    transparent
                />
            ))}
        </group>
    );
}

export default function LatticeEngine3D() {
    return (
        <div className="w-full h-full relative">
            <Canvas shadows>
                <OrthographicCamera
                    makeDefault
                    position={[10, 10, 10]}
                    zoom={40}
                />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <ProjectArchitecture />
            </Canvas>
        </div>
    );
}
