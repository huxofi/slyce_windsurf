import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, boxShadow: '0 0 30px rgba(204, 255, 0, 0.1)' } : undefined}
      transition={{ type: 'spring', stiffness: 300 }}
      className={`bg-surface border border-white/10 backdrop-blur-sm ${className}`}
    >
      {children}
    </motion.div>
  );
}
