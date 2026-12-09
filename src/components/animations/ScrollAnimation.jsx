import { useRef } from "react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

const defaultFrom = { autoAlpha: 0, y: 24 };
const defaultTo = { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" };

export default function ScrollAnimation({
  as: Element = "div",
  children,
  className,
  from = defaultFrom,
  to = defaultTo,
  start = "top 85%",
  once = true,
  ...elementProps
}) {
  const ref = useRef(null);
  useScrollAnimation(ref, { from, to, start, once });

  return (
    <Element ref={ref} className={className} {...elementProps}>
      {children}
    </Element>
  );
}
