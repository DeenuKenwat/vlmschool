import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { THEME } from '@/config/theme';

/**
 * MotionSites-paced editorial reveal primitives honoring prefers-reduced-motion.
 */
export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  duration = THEME.motion.durationEditorial,
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={THEME.viewport}
      transition={{
        duration,
        delay,
        ease: THEME.motion.easeOutExpo,
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({ children, className = '', stagger = 0.08 }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={THEME.viewport}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.58,
            ease: THEME.motion.easeOutExpo,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
