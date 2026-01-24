import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin, Clock, Phone } from 'lucide-react';
const FinalCTASection = () => {
  const {
    ref,
    isVisible
  } = useScrollAnimation({
    threshold: 0.2
  });
  return <section id="visit" className="section-dark section-padding overflow-hidden relative my-8">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 border border-diala-gold/10 rounded-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 border border-diala-gold/10 rounded-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-diala-gold/5 rounded-full" />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div ref={ref} initial={{
        opacity: 0,
        y: 40
      }} animate={isVisible ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.8
      }} className="text-center max-w-3xl mx-auto">
          <div className="gold-line" />
          <h2 className="heading-display mb-6">
            Your Table Is
            <br />
            <span className="text-diala-gold italic">Waiting</span>
          </h2>
          <p className="text-body-large text-diala-cream/80 mb-10">
            Once you visit, you'll keep coming back. Experience authentic Lebanese
            hospitality that turns guests into family.
          </p>

          <motion.a href="#" initial={{
          opacity: 0,
          y: 20
        }} animate={isVisible ? {
          opacity: 1,
          y: 0
        } : {}} transition={{
          duration: 0.6,
          delay: 0.3
        }} className="btn-primary inline-flex mb-16 text-base px-12 py-5 rounded-full">
            Visit Diala
          </motion.a>

          {/* Contact Info */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={isVisible ? {
          opacity: 1,
          y: 0
        } : {}} transition={{
          duration: 0.6,
          delay: 0.5
        }} className="grid md:grid-cols-3 gap-8 pt-12 border-t border-diala-gold/20">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-diala-gold/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-diala-gold" />
              </div>
              <div>
                <p className="font-display text-lg text-diala-cream">Location</p>
                <p className="text-diala-cream/60 text-sm">Cairo, Egypt</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-diala-gold/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-diala-gold" />
              </div>
              <div>
                <p className="font-display text-lg text-diala-cream">Hours</p>
                <p className="text-diala-cream/60 text-sm">7 AM – 12 AM, Daily</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-diala-gold/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-diala-gold" />
              </div>
              <div>
                <p className="font-display text-lg text-diala-cream">Reservations</p>
                <p className="text-diala-cream/60 text-sm">Walk-ins Welcome</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>;
};
export default FinalCTASection;