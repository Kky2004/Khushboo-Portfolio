import { motion } from "framer-motion";

// Subtle fade-up on scroll. <MotionConfig reducedMotion="user"> in App
// removes the movement for users who prefer reduced motion.
export default function Reveal({
  as = "div",
  delay = 0,
  y = 24,
  className = "",
  children,
  ...rest
}) {
  const Component = motion[as];
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}
