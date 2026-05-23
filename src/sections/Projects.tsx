import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import WordsPullUpMultiStyle from '../components/WordsPullUpMultiStyle';

interface Project {
  number: string;
  title: string;
  icon: string;
  checklist: string[];
  link: string;
}

const projects: Project[] = [
  {
    number: '01',
    title: 'Result Finder PRO.',
    icon: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85',
    checklist: [
      'High-performance threaded scraping',
      'Batch analytics and merit list generation',
      'Hybrid local/cloud data layer (SQLite + Turso)',
      '3–5x speed improvement through optimization',
    ],
    link: 'https://fec-result-analytics.streamlit.app/',
  },
  {
    number: '02',
    title: 'DS/ML Learning Track.',
    icon: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85',
    checklist: [
      'Python-based ML workflow practice',
      'Model thinking and evaluation',
      'Hands-on learning with real tasks',
    ],
    link: 'https://github.com/fahimfaisal570',
  },
  {
    number: '03',
    title: 'Portfolio & Workflow Tools.',
    icon: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85',
    checklist: [
      'Clean UI with responsive, reusable components',
      'CLI tooling and structured data handling',
      'Workflow automation and efficiency-focused design',
    ],
    link: 'https://github.com/fahimfaisal570',
  },
];

export default function Projects() {
  const cardAnimation = (idx: number) => ({
    hidden: { opacity: 0, y: 30, scale: 0.96 },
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
    <section id="projects" className="min-h-screen bg-black relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background fractal noise */}
      <div className="bg-noise absolute inset-0 opacity-[0.12] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col justify-center h-full">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20">
          <WordsPullUpMultiStyle
            containerClassName="justify-center text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-[1.3] text-center max-w-4xl mx-auto"
            segments={[
              { text: "Selected work from real projects. ", className: "text-primary font-medium" },
              { text: "Built with precision. Shipped to be used.", className: "text-gray-500 font-light" },
            ]}
          />
        </div>

        {/* 4-column card grid (1 video + 3 info cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:min-h-[460px] items-stretch">
          
          {/* Card 1 - Video card */}
          <motion.div
            variants={cardAnimation(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="rounded-2xl overflow-hidden relative h-full min-h-[300px] border border-white/5 flex flex-col justify-end shadow-lg"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            >
              <source
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4"
                type="video/mp4"
              />
            </video>
            {/* Dark vignette gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
            <div className="relative z-10 p-5 sm:p-6 text-left">
              <p className="text-[#E1E0CC]/90 text-sm sm:text-base font-light tracking-wide">
                Your development toolkit.
              </p>
            </div>
          </motion.div>

          {/* Info cards (2, 3, 4) */}
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              variants={cardAnimation(idx + 1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="bg-[#212121]/50 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/[0.03] flex flex-col justify-between h-full min-h-[300px] shadow-lg hover:border-white/10 hover:bg-[#212121]/75 transition-all duration-300 group"
            >
              {/* Top part: Icon and Number */}
              <div>
                <div className="flex items-center justify-between">
                  <img
                    src={project.icon}
                    alt={project.title}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <span className="text-gray-500 font-mono text-xs sm:text-sm font-light">
                    {project.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-primary text-base sm:text-lg font-medium mt-5 mb-4 group-hover:text-[#E1E0CC] transition-colors">
                  {project.title}
                </h3>

                {/* Checklist */}
                <ul className="space-y-3">
                  {project.checklist.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5 opacity-80" />
                      <span className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom: Learn More */}
              <div className="mt-6 pt-4 border-t border-white/[0.03]">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary/70 hover:text-primary text-xs sm:text-sm font-medium tracking-wide transition-colors group-hover:gap-2.5 duration-300"
                >
                  <span>Learn more</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300"
                    style={{ transform: 'rotate(-45deg)' }}
                  />
                </a>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
