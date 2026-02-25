import { ExperienceCard } from './ExperienceCard';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Experience } from '../types/experience.types';
import { useTranslations } from 'next-intl';

// Mock generation for the grid
const generateMocks = (count: number): Experience[] => {
    return Array.from({ length: count }).map((_, i) => ({
        id: i + 1,
        title: `Mock Experience ${i + 1}`,
        translations: [{
            lang_code: 'en',
            title: i % 2 === 0 ? `Ancient Indigo Pottery Masterclass ${i}` : `Midnight Market Tasting Trail ${i}`,
            description: '',
            short_description: i % 2 === 0
                ? 'Learn from 5th generation ceramicists in their hidden studio.'
                : 'Discover the city\'s best-kept culinary secrets as the sun goes down.',
        }],
        base_price: Math.floor(Math.random() * 100) + 50,
        duration_minutes: (Math.floor(Math.random() * 4) + 2) * 60,
        rating: (4.5 + Math.random() * 0.5).toFixed(1) as any,
        images: [{ url: `https://images.unsplash.com/photo-${1500000000000 + i}?q=80&w=600&auto=format&fit=crop` } as any],
        is_active: true,
    } as unknown as Experience));
};

const MOCK_DATA = generateMocks(8);
MOCK_DATA[0].images = [{ url: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=2070&auto=format&fit=crop" }];
MOCK_DATA[1].images = [{ url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop" }];
MOCK_DATA[2].images = [{ url: "https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=2070&auto=format&fit=crop" }];
MOCK_DATA[3].images = [{ url: "https://images.unsplash.com/photo-1496310646944-3203203f09bb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }];
MOCK_DATA[4].images = [{ url: "https://images.unsplash.com/photo-1528195135899-cf5d190bb3a1?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }];
MOCK_DATA[5].images = [{ url: "https://images.unsplash.com/photo-1587233606800-1302fdd0a433?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }];
MOCK_DATA[6].images = [{ url: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=2073&auto=format&fit=crop" }];
MOCK_DATA[7].images = [{ url: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2074&auto=format&fit=crop" }];


export function ExperiencesList() {
    const t = useTranslations("ExperiencesList");

    return (
        <section className="bg-[#1a1918] py-16 px-6">
            <div className="max-w-7xl mx-auto">

                <div> {/* New container block for Header & Sort and Grid */}
                    {/* Header & Sort */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-serif, serif)' }}>{t("curated_title")}</h2>
                            <p className="text-gray-400">{t("curated_desc")}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-gray-400 text-sm">{t("sort_by")}</span>
                            <button className="flex items-center gap-2 bg-[#1f1e1c] border border-white/10 px-4 py-2 rounded-md text-white hover:border-white/20 transition-colors focus:outline-none">
                                <span className="font-medium text-sm">{t("sort_recommended")}</span>
                                <ChevronDown className="w-4 h-4 text-gray-400" />
                            </button>
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {MOCK_DATA.map((exp) => (
                            <ExperienceCard key={exp.id} experience={exp} />
                        ))}
                    </div>
                </div>

                {/* Load More & Pagination */}
                <div className="flex flex-col items-center gap-8">
                    <Button variant="outline" className="bg-transparent border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-black font-semibold px-8 py-6 rounded-md transition-all duration-300">
                        {t("load_more")}
                    </Button>

                    <div className="flex items-center gap-2 text-sm">
                        <button className="p-2 text-gray-500 hover:text-white transition-colors" disabled>
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-md bg-orange-400 text-black font-bold">1</button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-md text-gray-400 hover:bg-[#1f1e1c] hover:text-white transition-colors">2</button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-md text-gray-400 hover:bg-[#1f1e1c] hover:text-white transition-colors">3</button>
                        <span className="w-10 h-10 flex items-center justify-center text-gray-500">...</span>
                        <button className="w-10 h-10 flex items-center justify-center rounded-md text-gray-400 hover:bg-[#1f1e1c] hover:text-white transition-colors">12</button>
                        <button className="p-2 text-gray-400 hover:text-white transition-colors">
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}
