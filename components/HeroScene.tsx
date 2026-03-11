"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Particles({ count = 200 }: { count?: number }) {
    const mesh = useRef<THREE.Points>(null!);

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 15;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
        }
        return pos;
    }, [count]);

    const sizes = useMemo(() => {
        const s = new Float32Array(count);
        for (let i = 0; i < count; i++) {
            s[i] = Math.random() * 2 + 0.5;
        }
        return s;
    }, [count]);

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.x = state.clock.elapsedTime * 0.02;
            mesh.current.rotation.y = state.clock.elapsedTime * 0.03;
        }
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-size"
                    args={[sizes, 1]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.04}
                color="#22d3ee"
                transparent
                opacity={0.6}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
}

function GlowSphere() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.6} floatIntensity={1.5}>
            <Sphere ref={meshRef} args={[1.8, 64, 64]} position={[2.5, 0, -2]}>
                <MeshDistortMaterial
                    color="#06b6d4"
                    emissive="#8b5cf6"
                    emissiveIntensity={0.3}
                    roughness={0.2}
                    metalness={0.8}
                    distort={0.3}
                    speed={2}
                    transparent
                    opacity={0.35}
                />
            </Sphere>
        </Float>
    );
}

function SmallSphere({ position, color }: { position: [number, number, number]; color: string }) {
    return (
        <Float speed={3} rotationIntensity={0.4} floatIntensity={2}>
            <Sphere args={[0.15, 32, 32]} position={position}>
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={0.8}
                    transparent
                    opacity={0.7}
                />
            </Sphere>
        </Float>
    );
}

export default function HeroScene() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas
                camera={{ position: [0, 0, 6], fov: 75 }}
                dpr={[1, 1.5]}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
            >
                <ambientLight intensity={0.3} />
                <directionalLight position={[5, 5, 5]} intensity={0.5} />
                <pointLight position={[-5, 3, 3]} intensity={0.4} color="#8b5cf6" />
                <pointLight position={[5, -3, 3]} intensity={0.4} color="#06b6d4" />

                <Particles count={250} />
                <GlowSphere />

                <SmallSphere position={[-4, 2, -1]} color="#22d3ee" />
                <SmallSphere position={[4, -2, 0]} color="#a78bfa" />
                <SmallSphere position={[-3, -3, -2]} color="#fbbf24" />
                <SmallSphere position={[3, 3, -3]} color="#06b6d4" />
            </Canvas>
        </div>
    );
}
