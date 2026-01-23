import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';
import mezzaImg from '@/assets/mezza-spread.jpg';

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen pt-32 pb-16 md:pt-40 md:pb-24 px-4 md:px-8 overflow-hidden"
    >
      {/* Background */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt="Diala Lebanese Restaurant Ambiance"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-diala-green/90 via-diala-green/80 to-diala-green/70" />
      </motion.div>

      {/* Content Grid */}
      <motion.div
        style={{ opacity }}
        className="container mx-auto h-full"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[70vh]">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-diala-gold fill-diala-gold" />
                ))}
              </div>
              <span className="text-diala-cream/70 text-sm">500+ Happy Guests</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-diala-cream leading-[1.1] mb-6"
            >
              Where Lebanese
              <br />
              Food{' '}
              <span className="text-diala-gold italic">Feels Like</span>
              <br />
              <span className="text-diala-gold italic">Home</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg md:text-xl text-diala-cream/80 max-w-lg mb-10 leading-relaxed"
            >
              Authentic Lebanese cuisine, warm hospitality, and an atmosphere
              that makes you stay longer.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <a
                href="#visit"
                className="group flex items-center gap-3 bg-diala-gold text-diala-cream py-4 px-8 rounded-full font-medium tracking-wider uppercase text-sm transition-all duration-300 hover:bg-diala-cream hover:text-diala-green"
              >
                Visit Diala
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#cuisine"
                className="text-diala-cream/90 hover:text-diala-gold transition-colors text-sm tracking-wider uppercase flex items-center gap-2"
              >
                <span className="w-8 h-px bg-diala-gold"></span>
                Explore Menu
              </a>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-16 flex flex-wrap gap-8"
            >
              <div>
                <p className="font-display text-3xl text-diala-gold">10+</p>
                <p className="text-diala-cream/60 text-sm">Years of Hospitality</p>
              </div>
              <div className="w-px h-12 bg-diala-cream/20"></div>
              <div>
                <p className="font-display text-3xl text-diala-gold">5.0</p>
                <p className="text-diala-cream/60 text-sm">Guest Rating</p>
              </div>
              <div className="w-px h-12 bg-diala-cream/20"></div>
              <div>
                <p className="font-display text-3xl text-diala-gold">Daily</p>
                <p className="text-diala-cream/60 text-sm">7 AM – 12 AM</p>
              </div>
            </motion.div>
          </div>

          {/* Right - Featured Image */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={mezzaImg}
                  alt="Lebanese Mezza"
                  className="w-full h-[350px] md:h-[450px] lg:h-[550px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-diala-green/40 to-transparent" />
              </div>

              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute -bottom-6 -left-6 md:-left-12 bg-diala-cream/95 backdrop-blur-sm p-5 rounded-2xl shadow-xl max-w-[200px]"
              >
                <p className="font-display text-lg text-diala-green italic mb-1">
                  "Ask for Mazen"
                </p>
                <p className="text-diala-gold text-xs tracking-wider uppercase">
                  Service that cares
                </p>
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-diala-gold/30 rounded-3xl -z-10" />
              <div className="absolute -bottom-8 -right-8 w-32 h-32 border-2 border-diala-gold/20 rounded-3xl -z-10" />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
