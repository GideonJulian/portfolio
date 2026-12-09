import { motion, useReducedMotion } from "framer-motion";

export default function FadeIn({ children, delay = 0, ...props }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
