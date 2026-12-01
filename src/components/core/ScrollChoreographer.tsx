"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useMotion } from "./MotionContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create("slam", ".16,1,.3,1");
  CustomEase.create("cut", ".76,0,.24,1");
}

const F = (n: number) => n / 24;

export function ScrollChoreographer() {
  const { motionEnabled } = useMotion();
  const pathname = usePathname();

  useEffect(() => {
    const win = window as Window & {
      __dgFallbackTimer?: number;
      __dgLoaderFailsafe?: number;
    };
    if (win.__dgFallbackTimer) {
      window.clearTimeout(win.__dgFallbackTimer);
      win.__dgFallbackTimer = undefined;
    }
    document.documentElement.classList.remove("fx-fallback");

    const cleanups: Array<() => void> = [];
    const splits: SplitText[] = [];

    if (!motionEnabled) {
      // Ensure inkfill spans are 100% filled and all transforms cleared
      document
        .querySelectorAll<HTMLElement>(".statement__span")
        .forEach((el) => el.style.setProperty("--f", "100%"));
      return;
    }

    const ctx = gsap.context(() => {
      const fineDesktop = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;

      // 1. SplitText Masked Line Reveals ([data-reveal="lines"])
      document
        .querySelectorAll<HTMLElement>('[data-reveal="lines"]')
        .forEach((el) => {
          try {
            const split = new SplitText(el, {
              type: "lines",
              mask: "lines",
            });
            splits.push(split);
            if (split.lines.length > 0) {
              gsap.fromTo(
                split.lines,
                { yPercent: 108 },
                {
                  yPercent: 0,
                  duration: F(12),
                  stagger: F(2),
                  ease: "slam",
                  clearProps: "transform",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    once: true,
                  },
                }
              );
            }
          } catch {
            // Fallback gracefully if SplitText fails
          }
        });

      // 2. 3D Character Flip-Up Reveals ([data-reveal="chars"])
      document
        .querySelectorAll<HTMLElement>('[data-reveal="chars"]')
        .forEach((el) => {
          try {
            const segments = el.querySelectorAll<HTMLElement>("[data-char-seg]");
            const targets = segments.length > 0 ? Array.from(segments) : [el];
            const localSplits: SplitText[] = [];
            const allChars: Element[] = [];
            targets.forEach((seg) => {
              const split = new SplitText(seg, { type: "chars" });
              localSplits.push(split);
              splits.push(split);
              allChars.push(...split.chars);
            });

            if (allChars.length > 0) {
              gsap.fromTo(
                allChars,
                {
                  rotationX: -85,
                  yPercent: 60,
                  opacity: 0,
                  transformOrigin: "50% 100%",
                  transformPerspective: 700,
                },
                {
                  rotationX: 0,
                  yPercent: 0,
                  opacity: 1,
                  duration: F(11),
                  stagger: 0.016,
                  ease: "slam",
                  clearProps: "transform,opacity",
                  onComplete: () => {
                    // Restore native inline text so text-decoration underlines and clean <wbr> line-breaks render crisply
                    localSplits.forEach((s) => {
                      try {
                        s.revert();
                      } catch {
                        // Ignore already reverted
                      }
                    });
                  },
                  scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    once: true,
                  },
                }
              );
            }
          } catch {
            // Ignore SplitText fallback
          }
        });

      // 3. Horizontal Clip-Path Panel Reveals ([data-reveal="clip"])
      document
        .querySelectorAll<HTMLElement>('[data-reveal="clip"]')
        .forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: F(13),
              ease: "cut",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

      // 4. Stepped Slit Reveal ([data-reveal="slit"])
      document
        .querySelectorAll<HTMLElement>('[data-reveal="slit"]')
        .forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(50% 0% 50% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: F(15),
              ease: "steps(6)",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                once: true,
              },
            }
          );
        });

      // 5. Bookshelf Staggered Drop-In ([data-reveal-group="drop"])
      document
        .querySelectorAll<HTMLElement>('[data-reveal-group="drop"]')
        .forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>('[data-reveal="drop"]');
          if (!items.length) return;
          gsap.fromTo(
            items,
            {
              y: -90,
              opacity: 0,
              rotate: (i: number) => (i % 2 === 0 ? 7 : -8),
            },
            {
              y: 0,
              opacity: 1,
              rotate: (i: number) =>
                items[i]?.classList.contains("tome--lean") ? -8 : 0,
              duration: F(13),
              stagger: 0.045,
              ease: "back.out(1.4)",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: group,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

      // 6. Receipts 3D Unfold & Rubber Stamp Slam ([data-reveal-group="tickets"])
      document
        .querySelectorAll<HTMLElement>('[data-reveal-group="tickets"]')
        .forEach((group) => {
          const folds = group.querySelectorAll<HTMLElement>('[data-reveal="fold"]');
          const stamps = group.querySelectorAll<HTMLElement>(
            '[data-reveal="stamp"]'
          );

          if (folds.length > 0) {
            gsap.fromTo(
              folds,
              {
                rotationX: -86,
                opacity: 0,
                transformOrigin: "50% 0%",
                transformPerspective: 1000,
              },
              {
                rotationX: 0,
                opacity: 1,
                duration: F(14),
                stagger: F(2),
                ease: "back.out(1.5)",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: group,
                  start: "top 86%",
                  once: true,
                },
              }
            );
          }

          if (stamps.length > 0) {
            gsap.fromTo(
              stamps,
              { scale: 2.4, opacity: 0 },
              {
                scale: 1,
                opacity: 0.92,
                duration: F(6),
                delay: F(5),
                stagger: F(2),
                ease: "steps(4)",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: group,
                  start: "top 86%",
                  once: true,
                },
              }
            );
          }
        });

      // 7. Off the Page 3D Card-Deal ([data-reveal-group="deal"])
      document
        .querySelectorAll<HTMLElement>('[data-reveal-group="deal"]')
        .forEach((group) => {
          const cards = group.querySelectorAll<HTMLElement>('[data-reveal="deal"]');
          if (!cards.length) return;
          gsap.fromTo(
            cards,
            {
              rotationY: -80,
              x: -70,
              opacity: 0,
              transformPerspective: 1000,
            },
            {
              rotationY: 0,
              x: 0,
              opacity: 1,
              duration: F(14),
              stagger: F(2),
              ease: "back.out(1.3)",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: group,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

      // 8. Scroll Parallax ([data-parallax])
      document
        .querySelectorAll<HTMLElement>("[data-parallax]")
        .forEach((el) => {
          const val = Number.parseFloat(el.dataset.parallax || "0");
          if (!Number.isFinite(val) || val === 0) return;
          gsap.fromTo(
            el,
            { yPercent: -val * 0.5 },
            {
              yPercent: val * 0.5,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("section, article, header") ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

      // 9. Scroll Unzoom ([data-zoom])
      document.querySelectorAll<HTMLElement>("[data-zoom]").forEach((el) => {
        const startScale = Number.parseFloat(el.dataset.zoom || "1.12");
        if (!Number.isFinite(startScale)) return;
        gsap.fromTo(
          el,
          { scale: startScale },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // 10. Scrubbed Horizontal Travel + Continuous Single-Wave Ink-Fill ([data-scrub-x] & [data-inkfill])
      document.querySelectorAll<HTMLElement>("[data-scrub-x]").forEach((el) => {
        const hasInkFill = el.hasAttribute("data-inkfill");
        const spans = hasInkFill
          ? Array.from(el.querySelectorAll<HTMLElement>(".statement__span"))
          : [];

        const syncInkSpans = (progress = 0) => {
          if (!spans.length) return;
          const vw = window.innerWidth;
          const p = Math.max(0, Math.min(1, progress));
          // Single continuous vertical wipe front across the entire statement line
          const wipeX = vw * (0.18 + p * 0.78);
          for (const span of spans) {
            const rect = span.getBoundingClientRect();
            const width = Math.max(1, rect.width);
            const raw = (wipeX - rect.left) / width;
            const pct = Math.max(0, Math.min(1, raw)) * 100;
            span.style.setProperty("--f", `${pct.toFixed(1)}%`);
          }
        };

        gsap.fromTo(
          el,
          { x: () => window.innerWidth * 0.06 },
          {
            x: () => {
              const gut = Math.min(60, Math.max(20, window.innerWidth * 0.04));
              return -Math.max(0, el.scrollWidth - window.innerWidth + gut * 2);
            },
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") ?? el,
              start: "top 86%",
              end: "bottom 22%",
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => syncInkSpans(self.progress),
            },
          }
        );

        syncInkSpans(0);
      });

      // 11. Bookshelf 3D Scroll Y-Turn ([data-turn])
      document.querySelectorAll<HTMLElement>("[data-turn]").forEach((el) => {
        const deg = Number.parseFloat(el.dataset.turn || "7");
        gsap.fromTo(
          el,
          { rotationY: -deg },
          {
            rotationY: deg,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // 12. Case-Study Cover 3D Tilt-Flat Reveal ([data-screen])
      document.querySelectorAll<HTMLElement>("[data-screen]").forEach((el) => {
        gsap.fromTo(
          el,
          { rotationX: 16, scale: 0.94 },
          {
            rotationX: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 32%",
              scrub: true,
            },
          }
        );
      });

      // 13. Crossed Tapes Scroll-Scrubbed Counter-Shift
      document.querySelectorAll<HTMLElement>(".tapes").forEach((pair) => {
        const a = pair.querySelector<HTMLElement>(".tape--a .tape__scrub");
        const b = pair.querySelector<HTMLElement>(".tape--b .tape__scrub");
        if (a) {
          gsap.fromTo(
            a,
            { xPercent: -5 },
            {
              xPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: pair,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
        if (b) {
          gsap.fromTo(
            b,
            { xPercent: 5 },
            {
              xPercent: -5,
              ease: "none",
              scrollTrigger: {
                trigger: pair,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      // 14. Footer 3D Volume Book Scroll-Scrubbed Turn + Mouse Lean
      document.querySelectorAll<HTMLElement>(".volume").forEach((vol) => {
        const body = vol.querySelector<HTMLElement>(".volume__body");
        const lean = vol.querySelector<HTMLElement>(".volume__lean");

        if (body) {
          gsap.fromTo(
            body,
            { rotationY: 118, rotationX: 2 },
            {
              rotationY: 30,
              rotationX: 9,
              ease: "none",
              scrollTrigger: {
                trigger: vol.closest("footer") ?? vol,
                start: "top bottom",
                end: "bottom bottom",
                scrub: true,
              },
            }
          );
        }

        if (lean && fineDesktop) {
          const rxTo = gsap.quickTo(lean, "rotationX", {
            duration: 0.35,
            ease: "power3",
          });
          const ryTo = gsap.quickTo(lean, "rotationY", {
            duration: 0.35,
            ease: "power3",
          });

          const onMove = (e: PointerEvent) => {
            const rect = vol.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            ryTo(nx * 26);
            rxTo(-ny * 12);
          };

          const onLeave = () => {
            ryTo(0);
            rxTo(0);
          };

          vol.addEventListener("pointermove", onMove);
          vol.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            vol.removeEventListener("pointermove", onMove);
            vol.removeEventListener("pointerleave", onLeave);
          });
        }
      });

      // 15. Desktop Fine-Pointer Interactive 3D Card Tilt ([data-tilt="true"])
      if (fineDesktop) {
        document
          .querySelectorAll<HTMLElement>('[data-tilt="true"]')
          .forEach((el) => {
            gsap.set(el, { transformPerspective: 1100 });
            const rxTo = gsap.quickTo(el, "rotationX", {
              duration: 0.35,
              ease: "power3",
            });
            const ryTo = gsap.quickTo(el, "rotationY", {
              duration: 0.35,
              ease: "power3",
            });

            const onMove = (e: PointerEvent) => {
              const rect = el.getBoundingClientRect();
              const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
              const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
              rxTo(-ny * 2.5);
              ryTo(nx * 3.0);
            };

            const onLeave = () => {
              rxTo(0);
              ryTo(0);
            };

            el.addEventListener("pointermove", onMove);
            el.addEventListener("pointerleave", onLeave);
            cleanups.push(() => {
              el.removeEventListener("pointermove", onMove);
              el.removeEventListener("pointerleave", onLeave);
            });
          });

        // 16. Desktop Fine-Pointer Magnetic Pull ([data-magnetic="true"])
        document
          .querySelectorAll<HTMLElement>('[data-magnetic="true"]')
          .forEach((el) => {
            const xTo = gsap.quickTo(el, "x", {
              duration: 0.35,
              ease: "power3",
            });
            const yTo = gsap.quickTo(el, "y", {
              duration: 0.35,
              ease: "power3",
            });

            const onMove = (e: PointerEvent) => {
              const rect = el.getBoundingClientRect();
              const dx = e.clientX - (rect.left + rect.width / 2);
              const dy = e.clientY - (rect.top + rect.height / 2);
              xTo(dx * 0.22);
              yTo(dy * 0.3);
            };

            const onLeave = () => {
              xTo(0);
              yTo(0);
            };

            el.addEventListener("pointermove", onMove);
            el.addEventListener("pointerleave", onLeave);
            cleanups.push(() => {
              el.removeEventListener("pointermove", onMove);
              el.removeEventListener("pointerleave", onLeave);
            });
          });
      }
    });

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshId);
      cleanups.forEach((fn) => fn());
      splits.forEach((s) => {
        try {
          s.revert();
        } catch {
          // Ignore already reverted
        }
      });
      ctx.revert();
    };
  }, [motionEnabled, pathname]);

  return null;
}
