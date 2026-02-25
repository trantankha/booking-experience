import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ExperiencesHero } from '@/features/experiences/components/ExperiencesHero';
import { ExperiencesList } from '@/features/experiences/components/ExperiencesList';

export default function ExperiencesPage() {
    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-orange-400 selection:text-black">
            <Header />
            <main>
                <ExperiencesHero />
                <ExperiencesList />
            </main>
            <Footer />
        </div>
    );
}
