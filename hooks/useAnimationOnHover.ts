import { useEffect } from "react";

export function useAnimationOnHover(className = "tmponhover") {
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(`.${className}`);
    if (!cards.length) return;

    const handleMove = (el: HTMLElement) => (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
    };

    const listeners: { el: HTMLElement; fn: (e: MouseEvent) => void }[] = [];

    cards.forEach((el) => {
      const fn = handleMove(el);
      listeners.push({ el, fn });
      el.addEventListener("mousemove", fn);
    });

    return () => {
      listeners.forEach(({ el, fn }) => {
        el.removeEventListener("mousemove", fn);
      });
    };
  }, [className]);
}
