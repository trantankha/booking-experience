"use client";

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AboutHero } from '@/features/about/components/AboutHero';
import { MissionSection } from '@/features/about/components/MissionSection';
import { TimelineSection } from '@/features/about/components/TimelineSection';
import { TeamSection } from '@/features/about/components/TeamSection';
import { AboutCTA } from '@/features/about/components/AboutCTA';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#181511] text-white selection:bg-orange-500 selection:text-black font-sans">
            <Header />

            <main>
                <div className="flex flex-col">
                    <AboutHero />
                    <MissionSection />
                    <TimelineSection />
                    <TeamSection />
                    <AboutCTA />
                </div>
            </main>

            <Footer />
        </div>
    );
}
