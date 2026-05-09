import { AnimationEvent } from "react";

export const handleAnimationEnd = function (e: AnimationEvent) {
  //   setTimeout(() => {
  //     e.currentTarget.setAttribute("animation-end", "");
  //   }, 1000);
};

export const animateScrollTo = function (to: number, duration = 2000) {
  const start = window.scrollY || window.pageYOffset;
  const change = to - start;
  const startTime = performance.now();

  function animate(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const eased =
      progress < 0.5
        ? 2 * progress * progress
        : -1 + (4 - 2 * progress) * progress;

    window.scrollTo(0, start + change * eased);

    if (elapsed < duration) {
      requestAnimationFrame(animate);
    }
  }

  requestAnimationFrame(animate);
};
