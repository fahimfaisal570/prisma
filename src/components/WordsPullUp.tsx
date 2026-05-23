import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface WordsPullUpProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function WordsPullUp({ text, className, delay = 0 }: WordsPullUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const words = text.split(' ');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: delay,
      },
    },
  };

  const childVariants = {
    hidden: { y: '100%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={`inline-flex flex-wrap ${className || ''}`}
    >
      {words.map((word, idx) => (
        <span key={idx} className="overflow-hidden inline-block py-[0.1em] -my-[0.1em]">
          <motion.span
            variants={childVariants}
            className="inline-block"
          >
            {word}
            {idx < words.length - 1 && '\u00A0'}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
