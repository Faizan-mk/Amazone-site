"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** Event fired by filterable grids so newly shown cards are never left hidden. */
export const LAYOUT_CHANGED_EVENT = "ns:layout-changed";

/**
 * Site-wide GSAP animations (the one animation system on the site; hover/tap
 * micro-interactions are plain CSS in globals.css), driven by data attributes:
 *
 *   data-intro          above-the-fold items that animate in on page load (staggered, in DOM order)
 *   data-split          a short headline split into words (BlurText-style blur + rise) for the intro
 *   data-collage-tile   hero photos that drop into place
 *   data-float          gentle floating loop (the hero sticker, desktop only)
 *   data-countup        a number that counts up in the hero stats (suffix via data-countup-suffix)
 *   data-reveal         fades/slides in when scrolled into view; optional value:
 *                       "left" | "right" | "zoom" (default: rise from below)
 *   data-reveal-batch   its children fade up one after another when scrolled into view
 *   data-parallax       image wrapper with a subtle zoom-out while scrolling (desktop only)
 *
 * Plus a thin gold scroll-progress bar at the top of every page except article
 * pages, which already have their own ReadingProgress bar.
 *
 * Everything is skipped for people who prefer reduced motion, mobile gets
 * shorter/lighter motion via matchMedia, and content is never hidden if
 * JavaScript fails (see the safety timer in layout.tsx and globals.css).
 * Only transform/opacity (and a brief headline blur on desktop) are animated.
 */
export function MotionProvider() {
  const pathname = usePathname();
  const isArticle = /^\/articles\/.+/.test(pathname ?? "");

  useGSAP(
    () => {
      (window as Window & { __nsMotion?: boolean }).__nsMotion = true;
      const mm = gsap.matchMedia();

      mm.add(
        {
          motionOk: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { motionOk, isMobile } = context.conditions as {
            motionOk: boolean;
            reduce: boolean;
            isMobile: boolean;
          };

          // Reduced motion: make sure nothing stays hidden, no progress bar.
          if (!motionOk) {
            gsap.set(
              "[data-intro], [data-split], [data-collage-tile], [data-float], [data-reveal], [data-reveal-batch] > *",
              { autoAlpha: 1, clearProps: "transform,filter" },
            );
            gsap.set("[data-scroll-progress]", { autoAlpha: 0 });
            return;
          }

          const ease = "expo.out";
          const rise = isMobile ? 14 : 24;

          // 0. Scroll progress bar (transform only, scrubbed to page scroll)
          gsap.fromTo(
            "[data-scroll-progress]",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
            },
          );

          // 1. Intro: headline words + intro items + hero collage + stats count-up
          const tl = gsap.timeline({ defaults: { ease, duration: isMobile ? 0.65 : 0.9 } });
          const title = document.querySelector<HTMLElement>("[data-split]");
          let split: SplitText | null = null;

          tl.fromTo(
            "[data-intro]",
            { autoAlpha: 0, y: isMobile ? 14 : 22 },
            { autoAlpha: 1, y: 0, stagger: 0.08, clearProps: "transform" },
            0.05,
          );

          if (title) {
            split = new SplitText(title, {
              type: "words",
              wordsClass: "split-word",
            });
            gsap.set(title, { autoAlpha: 1 });
            tl.fromTo(
              split.words,
              {
                autoAlpha: 0,
                yPercent: 60,
                rotate: isMobile ? 0 : 3,
                // React Bits BlurText-style soft focus, desktop only (filter is costly on phones)
                ...(isMobile ? {} : { filter: "blur(8px)" }),
              },
              {
                autoAlpha: 1,
                yPercent: 0,
                rotate: 0,
                ...(isMobile ? {} : { filter: "blur(0px)" }),
                duration: isMobile ? 0.55 : 0.8,
                stagger: 0.045,
                clearProps: "filter,transform",
              },
              0.12,
            );
          }

          tl.fromTo(
            "[data-collage-tile]",
            { autoAlpha: 0, y: isMobile ? 30 : 60, scale: 0.88 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: isMobile ? 0.8 : 1.1,
              stagger: 0.12,
              clearProps: "transform,scale",
            },
            0.25,
          );
          tl.fromTo(
            "[data-float]",
            { autoAlpha: 0, scale: 0.3, rotate: -40 },
            {
              autoAlpha: 1,
              scale: 1,
              rotate: 0,
              duration: 0.9,
              ease: "back.out(1.8)",
            },
            0.75,
          );
          if (!isMobile) {
            gsap.to("[data-float]", {
              y: -10,
              duration: 2.4,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              delay: 1.6,
            });
          }

          // Hero stats count up (React Bits CountUp pattern, own code)
          gsap.utils.toArray<HTMLElement>("[data-countup]").forEach((el) => {
            const target = Number(el.dataset.countup);
            if (!Number.isFinite(target)) return;
            const suffix = el.dataset.countupSuffix ?? "";
            el.textContent = `0${suffix}`;
            const state = { value: 0 };
            tl.to(
              state,
              {
                value: target,
                duration: isMobile ? 0.9 : 1.4,
                ease: "power2.out",
                onUpdate: () => {
                  el.textContent = `${Math.round(state.value)}${suffix}`;
                },
                onComplete: () => {
                  el.textContent = `${target}${suffix}`;
                },
              },
              0.55,
            );
          });

          // 2. Single reveals (also re-run for sections that mount late, e.g. saved finds)
          const setupReveals = () =>
            context.add(() => {
              const fresh = gsap.utils
                .toArray<HTMLElement>(
                  "[data-reveal], .article-body > h2, .article-body > aside, .article-body > .not-prose",
                )
                .filter((el) => !el.dataset.motionSeen);
              fresh.forEach((el) => {
                el.dataset.motionSeen = "1";
                const variant = el.dataset.reveal;
                const from: gsap.TweenVars =
                  variant === "left"
                    ? { autoAlpha: 0, x: -rise }
                    : variant === "right"
                      ? { autoAlpha: 0, x: rise }
                      : variant === "zoom"
                        ? { autoAlpha: 0, scale: 0.96, y: rise / 2 }
                        : { autoAlpha: 0, y: rise * 0.7 };
                gsap.fromTo(el, from, {
                  autoAlpha: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  duration: isMobile ? 0.55 : 0.7,
                  ease: "power2.out",
                  clearProps: "transform",
                  scrollTrigger: { trigger: el, start: "top 92%", once: true },
                });
              });
            });
          setupReveals();

          // 3. Staggered groups (card grids, steps, categories, footer columns, FAQ).
          //    Runs again whenever a grid re-renders, animating only cards it hasn't seen yet.
          const setupBatches = () =>
            context.add(() => {
              const fresh = gsap.utils
                .toArray<HTMLElement>("[data-reveal-batch] > *")
                .filter((el) => !el.dataset.motionSeen);
              if (fresh.length === 0) return;
              fresh.forEach((el) => (el.dataset.motionSeen = "1"));
              gsap.set(fresh, { autoAlpha: 0, y: rise });
              ScrollTrigger.batch(fresh, {
                start: "top 95%",
                once: true,
                onEnter: (els) =>
                  gsap.to(els, {
                    autoAlpha: 1,
                    y: 0,
                    duration: isMobile ? 0.55 : 0.7,
                    ease: "power3.out",
                    stagger: isMobile ? 0.05 : 0.08,
                    clearProps: "transform",
                    overwrite: true,
                  }),
              });
              ScrollTrigger.refresh();
            });
          setupBatches();

          // 4. Subtle parallax zoom on large images (desktop only; phones stay light)
          if (!isMobile) {
            gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((wrap) => {
              const img = wrap.querySelector("img");
              if (!img) return;
              gsap.fromTo(
                img,
                { scale: 1.12 },
                {
                  scale: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: wrap,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.6,
                  },
                },
              );
            });
          }

          // 5. When a grid re-renders (masonry columns, a filter, saved finds),
          //    animate its new cards/sections in.
          const onLayout = () => {
            setupReveals();
            setupBatches();
          };
          window.addEventListener(LAYOUT_CHANGED_EVENT, onLayout);

          return () => {
            window.removeEventListener(LAYOUT_CHANGED_EVENT, onLayout);
            split?.revert();
          };
        },
      );

      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  // Images load after layout; recalculate trigger positions once they have.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 800);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
    };
  }, [pathname]);

  if (isArticle) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1">
      <div
        data-scroll-progress
        className="h-full origin-left bg-gold"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

/** Call after a client-side filter changes which cards are shown. */
export function notifyLayoutChanged() {
  if (typeof window !== "undefined") {
    requestAnimationFrame(() =>
      window.dispatchEvent(new Event(LAYOUT_CHANGED_EVENT)),
    );
  }
}
