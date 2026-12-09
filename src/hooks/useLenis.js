import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../lib/animations";

export function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: false });
    const updateScrollTrigger = () => ScrollTrigger.update();
    const raf = (time) => lenis.raf(time * 1000);
    const scrollToAnchor = (target) => {
      const headerHeight =
        document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerHeight -
        16;

      lenis.scrollTo(Math.max(0, targetPosition));
    };
    const handleAnchorClick = (event) => {
      const anchor = event
        .composedPath()
        .find((element) => element instanceof HTMLAnchorElement);

      if (
        !anchor ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        anchor.target ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      const targetUrl = new URL(anchor.href, window.location.href);
      const currentUrl = new URL(window.location.href);
      if (
        targetUrl.origin !== currentUrl.origin ||
        targetUrl.pathname !== currentUrl.pathname ||
        targetUrl.search !== currentUrl.search ||
        !targetUrl.hash
      ) {
        return;
      }

      const target = document.getElementById(
        decodeURIComponent(targetUrl.hash.slice(1)),
      );
      if (!target) return;

      event.preventDefault();
      if (targetUrl.hash !== currentUrl.hash) {
        window.history.pushState(null, "", targetUrl.hash);
      }
      scrollToAnchor(target);
    };

    lenis.on("scroll", updateScrollTrigger);
    gsap.ticker.add(raf);
    window.addEventListener("click", handleAnchorClick, true);

    const initialHashFrame = window.location.hash
      ? window.requestAnimationFrame(() => {
          const target = document.getElementById(
            decodeURIComponent(window.location.hash.slice(1)),
          );
          if (target) scrollToAnchor(target);
        })
      : null;

    return () => {
      window.removeEventListener("click", handleAnchorClick, true);
      if (initialHashFrame !== null) {
        window.cancelAnimationFrame(initialHashFrame);
      }
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
}
