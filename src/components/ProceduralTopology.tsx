"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSystemStore } from "@/store/useSystemStore";

function TopologyNodes() {
    const { mouseCoords } = useSystemStore();
    const meshRef = useRef<THREE.Points>(null);

    const count = 1000;
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 50;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
        }
        return pos;
    }, [count]);

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        return geo;
    }, [positions]);

    useFrame((state, delta) => {
        if (!meshRef.current) return;

        const time = state.clock.getElapsedTime();

        // Subtle rotation
        meshRef.current.rotation.y += delta * 0.05;
        meshRef.current.rotation.x += delta * 0.02;

        // React to mouse
        const targetX = (mouseCoords.x / window.innerWidth - 0.5) * 2;
        const targetY = -(mouseCoords.y / window.innerHeight - 0.5) * 2;

        meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX * 2, 0.05);
        meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY * 2, 0.05);
    });

    return (
        <points ref={meshRef} geometry={geometry}>
            <pointsMaterial
                size={0.08}
                color="#10B981"
                transparent
                opacity={0.3}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
}

function Connections() {
    const { mouseCoords } = useSystemStore();
    const lineRef = useRef<THREE.LineSegments>(null);

    const count = 20;
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 2 * 3);
        for (let i = 0; i < count * 2; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 40;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return pos;
    }, []);

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        return geo;
    }, [positions]);

    useFrame((state) => {
        if (!lineRef.current) return;
        const time = state.clock.getElapsedTime();
        lineRef.current.rotation.z = Math.sin(time * 0.1) * 0.1;
    });

    return (
        <lineSegments ref={lineRef} geometry={geometry}>
            <lineBasicMaterial color="#10B981" transparent opacity={0.1} />
        </lineSegments>
    );
}

export default function ProceduralTopology() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none bg-[#0A0A0B]">
            <Canvas camera={{ position: [0, 0, 25], fov: 45 }}>
                <fog attach="fog" args={["#0A0A0B", 10, 50]} />
                <ambientLight intensity={0.5} />
                <TopologyNodes />
                <Connections />
            </Canvas>
        </div>
    );
}
