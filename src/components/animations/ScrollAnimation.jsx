import { useRef } from "react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

export default function ScrollAnimation({
  as: Element = "div",
  children,
  className,
  from,
  to,
  start,
  once = false,
  stagger = 0,
  delay = 0,
  ...elementProps
}) {
  const ref = useRef(null);
  useScrollAnimation(ref, { from, to, start, once, stagger, delay });

  return (
    <Element ref={ref} className={className} {...elementProps}>
      {children}
    </Element>
  );
}
