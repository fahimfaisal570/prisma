import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Facebook } from 'lucide-react';
import WordsPullUp from '../components/WordsPullUp';

export default function Contact() {
  const fadeUp = (delay: number) => ({
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
        delay,
      },
    },
  });

  return (
    <section id="contact" className="bg-black py-24 sm:py-32 md:py-40 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Heading */}
        <div className="mb-6">
          <WordsPullUp
            text="Let's build something useful."
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-center max-w-2xl mx-auto text-[#E1E0CC]"
          />
        </div>

        {/* Description */}
        <motion.p
          variants={fadeUp(0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-gray-400 text-xs sm:text-sm md:text-base max-w-lg mx-auto mt-6 sm:mt-8 leading-relaxed font-light"
        >
          Open to project collaboration, technical work, portfolio review, and serious opportunities in software, data, or AI.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          variants={fadeUp(0.5)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-8 sm:mt-10"
        >
          <a
            href="mailto:fahimfaisal2657@gmail.com"
            className="group inline-flex items-center gap-2 hover:gap-4 bg-primary text-black rounded-full pl-5 pr-1.5 py-1.5 transition-all duration-300 shadow-md shadow-primary/10 hover:shadow-primary/20"
          >
            <span className="font-semibold text-xs sm:text-sm tracking-wide">Email Me</span>
            <span className="bg-black rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <ArrowRight className="w-4 h-4 text-primary" />
            </span>
          </a>
        </motion.div>

        {/* Social Row */}
        <motion.div
          variants={fadeUp(0.7)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex items-center justify-center gap-6 mt-10 sm:mt-12"
        >
          <a
            href="https://github.com/fahimfaisal570"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-primary transition-colors duration-200"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/fahimfaisal09"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-primary transition-colors duration-200"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://www.facebook.com/share/17EJzb4i2E/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-primary transition-colors duration-200"
          >
            <Facebook className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Footer */}
        <div className="mt-24 sm:mt-32 border-t border-white/[0.05] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-7xl mx-auto">
          <p className="text-gray-500 text-[10px] sm:text-xs font-light">
            Built by Fahim Faisal • CSE • Dhaka, Bangladesh
          </p>
          
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/fahimfaisal570"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-primary transition-colors duration-200"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/fahimfaisal09"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-primary transition-colors duration-200"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/share/17EJzb4i2E/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-primary transition-colors duration-200"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
