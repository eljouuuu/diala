import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { UtensilsCrossed, Coffee, Users, Heart, Cake, Compass } from 'lucide-react';

const audiences = [
  { icon: UtensilsCrossed, label: 'Lebanese Food Lovers' },
  { icon: Coffee, label: 'Breakfast & Brunch Outings' },
  { icon: Users, label: 'Family Dinners' },
  { icon: Heart, label: 'Cozy Date Nights' },
  { icon: Cake, label: 'Friends & Celebrations' },
  { icon: Compass, label: 'Authentic Dining Seekers' },
];

const WhoItsForSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="section-dark section-padding overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="gold-line" />
          <h2 className="heading-section mb-6">
            Who It's For
          </h2>
          <p className="text-body-large text-diala-cream/80 max-w-xl mx-auto">
            Whether you're craving comfort or celebrating life, Diala welcomes you.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {audiences.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="text-center group cursor-default"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-diala-gold/30 flex items-center justify-center group-hover:border-diala-gold group-hover:bg-diala-gold/10 transition-all duration-300">
                <item.icon className="w-7 h-7 text-diala-gold" />
              </div>
              <p className="font-display text-sm text-diala-cream group-hover:text-diala-gold transition-colors">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoItsForSection;
