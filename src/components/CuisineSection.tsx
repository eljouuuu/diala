import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import mezzaImg from '@/assets/mezza-spread.jpg';

const dishes = [
  { 
    name: 'Hummus & Labneh', 
    description: 'Creamy classics with a drizzle of olive oil',
    icon: '🫒'
  },
  { 
    name: 'Kibbeh Nayeh', 
    description: 'Finely minced raw lamb, a Lebanese delicacy',
    icon: '🥩'
  },
  { 
    name: 'Breakfast Trays', 
    description: 'Start your morning the Lebanese way',
    icon: '🍳'
  },
  { 
    name: 'Grilled Specialties', 
    description: 'Perfectly charred, bursting with flavor',
    icon: '🔥'
  },
  { 
    name: 'Signature Desserts', 
    description: 'Sweet endings that linger',
    icon: '🍯'
  },
];

const CuisineSection = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="cuisine" className="section-dark section-padding overflow-hidden">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <div className="w-16 h-px bg-diala-gold" />
          </div>
          <h2 className="heading-section mb-4">
            Authentic Lebanese{' '}
            <span className="text-diala-gold italic">Cuisine</span>
          </h2>
          <p className="text-body-large text-diala-cream/70 max-w-2xl mx-auto">
            Traditional recipes passed down through generations, prepared with
            fresh ingredients and served with love.
          </p>
        </motion.div>

        {/* Main Feature Image with overlay menu */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-3xl overflow-hidden"
          >
            <img
              src={mezzaImg}
              alt="Lebanese Mezza Spread"
              className="w-full h-[500px] md:h-[600px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-diala-green via-diala-green/40 to-transparent" />
            
            {/* Quote overlay */}
            <div className="absolute bottom-8 left-8 right-8 md:left-auto md:right-8 md:bottom-8 md:max-w-sm">
              <div className="bg-diala-cream/10 backdrop-blur-md border border-diala-cream/20 p-6 rounded-2xl">
                <p className="font-display text-xl md:text-2xl italic text-diala-cream">
                  "Generous portions, authentic flavors"
                </p>
                <p className="text-diala-gold text-sm mt-2 tracking-wider uppercase">
                  — The Diala Promise
                </p>
              </div>
            </div>
          </motion.div>

          {/* Floating Menu Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            {dishes.map((dish, index) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="bg-diala-cream/5 border border-diala-cream/10 hover:border-diala-gold/50 hover:bg-diala-gold/10 rounded-2xl p-5 text-center transition-all duration-300 h-full">
                  <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform">
                    {dish.icon}
                  </span>
                  <h4 className="font-display text-base md:text-lg text-diala-cream group-hover:text-diala-gold transition-colors mb-1">
                    {dish.name}
                  </h4>
                  <p className="text-diala-cream/50 text-xs md:text-sm leading-relaxed hidden md:block">
                    {dish.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="#visit"
            className="inline-flex items-center gap-2 text-diala-gold hover:text-diala-cream transition-colors text-sm tracking-wider uppercase"
          >
            <span className="w-8 h-px bg-diala-gold" />
            View Full Menu
            <span className="w-8 h-px bg-diala-gold" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CuisineSection;
