"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export function useScrollZoomIn() {
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(".tmp-scroll-trigger");

      elements.forEach((el, index) => {
        el.classList.add("tmp-scroll-trigger--offscreen");

        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          end: "bottom top",
          invalidateOnRefresh: true,

          onEnter: () => {
            el.classList.remove("tmp-scroll-trigger--offscreen");

            if (el.hasAttribute("data-cascade")) {
              el.style.setProperty("--animation-order", index.toString());
            }
          },

          onLeaveBack: () => {
            el.classList.add("tmp-scroll-trigger--offscreen");
          },
        });
      });

      // zoom
      const zoomEls = gsap.utils.toArray<HTMLElement>(".animate--zoom-in");

      zoomEls.forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1 },
          {
            scale: 1.2,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // swiper fix
      gsap.utils
        .toArray<HTMLElement>(".swiper-slide.opacity-0")
        .forEach((el) => el.classList.remove("opacity-0"));

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);
}
