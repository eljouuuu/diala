import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import mezzaImg from '@/assets/mezza-spread.jpg';

const dishes = [
  { name: 'Hummus & Labneh', description: 'Creamy classics with a drizzle of olive oil' },
  { name: 'Kibbeh Nayeh', description: 'Finely minced raw lamb, a Lebanese delicacy' },
  { name: 'Breakfast Trays', description: 'Start your morning the Lebanese way' },
  { name: 'Grilled Specialties', description: 'Perfectly charred, bursting with flavor' },
  { name: 'Signature Desserts', description: 'Sweet endings that linger' },
];

const CuisineSection = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section id="cuisine" className="section-dark section-padding overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            ref={sectionRef}
            initial={{ opacity: 0, x: -60 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="gold-line-left" />
            <h2 className="heading-section mb-6">
              Authentic Lebanese
              <br />
              <span className="text-diala-gold italic">Cuisine</span>
            </h2>
            <p className="text-body-large text-diala-cream/80 mb-10">
              Every dish tells a story. Traditional recipes passed down through
              generations, prepared with fresh ingredients and served with love.
              Rich, indulgent, authentic, and comforting.
            </p>

            <div className="space-y-6">
              {dishes.map((dish, index) => (
                <motion.div
                  key={dish.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-2 h-2 rounded-full bg-diala-gold mt-2 group-hover:scale-150 transition-transform" />
                  <div>
                    <h4 className="font-display text-lg text-diala-cream group-hover:text-diala-gold transition-colors">
                      {dish.name}
                    </h4>
                    <p className="text-diala-cream/60 text-sm">
                      {dish.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: 60 }}
            animate={imageVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src={mezzaImg}
                alt="Lebanese Mezza Spread"
                className="w-full h-[600px] object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-diala-gold/30 rounded-3xl -z-10" />
            
            {/* Quote overlay */}
            <div className="absolute bottom-8 left-8 right-8 bg-diala-green/90 backdrop-blur-sm p-6 rounded-2xl">
              <p className="font-display text-xl italic text-diala-cream">
                "Generous portions, authentic flavors"
              </p>
              <p className="text-diala-gold text-sm mt-2">— The Diala Promise</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CuisineSection;
