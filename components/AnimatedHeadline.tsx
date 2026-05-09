"use client";

import { useEffect } from "react";

export default function AnimatedHeadline() {
  useEffect(() => {
    const animationDelay = 2500;
    const barAnimationDelay = 3800;
    const barWaiting = barAnimationDelay - 3000;
    const lettersDelay = 50;
    const typeLettersDelay = 150;
    const selectionDuration = 500;
    const typeAnimationDelay = selectionDuration + 800;
    const revealDuration = 600;
    const revealAnimationDelay = 1500;

    const $ = (selector: string) =>
      Array.from(document.querySelectorAll(selector)) as HTMLElement[];

    //------------------------------------------
    // تبدیل متن‌ها به <i> (فقط برای حالت letters)
    //------------------------------------------
    function singleLetters(words: HTMLElement[]) {
      words.forEach((word) => {
        const letters = word.innerText.split("");
        const selected = word.classList.contains("is-visible");

        let newHTML = "";

        for (let i = 0; i < letters.length; i++) {
          const l = letters[i];
          newHTML += selected ? `<i class="in">${l}</i>` : `<i>${l}</i>`;
        }

        word.innerHTML = newHTML;
        word.style.opacity = "1";
      });
    }

    //------------------------------------------
    // شروع کار
    //------------------------------------------
    function initHeadline() {
      singleLetters($(".cd-headline.letters b"));
      animateHeadline($(".cd-headline"));
    }

    //------------------------------------------
    // همان رفتار animateHeadline jQuery
    //------------------------------------------
    function animateHeadline(headlines: HTMLElement[]) {
      let duration = animationDelay;

      headlines.forEach((headline) => {
        if (headline.classList.contains("loading-bar")) {
          duration = barAnimationDelay;

          setTimeout(() => {
            headline
              .querySelector(".cd-words-wrapper")
              ?.classList.add("is-loading");
          }, barWaiting);
        }

        // -----------------------------
        // حالت clip — مشکل اصلی تو
        // -----------------------------
        else if (headline.classList.contains("clip")) {
          const spanWrapper = headline.querySelector(
            ".cd-words-wrapper",
          ) as HTMLElement;
          const newWidth = spanWrapper.offsetWidth + 10;
          spanWrapper.style.width = newWidth + "px";
        }

        setTimeout(() => {
          const visible = headline.querySelector(".is-visible") as HTMLElement;
          if (visible) hideWord(visible);
        }, duration);
      });
    }

    //------------------------------------------
    // گرفتن کلمه بعدی
    //------------------------------------------
    function takeNext(word: HTMLElement) {
      const parent = word.parentElement!;
      return word.nextElementSibling
        ? (word.nextElementSibling as HTMLElement)
        : (parent.children[0] as HTMLElement);
    }

    //------------------------------------------
    // تغییر کلمه
    //------------------------------------------
    function switchWord(oldWord: HTMLElement, newWord: HTMLElement) {
      oldWord.classList.remove("is-visible");
      oldWord.classList.add("is-hidden");

      newWord.classList.remove("is-hidden");
      newWord.classList.add("is-visible");
    }

    //------------------------------------------
    // پنهان کردن کلمه (نسخه دقیق jQuery برای clip)
    //------------------------------------------
    function hideWord(word: HTMLElement) {
      const nextWord = takeNext(word);
      const parent = word.closest(".cd-headline") as HTMLElement;

      // -----------------------------
      // حالت clip
      // -----------------------------
      if (parent.classList.contains("clip")) {
        const wrapper = word.parentElement as HTMLElement;
        const startWidth = getContentWidth(word);
        wrapper
          .animate([{ width: startWidth + "px" }, { width: "2px" }], {
            duration: revealDuration,
            easing: "ease",
          })
          .finished.then(() => {
            switchWord(word, nextWord);
            showWord(nextWord);
          });
      }

      // حالت‌های دیگر...
      else {
        switchWord(word, nextWord);
        setTimeout(() => hideWord(nextWord), animationDelay);
      }
    }

    function getContentWidth(el: HTMLElement) {
      const styles = window.getComputedStyle(el);
      return parseFloat(styles.width);
    }

    //------------------------------------------
    // نمایش کلمه (مخصوص clip)
    //------------------------------------------
    function showWord(word: HTMLElement) {
      const parent = word.closest(".cd-headline")!;
      if (!parent.classList.contains("clip")) return;

      const wrapper = word.parentElement as HTMLElement;
      const targetWidth = getContentWidth(word) + 10;

      wrapper
        .animate([{ width: "2px" }, { width: targetWidth + "px" }], {
          duration: revealDuration,
          easing: "ease",
        })
        .finished.then(() => {
          wrapper.style.width = targetWidth + "px";
          setTimeout(() => hideWord(word), revealAnimationDelay);
        });
    }

    //------------------------------------------
    initHeadline();
  }, []);

  return null;
}
