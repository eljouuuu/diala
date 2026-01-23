import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Sun, Moon, Users, Music } from 'lucide-react';
import interiorImg from '@/assets/restaurant-interior.jpg';

const experiences = [
  {
    icon: Sun,
    title: 'Cozy Mornings',
    description: 'Start your day with authentic Lebanese breakfast in a warm, welcoming setting.',
  },
  {
    icon: Moon,
    title: 'Vibrant Evenings',
    description: 'Experience the lively atmosphere as the sun sets and the candles glow.',
  },
  {
    icon: Users,
    title: 'Perfect for All',
    description: 'Families, friends, celebrations, or intimate dinners — we welcome everyone.',
  },
  {
    icon: Music,
    title: 'Inviting Ambiance',
    description: 'Soft music, comfortable seating, and lighting that sets the perfect mood.',
  },
];

const ExperienceSection = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section
      id="experience"
      className="section-gradient section-padding overflow-hidden"
    >
      <div className="container mx-auto">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="gold-line" />
          <h2 className="heading-section text-diala-green mb-6">
            The Diala Experience
          </h2>
          <p className="text-body-large text-muted-foreground max-w-2xl mx-auto">
            More than a restaurant — a destination where every meal becomes a memory.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: -60 }}
            animate={imageVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src={interiorImg}
                alt="Diala Restaurant Interior"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-diala-green/30 to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-diala-gold/30 rounded-3xl -z-10" />
          </motion.div>

          {/* Experience Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                className="luxury-card group"
              >
                <div className="w-12 h-12 rounded-2xl bg-diala-gold/10 flex items-center justify-center mb-4 group-hover:bg-diala-gold/20 transition-colors">
                  <exp.icon className="w-6 h-6 text-diala-gold" />
                </div>
                <h3 className="font-display text-xl text-diala-green mb-2">
                  {exp.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
