import { motion, MotionValue, useTransform } from 'framer-motion';

interface AnimatedLetterProps {
  letter: string;
  index: number;
  totalChars: number;
  scrollYProgress: MotionValue<number>;
}

export default function AnimatedLetter({
  letter,
  index,
  totalChars,
  scrollYProgress,
}: AnimatedLetterProps) {
  // Determine start/end ranges based on character index relative to total length
  const start = index / totalChars;
  // Character lights up over an interval of 5% of scroll progress
  const end = Math.min(1, start + 0.05);
  
  // Transition from 0.2 opacity to 1.0 opacity
  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, start - 0.08), end],
    [0.2, 1]
  );

  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {letter}
    </motion.span>
  );
}
