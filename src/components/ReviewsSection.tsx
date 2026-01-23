import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    text: "The hummus alone is worth the visit. But the hospitality? That's what keeps us coming back every week.",
    author: "Sarah M.",
    highlight: "Regular Guest",
    rating: 5,
  },
  {
    text: "Ask for Mazen — he remembers exactly how we like our coffee. After 3 years, Diala still feels like home.",
    author: "Ahmed K.",
    highlight: "Loyal Customer",
    rating: 5,
  },
  {
    text: "They surprised us with dessert on our anniversary. The staff genuinely cares — you can feel it.",
    author: "Nadia & Omar",
    highlight: "Anniversary Celebration",
    rating: 5,
  },
  {
    text: "Best Lebanese breakfast in the city. The atmosphere, the food, the service — everything is perfect.",
    author: "Michael T.",
    highlight: "Breakfast Lover",
    rating: 5,
  },
  {
    text: "My family has been coming here for 5 years. The kids love it, we love it. It's our tradition now.",
    author: "The Hassan Family",
    highlight: "Family Tradition",
    rating: 5,
  },
  {
    text: "Authentic Lebanese flavors that remind me of my grandmother's cooking. Absolutely phenomenal.",
    author: "Layla S.",
    highlight: "Lebanese Cuisine Expert",
    rating: 5,
  },
];

const ReviewsSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section
      id="reviews"
      className="section-gradient section-padding overflow-hidden"
    >
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="gold-line" />
          <h2 className="heading-section text-diala-green mb-6">
            Words From Our
            <br />
            <span className="text-diala-gold italic">Guests</span>
          </h2>
          <p className="text-body-large text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what guests who became family say about Diala.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="review-card group hover:shadow-lg transition-shadow duration-300"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-diala-gold/30 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 star-gold fill-current"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="font-display text-lg text-diala-green leading-relaxed mb-6 italic">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="mt-auto">
                <p className="font-medium text-diala-green">
                  {review.author}
                </p>
                <p className="text-diala-gold text-sm">
                  {review.highlight}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-center"
        >
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 star-gold fill-current" />
              ))}
            </div>
            <span className="text-diala-green font-medium">5.0 Rating</span>
          </div>
          <div className="w-px h-8 bg-diala-gold/30 hidden md:block" />
          <p className="text-muted-foreground">
            <span className="text-diala-green font-medium">500+</span> Happy Reviews
          </p>
          <div className="w-px h-8 bg-diala-gold/30 hidden md:block" />
          <p className="text-muted-foreground">
            <span className="text-diala-green font-medium">10+ Years</span> of Hospitality
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ReviewsSection;
