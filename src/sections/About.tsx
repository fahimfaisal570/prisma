import { useScroll, motion } from 'framer-motion';
import { useRef } from 'react';
import WordsPullUpMultiStyle from '../components/WordsPullUpMultiStyle';
import AnimatedLetter from '../components/AnimatedLetter';

const badges = [
  'Direct',
  'Analytical',
  'Independent',
  'Systems-oriented',
  'Efficiency-driven',
  'Detail-conscious',
];

export default function About() {
  const targetRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  const scrollText =
    "I am a BSc CSE student in my 6th semester, based in Dhaka, Bangladesh. My work sits at the intersection of software development, data science, machine learning, and practical automation. I do not build for decoration. I build to reduce friction, extract useful signals from messy data, and create systems that are actually usable.";

  const characters = scrollText.split('');

  const badgeVariants = (idx: number) => ({
    hidden: { y: 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
        delay: 0.2 + idx * 0.06,
      },
    },
  });

  return (
    <section id="about" className="bg-black py-20 sm:py-28 md:py-36 px-4 sm:px-6 relative overflow-hidden">
      <div className="bg-[#101010] rounded-2xl md:rounded-[2rem] p-6 sm:p-10 md:p-16 max-w-6xl mx-auto text-center border border-white/[0.03] shadow-2xl relative z-10">
        
        {/* Section Label */}
        <p className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.25em] mb-6 sm:mb-8 font-bold">
          About Me
        </p>

        {/* Heading with styled serif fonts */}
        <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.5rem] max-w-4xl mx-auto leading-[1.05] sm:leading-[1] text-center mb-8 sm:mb-12">
          <WordsPullUpMultiStyle
            containerClassName="justify-center"
            segments={[
              { text: "I'm Fahim Faisal,", className: "font-light text-[#E1E0CC]" },
              { text: "a CSE student", className: "italic font-serif text-primary px-2" },
              { text: "who treats software like a tool for leverage.", className: "font-light text-[#E1E0CC]" },
            ]}
          />
        </div>

        {/* Scroll Linked reveal text */}
        <p
          ref={targetRef}
          className="text-primary/95 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-8 sm:mt-12 leading-relaxed text-center font-light flex flex-wrap justify-center gap-x-[0.1em]"
        >
          {characters.map((char, index) => (
            <AnimatedLetter
              key={index}
              letter={char}
              index={index}
              totalChars={characters.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </p>

        {/* Secondary supportive text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.3 }}
          className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto mt-6 sm:mt-8 leading-relaxed font-light"
        >
          I think in structure first: what the problem is, what the constraints are, what the bottleneck is, and what output matters. That mindset shows up in how I approach code, analysis, and long-term learning.
        </motion.p>

        {/* Working style badges */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-10 sm:mt-14 max-w-2xl mx-auto">
          {badges.map((badge, idx) => (
            <motion.span
              key={badge}
              variants={badgeVariants(idx)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              className="bg-[#1a1a1a] text-primary/70 border border-white/5 text-[10px] sm:text-xs px-4 py-2 rounded-full cursor-default hover:bg-[#222] hover:text-primary transition-all duration-300 shadow-sm"
            >
              {badge}
            </motion.span>
          ))}
        </div>

      </div>
    </section>
  );
}
