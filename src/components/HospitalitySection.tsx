import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Heart, Users, Gift, Sparkles } from 'lucide-react';

const highlights = [
  {
    icon: Heart,
    title: 'Staff That Genuinely Care',
    description: 'Our team treats every guest like family, not just a table number.',
  },
  {
    icon: Users,
    title: 'Remembered By Name',
    description: 'Ask for Mazen, Mohamed, Mahmoud — faces you\'ll remember and who\'ll remember you.',
  },
  {
    icon: Gift,
    title: 'Celebrating Your Moments',
    description: 'Birthdays, anniversaries, or just because — we make every visit special.',
  },
  {
    icon: Sparkles,
    title: 'Personal, Not Transactional',
    description: 'Hospitality that feels genuine, warm, and completely authentic.',
  },
];

const HospitalitySection = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section
      id="hospitality"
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
            Hospitality That Sets
            <br />
            <span className="text-diala-gold italic">Diala Apart</span>
          </h2>
          <p className="text-body-large text-muted-foreground max-w-2xl mx-auto">
            Service you remember long after you leave. At Diala, hospitality isn't
            a department — it's who we are.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="text-center group"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-diala-green flex items-center justify-center group-hover:bg-diala-gold transition-colors duration-500">
                <item.icon className="w-8 h-8 text-diala-gold group-hover:text-diala-cream transition-colors duration-500" />
              </div>
              <h3 className="font-display text-xl text-diala-green mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quote Block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 bg-diala-green text-center py-16 px-8 rounded-3xl relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 border border-diala-gold rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 border border-diala-gold rounded-full translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative z-10">
            <p className="font-display text-3xl md:text-4xl italic text-diala-cream mb-4">
              "They treat you like family."
            </p>
            <p className="text-diala-gold tracking-wider uppercase text-sm">
              — Every Guest, Every Time
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HospitalitySection;
