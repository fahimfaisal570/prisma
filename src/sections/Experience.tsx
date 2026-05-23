import { motion } from 'framer-motion';

interface ExperienceItem {
  title: string;
  description: string;
}

const items: ExperienceItem[] = [
  {
    title: 'BSc CSE Student — Ongoing',
    description:
      'Focused on computer science fundamentals, software engineering, data analysis, and machine-learning practice while balancing academic work with real project building.',
  },
  {
    title: 'Independent Builder',
    description:
      'Builds tools and projects independently, with a bias toward shipping usable systems rather than collecting unfinished ideas.',
  },
  {
    title: 'Learner in AI / ML / Software Systems',
    description:
      'Continuously improving across machine learning, software architecture, and applied problem-solving.',
  },
];

export default function Experience() {
  const itemVariants = (idx: number) => ({
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1] as const,
        delay: idx * 0.15,
      },
    },
  });

  return (
    <section id="experience" className="bg-black py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden">
      <div className="bg-[#101010] rounded-2xl md:rounded-[2rem] p-6 sm:p-10 md:p-14 max-w-4xl mx-auto border border-white/[0.03] shadow-2xl relative z-10">
        
        {/* Label */}
        <p className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.25em] mb-10 sm:mb-12 text-center font-bold">
          Experience
        </p>

        {/* List of items */}
        <div className="flex flex-col">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <motion.div
                key={item.title}
                variants={itemVariants(idx)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className={`${
                  isLast ? '' : 'border-b border-white/[0.05] pb-6 sm:pb-8 mb-6 sm:mb-8'
                } text-left flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2`}
              >
                <div className="max-w-2xl">
                  <h3 className="text-primary text-sm sm:text-base md:text-lg font-medium">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm mt-2 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
