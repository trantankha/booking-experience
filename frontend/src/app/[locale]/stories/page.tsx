"use client";

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FeaturedStoryHero } from '@/features/stories/components/FeaturedStoryHero';
import { TopicsList } from '@/features/stories/components/TopicsList';
import { StoryCard } from '@/features/stories/components/StoryCard';
import { StoryHorizontalCard } from '@/features/stories/components/StoryHorizontalCard';
import { NewsletterSection } from '@/features/stories/components/NewsletterSection';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

// Mock Data (matching theme/vibe of the mockup)
const VOICES_OF_THE_CRAFT = [
    {
        id: '1',
        title: 'The Last Weaver of Silk: A Dying Art in the Modern Age',
        category: 'ARTISTRY',
        readTime: '8 MIN READ',
        imageUrl: 'https://images.unsplash.com/photo-1599302994569-6fd86e9529e2?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
        id: '2',
        title: 'Carving History in Stone: The Master Masons of the Valley',
        category: 'LEGACY',
        readTime: '12 MIN READ',
        imageUrl: 'https://images.unsplash.com/photo-1635693501070-6234bd432c18?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
        id: '3',
        title: 'Whispers of the Loom: Decoding Tribal Patterns',
        category: 'TECHNIQUE',
        readTime: '6 MIN READ',
        imageUrl: 'https://images.unsplash.com/photo-1606681246653-74521ac452f4?q=80&w=678&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
];

const ANCESTRAL_FLAVORS = [
    {
        id: '4',
        title: 'The Secret Seven Spices: A Family Heirloom',
        category: 'CULINARY JOURNEY',
        excerpt: '"For three centuries, the precise blend of the Malai spices has never been written down—only whispered from mother to daughter."',
        imageUrl: 'https://images.unsplash.com/photo-1581600140682-d4e68c8cde32?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
        id: '5',
        title: 'From Earth to Embers: The Clay Pot Chronicles',
        category: 'HERITAGE DINING',
        excerpt: '"Cooking with fire and earth isn\'t just a method; it\'s a connection to the very ground we walk upon."',
        imageUrl: 'https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?q=80&w=1974&auto=format&fit=crop'
    }
];

export default function StoriesPage() {
    const t = useTranslations("Stories");

    return (
        <div className="min-h-screen bg-[#181511] text-white selection:bg-orange-500 selection:text-black font-sans">
            <Header />

            <main className="max-w-8xl px-8 lg:px-14 mx-auto pt-28 md:pt-32 pb-24">

                <FeaturedStoryHero
                    title="The Spirit of the Harvest: A Night of Thousand Lanterns"
                    excerpt="As the autumn moon reaches its peak, the village of Oakhaven transforms into a sea of floating embers, carrying the whispers of an entire generation."
                    imageUrl="https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?q=80&w=2070&auto=format&fit=crop"
                    href="/stories/feature-1"
                />

                <TopicsList />

                {/* Section: Voices of the Craft */}
                <section className="mt-12 mb-32">
                    <div className="flex items-end justify-between mb-10 border-b border-white/10 pb-4">
                        <h2 className="text-3xl md:text-4xl font-bold font-serif text-white">{t("voices_of_craft")}</h2>
                        <Link href="/stories/collection/craft" className="text-orange-400 hover:text-orange-300 font-medium text-sm transition-colors mb-1">
                            {t("view_collection")} <span className="ml-1">↗</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
                        {VOICES_OF_THE_CRAFT.map((story) => (
                            <StoryCard key={story.id} {...story} />
                        ))}
                    </div>
                </section>

                {/* Section: Ancestral Flavors */}
                <section className="mb-32">
                    <div className="flex items-end justify-between mb-10 border-b border-white/10 pb-4">
                        <h2 className="text-3xl md:text-4xl font-bold font-serif text-white">{t("ancestral_flavors")}</h2>
                        <Link href="/stories/collection/culinary" className="text-orange-400 hover:text-orange-300 font-medium text-sm transition-colors mb-1">
                            {t("view_collection")} <span className="ml-1">↗</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                        {ANCESTRAL_FLAVORS.map((story) => (
                            <StoryHorizontalCard key={story.id} {...story} />
                        ))}
                    </div>
                </section>

                <NewsletterSection />

            </main>

            <Footer />
        </div>
    );
}
