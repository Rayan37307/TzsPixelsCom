import { useCallback, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LegalModal } from './components/LegalModal';
import { ProblemWorkServices } from './components/ProblemWorkServices';
import { ProcessPromisesPricing } from './components/ProcessPromisesPricing';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [activeBrandSlug, setActiveBrandSlug] = useState<string | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const handleBookReview = useCallback((serviceOption?: string) => {
    if (serviceOption) {
      setSelectedService(serviceOption);
    }
    const target = document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      document.getElementById('growth-review-name')?.focus({ preventScroll: true });
    }, 350);
  }, []);

  const handleSelectBrand = useCallback((slug: string) => {
    setActiveBrandSlug(slug);
    const workCard = document.getElementById(`work-${slug}`);
    workCard?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-light-lime-container focus:text-light-on-lime-container focus:px-4 focus:py-2 focus:font-label focus:text-label-lg"
      >
        Skip to content
      </a>

      <Header onBookReview={() => handleBookReview()} />

      <main id="main-content" className="flex-1">
        <HeroSection
          activeBrandSlug={activeBrandSlug}
          onSelectBrand={handleSelectBrand}
          onBookReview={() => handleBookReview()}
        />

        <ProblemWorkServices
          activeBrandSlug={activeBrandSlug}
          onSelectService={setSelectedService}
          onBookReview={handleBookReview}
        />

        <ProcessPromisesPricing onBookReview={handleBookReview} />

        <FaqSection />

        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          onOpenPrivacy={() => setLegalDoc('privacy')}
        />
      </main>

      <Footer
        onBookReview={() => handleBookReview()}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
