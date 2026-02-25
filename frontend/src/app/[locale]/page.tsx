import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/features/home/components/HeroSection';
import { ExperiencesSection } from '@/features/home/components/ExperiencesSection';
import { PhilosophySection } from '@/features/home/components/PhilosophySection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-orange-400 selection:text-black">
      <Header />
      <main>
        <HeroSection />
        <ExperiencesSection />
        <PhilosophySection />
      </main>
      <Footer />
    </div>
  );
}
