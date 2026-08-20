"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";

interface LazyVideoProps {
  src: string;
  poster: string;
  className?: string;
  alt?: string;
}

export function LazyVideo({ src, poster, className = "", alt = "Video playback" }: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Only load the video file when the user actually scrolls near the section
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" } // Start loading 150px before entering screen
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* Lightweight Instant Poster Image */}
      <Image
        src={poster}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 500px"
        className={`object-cover object-center transition-opacity duration-700 ${
          isVideoLoaded ? "opacity-0" : "opacity-100"
        }`}
        priority={false}
      />

      {/* Lazy-Loaded Video Element (0 bytes downloaded until in viewport) */}
      {isInView && (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label={alt}
          onLoadedData={() => setIsVideoLoaded(true)}
          className={`w-full h-full object-cover object-center transition-opacity duration-700 ${
            isVideoLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <track kind="captions" srcLang="en" label="No audio" default />
        </video>
      )}
    </div>
  );
}
