import { motion } from 'framer-motion';
import { Eye, Wrench, Zap, Target } from 'lucide-react';
import WordsPullUpMultiStyle from '../components/WordsPullUpMultiStyle';

interface Strength {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const strengths: Strength[] = [
  {
    title: 'Pattern Recognition',
    description:
      'I can usually identify structure in messy problems quickly, which helps in debugging, analysis, and system design.',
    icon: Eye,
  },
  {
    title: 'Practical Engineering',
    description:
      'I care about whether the solution works under real constraints, not whether it sounds impressive.',
    icon: Wrench,
  },
  {
    title: 'Fast Iteration',
    description:
      'I prefer building, testing, correcting, and refining instead of overthinking for too long.',
    icon: Zap,
  },
  {
    title: 'Clarity Under Pressure',
    description:
      'I work best when objectives are specific and output is measurable.',
    icon: Target,
  },
];

export default function Strengths() {
  const cardAnimation = (idx: number) => ({
    hidden: { opacity: 0, y: 25, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
        delay: idx * 0.12,
      },
    },
  });

  return (
    <section id="strengths" className="min-h-[60vh] bg-black relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background noise */}
      <div className="bg-noise absolute inset-0 opacity-[0.08] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20">
          <WordsPullUpMultiStyle
            containerClassName="justify-center text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-[1.3] text-center max-w-4xl mx-auto"
            segments={[
              { text: "What I'm good at. ", className: "text-primary font-medium" },
              { text: "Clear thinking. Practical output.", className: "text-gray-500 font-light" },
            ]}
          />
        </div>

        {/* Grid cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {strengths.map((strength, idx) => {
            const IconComponent = strength.icon;
            return (
              <motion.div
                key={strength.title}
                variants={cardAnimation(idx)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="bg-[#212121]/30 backdrop-blur-md rounded-2xl p-6 border border-white/[0.03] flex flex-col justify-start hover:border-white/10 hover:bg-[#212121]/50 transition-all duration-300 shadow-md group cursor-default"
              >
                <div className="bg-primary/5 rounded-xl w-10 h-10 flex items-center justify-center mb-5 border border-primary/10 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300">
                  <IconComponent className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-primary text-sm sm:text-base font-medium mb-3 group-hover:text-[#E1E0CC] transition-colors">
                  {strength.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light">
                  {strength.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
