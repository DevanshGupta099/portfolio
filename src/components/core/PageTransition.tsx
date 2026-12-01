"use client";

import React, { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { useMotion } from "./MotionContext";
import { useLenis } from "./LenisProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase);
  CustomEase.create("cut", ".76,0,.24,1");
}

const F = (n: number) => n / 24;
const SHEET_LEFT = "polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)";
const SHEET_COVER = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
const SHEET_RIGHT = "polygon(130% 0%, 100% 0%, 100% 100%, 100% 100%)";

export function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const { motionEnabled } = useMotion();
  const { stop, start } = useLenis();

  const burstRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const transitioningRef = useRef(false);
  const prevPathRef = useRef(pathname);

  // Intercept internal cross-route link clicks BEFORE Next.js navigates
  useEffect(() => {
    if (!motionEnabled) return;

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target instanceof Element ? e.target : null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      const burst = burstRef.current;
      const sheet = sheetRef.current;
      if (!burst || !sheet) return;

      e.preventDefault();
      if (transitioningRef.current) return;
      transitioningRef.current = true;
      stop();

      const dest = `${url.pathname}${url.search}${url.hash}`;

      const tl = gsap.timeline({
        onComplete: () => {
          router.push(dest);
        },
      });

      tl.set(sheet, { clipPath: SHEET_LEFT })
        .fromTo(
          burst,
          { opacity: 0.9, scale: 0.92 },
          { opacity: 0, scale: 1.08, duration: F(2), ease: "none" }
        )
        .to(
          sheet,
          {
            clipPath: SHEET_COVER,
            duration: F(9),
            ease: "cut",
          },
          0
        );
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [motionEnabled, router, stop]);

  // Wipe off to the right once the new route renders
  useEffect(() => {
    const prev = prevPathRef.current;
    prevPathRef.current = pathname;

    const sheet = sheetRef.current;
    if (!sheet) return;

    if (!transitioningRef.current) {
      gsap.set(sheet, { clipPath: SHEET_LEFT });
      return;
    }

    if (prev !== pathname) {
      window.scrollTo(0, 0);
      gsap.to(sheet, {
        clipPath: SHEET_RIGHT,
        duration: F(13),
        ease: "cut",
        onComplete: () => {
          gsap.set(sheet, { clipPath: SHEET_LEFT });
          transitioningRef.current = false;
          start();
        },
      });
    }
  }, [pathname, start]);

  return (
    <div className="pt" aria-hidden="true">
      <div ref={burstRef} className="pt__burst" />
      <div ref={sheetRef} className="pt__sheet" />
    </div>
  );
}
