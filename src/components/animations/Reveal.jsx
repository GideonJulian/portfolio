import { motion, useReducedMotion } from "framer-motion";

const revealVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
};

export default function Reveal({ children, ...props }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={revealVariants}
      {...props}
    >
      {children}
    </motion.div>
  );
}
