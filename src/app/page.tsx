import HomepageNavbar from '@/components/homepage/HomepageNavbar';
import HeroSection from '@/components/homepage/HeroSection';
import FeaturesSection from '@/components/homepage/FeaturesSection';
import HowItWorksSection from '@/components/homepage/HowItWorksSection';
import TestimonialsSection from '@/components/homepage/TestimonialsSection';
import HomepageFooter from '@/components/homepage/HomepageFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HomepageNavbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialsSection />
      </main>
      <HomepageFooter />
    </div>
  );
}
