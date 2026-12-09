import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "../lib/animations";

const defaultFrom = { autoAlpha: 0, y: 24 };
const defaultTo = { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" };

export function useScrollAnimation(
  ref,
  {
    from = defaultFrom,
    to = defaultTo,
    start = "top 85%",
    once = true,
  } = {},
) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (shouldReduceMotion || !element) return;

    const context = gsap.context(() => {
      gsap.fromTo(element, from, {
        ...to,
        scrollTrigger: {
          trigger: element,
          start,
          toggleActions: once ? "play none none none" : "play none none reverse",
        },
      });
    }, element);

    return () => context.revert();
  }, [from, once, ref, shouldReduceMotion, start, to]);
}
