import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "../lib/animations";

const defaultFrom = { autoAlpha: 0, y: 36 };
const defaultTo = { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out" };

export function useScrollAnimation(
  ref,
  {
    from = defaultFrom,
    to = defaultTo,
    start = "top 85%",
    once = false,
    stagger = 0,
    delay = 0,
  } = {},
) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (shouldReduceMotion || !element) return;

    const targets = stagger
      ? element.querySelectorAll("[data-scroll-item]")
      : element;
    if (stagger && targets.length === 0) return;

    const context = gsap.context(() => {
      gsap.fromTo(targets, from, {
        ...to,
        delay,
        ...(stagger ? { stagger } : {}),
        scrollTrigger: {
          trigger: element,
          start,
          toggleActions: once
            ? "play none none none"
            : "play reverse play reverse",
        },
      });
    }, element);

    return () => context.revert();
  }, [delay, from, once, ref, shouldReduceMotion, stagger, start, to]);
}
