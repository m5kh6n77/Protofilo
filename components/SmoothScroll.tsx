"use client";

import { animateScrollTo } from "@/utils/utils";
import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    const links = document.querySelectorAll('.onepagenav a[href^="#"]');

    console.log(links);

    const handleClick = (e: Event) => {
      e.preventDefault();
      const target = document.querySelector(
        e.currentTarget!.getAttribute("href"),
      );
      if (!target) return;

      const offsetTop = target.offsetTop;
      animateScrollTo(offsetTop, 2000);
    };

    links.forEach((link) => link.addEventListener("click", handleClick));

    return () =>
      links.forEach((link) => link.removeEventListener("click", handleClick));
  }, []);

  return null;
}
