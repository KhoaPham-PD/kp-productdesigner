import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Opt-in project entrance and scroll reveals, scoped to pageRef.
 * data-reveal="intro" runs on mount; "up" and "fade" run on scroll.
 * data-reveal-group staggers its marked descendants in DOM order.
 * Use a wrapper when a child already owns a transform/animation.
 */
export default function useProjectReveal(pageRef, {
  scroller = "window",
  resetScroll = false,
  duration = 0.8,
  distance = "1.5rem",
  stagger = 0.12,
  start = "top 85%",
} = {}) {
  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const scrollElement = scroller === "page" ? page : window;
    if (resetScroll) scrollElement.scrollTo({ top: 0, left: 0, behavior: "instant" });

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const triggers = [];
      const animations = new Map();
      const handled = new Set();
      let disposed = false;
      let refreshFrame;

      const addReveal = (timeline, element, position) => {
        const fadeOnly = element.dataset.reveal === "fade";
        const properties = fadeOnly ? ["opacity"] : ["opacity", "transform"];
        const original = properties.map((property) => [
          property,
          element.style.getPropertyValue(property),
          element.style.getPropertyPriority(property),
        ]);

        timeline.from(element, {
          opacity: 0,
          ...(fadeOnly ? {} : { y: distance }),
          duration,
          ease: "power2.out",
          onComplete: () => {
            // Release inline styles so existing CSS and hover effects keep control.
            original.forEach(([property, value, priority]) => {
              if (value) element.style.setProperty(property, value, priority);
              else element.style.removeProperty(property);
            });
          },
        }, position);
        handled.add(element);
        animations.set(element, timeline);
      };

      const intro = [...page.querySelectorAll('[data-reveal="intro"]')];
      if (intro.length) {
        const timeline = gsap.timeline();
        intro.forEach((element, index) => addReveal(timeline, element, index * stagger));
      }

      const revealOnScroll = (elements) => {
        elements.forEach((element, index) => {
          // Individual triggers also reveal stacked mobile cards as they enter view.
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: element,
              scroller: scrollElement,
              start,
              once: true,
              toggleActions: "play none none none",
            },
          });
          addReveal(timeline, element, Math.min(index, 3) * stagger);
          triggers.push(timeline.scrollTrigger);
        });
      };

      page.querySelectorAll("[data-reveal-group]").forEach((group) => {
        const elements = [...group.querySelectorAll("[data-reveal]")].filter(
          (element) => !handled.has(element) && element.closest("[data-reveal-group]") === group,
        );
        revealOnScroll(elements);
      });
      page.querySelectorAll("[data-reveal]").forEach((element) => {
        if (!handled.has(element)) revealOnScroll([element]);
      });

      // Refresh only this page's triggers after images/fonts change its layout.
      const scheduleRefresh = () => {
        if (disposed) return;
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => {
          triggers.forEach((trigger) => trigger.refresh());
        });
      };
      const revealFocused = (event) => {
        animations.forEach((animation, element) => {
          if (element.contains(event.target)) animation.progress(1);
        });
      };
      page.addEventListener("load", scheduleRefresh, true);
      page.addEventListener("error", scheduleRefresh, true);
      page.addEventListener("focusin", revealFocused);
      const resizeObserver = new ResizeObserver(scheduleRefresh);
      resizeObserver.observe(page);
      [...page.children].forEach((element) => resizeObserver.observe(element));
      document.fonts?.ready.then(scheduleRefresh);
      scheduleRefresh();

      return () => {
        disposed = true;
        cancelAnimationFrame(refreshFrame);
        resizeObserver.disconnect();
        page.removeEventListener("load", scheduleRefresh, true);
        page.removeEventListener("error", scheduleRefresh, true);
        page.removeEventListener("focusin", revealFocused);
      };
    }, page);

    // Reverts only animations and triggers created by this hook instance.
    return () => media.revert();
  }, [pageRef, scroller, resetScroll, duration, distance, stagger, start]);
}
