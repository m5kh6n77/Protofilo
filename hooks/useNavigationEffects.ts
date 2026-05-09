"use client";

import { useEffect } from "react";

export function useNavigationEffects(
  setCurrentIndex?: (index: number) => void,
) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // ----------------------------
    // 1) onePageNav
    // ----------------------------
    const onePageLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(
        ".onepagenav a:not(.external)",
      ),
    );

    const handleOnePageClick = (e: Event) => {
      e.preventDefault();

      const target = e.currentTarget as HTMLAnchorElement;
      const href = target.getAttribute("href");

      if (!href || !href.startsWith("#")) return;

      const section = document.querySelector(href);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      // update react state
      const index = onePageLinks.indexOf(target);
      if (setCurrentIndex && index !== -1) {
        setCurrentIndex(index);
      }
    };

    onePageLinks.forEach((link) =>
      link.addEventListener("click", handleOnePageClick),
    );

    // ----------------------------
    // 2) active section watcher
    // ----------------------------
    const sections = onePageLinks
      .map((link) => {
        const href = link.getAttribute("href");
        if (!href) return null;
        return document.querySelector(href);
      })
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const id = entry.target.getAttribute("id");
          if (!id) return;

          const link = onePageLinks.find(
            (l) => l.getAttribute("href") === `#${id}`,
          );

          if (!link) return;

          const index = onePageLinks.indexOf(link);

          if (setCurrentIndex && index !== -1) {
            setCurrentIndex(index);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "-30% 0px -30% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    // ----------------------------
    // 3) stickyHeader
    // ----------------------------
    const stickyHeader = document.querySelector(".header--sticky");

    const onScroll = () => {
      if (!stickyHeader) return;

      if (window.scrollY > 150) {
        stickyHeader.classList.add("sticky");
      } else {
        stickyHeader.classList.remove("sticky");
      }
    };

    window.addEventListener("scroll", onScroll);

    // ----------------------------
    // cleanup
    // ----------------------------
    return () => {
      onePageLinks.forEach((link) =>
        link.removeEventListener("click", handleOnePageClick),
      );

      observer.disconnect();

      window.removeEventListener("scroll", onScroll);
    };
  }, [setCurrentIndex]);
}
