"use client";

import React, { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { GeometricSignal } from "./GeometricSignal";
import Image from "next/image";

export default function HeroCanvas() {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!mounted) {
    return (
      <div className="relative w-full h-full min-h-[380px] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-[#FF1E44]/30 border-t-[#FF1E44] animate-spin" />
      </div>
    );
  }

  // Mobile fallback
  if (isMobile) {
    return (
      <div className="relative w-full h-full min-h-[320px] flex items-center justify-center overflow-hidden">
        <Image
          src="/media/hero-poster.jpg"
          alt="Quantum Cyber Sculpture"
          fill
          unoptimized
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain scale-90 sm:scale-100 opacity-90 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,30,68,0.2),transparent_70%)] pointer-events-none" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0, 6.8], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="w-full h-full pointer-events-auto"
      >
        <ambientLight intensity={0.45} />
        {/* Hyper Crimson Key Light */}
        <pointLight position={[5, 4, 3]} intensity={60} color="#FF1E44" />
        {/* Rose Fill Light */}
        <pointLight position={[-5, -3, -2]} intensity={40} color="#FB7185" />
        {/* Starlight Top Rim Light */}
        <directionalLight position={[0, 6, 2]} intensity={1.5} color="#FFFFFF" />

        <Suspense fallback={null}>
          <GeometricSignal />
        </Suspense>
      </Canvas>

      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,30,68,0.12),transparent_65%)] pointer-events-none -z-10" />
    </div>
  );
}
