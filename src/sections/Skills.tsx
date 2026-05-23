import { motion } from 'framer-motion';
import WordsPullUp from '../components/WordsPullUp';

const skillTags = [
  'Python',
  'Java',
  'C',
  'Data Structures & Algorithms',
  'Machine Learning',
  'Deep Learning',
  'Data Analysis',
  'Web Scraping',
  'Automation',
  'Streamlit',
  'SQLite',
  'Turso',
  'React',
  'Vite',
  'TypeScript',
  'Tailwind CSS',
  'Project Architecture',
  'Debugging',
  'Performance Optimization',
];

export default function Skills() {
  const tagVariants = (idx: number) => ({
    hidden: { opacity: 0, y: 12, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as const,
        delay: idx * 0.035,
      },
    },
  });

  return (
    <section id="skills" className="bg-black py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">
        
        {/* Label */}
        <p className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.25em] mb-6 font-bold">
          Technical Skills
        </p>

        {/* Heading */}
        <div className="mb-12 sm:mb-16">
          <WordsPullUp
            text="Tools I build with."
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-center text-[#E1E0CC]"
          />
        </div>

        {/* Tags flexwrap */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 max-w-4xl mx-auto">
          {skillTags.map((tag, idx) => (
            <motion.div
              key={tag}
              variants={tagVariants(idx)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              className="bg-[#212121]/40 text-primary border border-white/[0.04] text-xs sm:text-sm px-4 py-2 sm:py-2.5 rounded-full cursor-default hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 shadow-sm"
            >
              {tag}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
