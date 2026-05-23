import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Facebook } from 'lucide-react';
import Navbar from '../components/Navbar';
import WordsPullUp from '../components/WordsPullUp';

export default function Hero() {
  const fadeUp = (delay: number) => ({
    hidden: { y: 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
        delay,
      },
    },
  });

  return (
    <div className="h-screen w-full p-3 sm:p-4 md:p-6 bg-black relative flex flex-col">
      {/* Outer framing wrapper */}
      <div className="relative flex-1 w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden bg-black flex flex-col justify-end">
        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
            type="video/mp4"
          />
        </video>

        {/* Noise overlay */}
        <div className="noise-overlay absolute inset-0 opacity-[0.45] mix-blend-overlay pointer-events-none z-10" />

        {/* Cinematic Vignette / Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40 z-10 pointer-events-none" />

        {/* Navbar */}
        <Navbar />

        {/* Content bottom-aligned */}
        <div className="relative z-20 p-6 sm:p-8 md:p-12 lg:p-16 w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-6 items-end">
            
            {/* Left Column - Name and Tagline */}
            <div className="col-span-12 lg:col-span-8 flex flex-col items-start">
              <motion.p
                variants={fadeUp(0.2)}
                initial="hidden"
                animate="visible"
                className="text-primary/50 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-2 sm:mb-4"
              >
                BSc CSE Student • AI/ML Builder • Software Developer • Systems Thinker
              </motion.p>
              
              <div className="max-w-3xl">
                <WordsPullUp
                  text="Fahim Faisal"
                  className="text-[15vw] sm:text-[14vw] md:text-[12vw] lg:text-[9.5vw] xl:text-[9vw] font-bold leading-[0.82] tracking-tighter text-[#E1E0CC]"
                />
              </div>
            </div>

            {/* Right Column - Brief intro and CTAs */}
            <div className="col-span-12 lg:col-span-4 flex flex-col items-start lg:pl-4">
              <motion.p
                variants={fadeUp(0.5)}
                initial="hidden"
                animate="visible"
                className="text-primary/70 text-xs sm:text-sm md:text-base max-w-md mb-6 sm:mb-8 font-light"
                style={{ lineHeight: 1.35 }}
              >
                I build practical software, analysis tools, and machine-learning workflows with a focus on clarity, speed, and measurable results.
              </motion.p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 w-full">
                <motion.div
                  variants={fadeUp(0.7)}
                  initial="hidden"
                  animate="visible"
                >
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2 hover:gap-4 bg-primary text-black rounded-full pl-5 pr-1.5 py-1.5 transition-all duration-300 shadow-md shadow-primary/10 hover:shadow-primary/20"
                  >
                    <span className="font-semibold text-xs sm:text-sm tracking-wide">View Projects</span>
                    <span className="bg-black rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <ArrowRight className="w-4 h-4 text-primary" />
                    </span>
                  </a>
                </motion.div>

                <motion.div
                  variants={fadeUp(0.9)}
                  initial="hidden"
                  animate="visible"
                >
                  <a
                    href="#contact"
                    className="text-primary/65 hover:text-primary text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors duration-200 py-2 border-b border-primary/10 hover:border-primary/60"
                  >
                    Contact Me
                  </a>
                </motion.div>
              </div>

              {/* Social links row */}
              <motion.div
                variants={fadeUp(1.1)}
                initial="hidden"
                animate="visible"
                className="flex items-center gap-5 mt-6 sm:mt-8 border-t border-white/10 pt-4 w-full max-w-xs"
              >
                <a
                  href="https://github.com/fahimfaisal570"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary/50 hover:text-primary transition-colors duration-200"
                >
                  <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/fahimfaisal09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary/50 hover:text-primary transition-colors duration-200"
                >
                  <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a
                  href="https://www.facebook.com/share/17EJzb4i2E/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary/50 hover:text-primary transition-colors duration-200"
                >
                  <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
