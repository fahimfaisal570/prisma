import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  containerClassName?: string;
  delay?: number;
}

export default function WordsPullUpMultiStyle({
  segments,
  containerClassName = '',
  delay = 0,
}: WordsPullUpMultiStyleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  // Flatten segments into a flat list of words with their corresponding className
  const wordsList: { word: string; className: string }[] = [];
  
  segments.forEach((segment) => {
    const words = segment.text.split(' ');
    words.forEach((word) => {
      if (word.length > 0) {
        wordsList.push({
          word,
          className: segment.className || '',
        });
      }
    });
  });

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
      className={`inline-flex flex-wrap ${containerClassName}`}
    >
      {wordsList.map(({ word, className }, idx) => (
        <span key={idx} className="overflow-hidden inline-block py-[0.1em] -my-[0.1em]">
          <motion.span
            variants={childVariants}
            className={`inline-block ${className}`}
          >
            {word}
            {idx < wordsList.length - 1 && '\u00A0'}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
