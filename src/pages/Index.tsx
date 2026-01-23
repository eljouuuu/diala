import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ExperienceSection from '@/components/ExperienceSection';
import CuisineSection from '@/components/CuisineSection';
import HospitalitySection from '@/components/HospitalitySection';
import WhoItsForSection from '@/components/WhoItsForSection';
import ReviewsSection from '@/components/ReviewsSection';
import FinalCTASection from '@/components/FinalCTASection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ExperienceSection />
      <CuisineSection />
      <HospitalitySection />
      <WhoItsForSection />
      <ReviewsSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
};

export default Index;
