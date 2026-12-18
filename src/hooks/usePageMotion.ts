import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Page motion, opted into with data attributes:
 *   data-hero / data-hero-photo  entrance on load
 *   data-reveal                  rise in once when scrolled into view
 *   data-parallax                photo drifts inside its frame
 * Nothing is hidden in CSS, so the page still reads if scripts fail, and
 * visitors who prefer reduced motion get no animation at all.
 */
export function usePageMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out", duration: 0.7 } })
          .from("[data-hero]", { y: 24, autoAlpha: 0, stagger: 0.09, clearProps: "all" })
          .from("[data-hero-photo] img", { scale: 1.08, autoAlpha: 0, duration: 1.1, clearProps: "transform,opacity,visibility" }, 0.15);

        gsap.set("[data-reveal]", { y: 24, autoAlpha: 0 });
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 92%",
          once: true,
          // A jump (nav link, fast scroll) enters many elements at once, so cap the
          // total stagger; otherwise the ones on screen wait seconds for their turn.
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out", stagger: Math.min(0.07, 0.35 / batch.length), overwrite: true, clearProps: "transform,opacity,visibility" }),
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((frame) => {
          gsap.fromTo(
            frame.querySelector("img"),
            { yPercent: -7, scale: 1.16 },
            { yPercent: 7, scale: 1.16, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });
    },
    { scope },
  );
}
