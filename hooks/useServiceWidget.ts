"use client";

import { useEffect, useRef, useState } from "react";

export function useServiceWidget() {
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const updateActiveBg = (index: number) => {
    const widget = widgetRef.current;
    if (!widget) return;

    const items = widget.querySelectorAll<HTMLElement>(".service-item");
    const activeBg = widget.querySelector<HTMLElement>(".active-bg");

    const el = items[index];
    if (!el || !activeBg) return;

    const rect = el.getBoundingClientRect();
    const widgetRect = widget.getBoundingClientRect();

    const top = rect.top - widgetRect.top;
    const height = rect.height;

    activeBg.style.top = `${top}px`;
    activeBg.style.height = `${height}px`;

    items.forEach((item, i) => {
      if (i !== index) {
        item.classList.add("mleave");
      } else {
        item.classList.remove("mleave");
      }
    });
  };

  useEffect(() => {
    const widget = widgetRef.current;
    if (!widget) return;

    const items = widget.querySelectorAll<HTMLElement>(".service-item");

    const handleMouseEnter = (index: number) => {
      updateActiveBg(index);
    };

    const handleClick = (index: number) => {
      setCurrentIndex(index);
    };

    items.forEach((item, index) => {
      item.addEventListener("mouseenter", () => handleMouseEnter(index));
      item.addEventListener("click", () => handleClick(index));
    });

    const handleMouseLeave = () => {
      updateActiveBg(currentIndex);

      items.forEach((item, i) => {
        if (i !== currentIndex) {
          item.classList.remove("mleave");
        }
      });
    };

    widget.addEventListener("mouseleave", handleMouseLeave);

    // initial
    updateActiveBg(currentIndex);

    return () => {
      items.forEach((item, index) => {
        item.removeEventListener("mouseenter", () => handleMouseEnter(index));
        item.removeEventListener("click", () => handleClick(index));
      });

      widget.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [currentIndex]);

  return { widgetRef, currentIndex, setCurrentIndex };
}
