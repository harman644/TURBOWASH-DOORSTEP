import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { GallerySection } from './components/GallerySection';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { BookingSection } from './components/BookingSection';
import { LocationSection } from './components/LocationSection';
import { InstagramSection } from './components/InstagramSection';
import { Footer } from './components/Footer';
import { SERVICES } from './data/detailingData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  const handleSelectServiceFromCard = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-white">
        <Navbar />
        <main>
          <Hero />
          <ServicesSection onSelectService={handleSelectServiceFromCard} />
          <WhyChooseSection />
          <GallerySection />
          <AboutSection />
          <ProcessSection />
          <BookingSection
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
          <LocationSection />
          <InstagramSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
