import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Coffee, Map as MapIcon, Hammer, Leaf, Landmark, List } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function ExperiencesHero() {
    const t = useTranslations("ExperiencesList");

    const CATEGORIES = [
        { id: 'all', label: t('cat_all'), icon: List, active: true },
        { id: 'culinary', label: t('cat_culinary'), icon: Coffee, active: false },
        { id: 'adventure', label: t('cat_adventure'), icon: MapIcon, active: false },
        { id: 'craft', label: t('cat_craft'), icon: Hammer, active: false },
        { id: 'nature', label: t('cat_nature'), icon: Leaf, active: false },
        { id: 'heritage', label: t('cat_heritage'), icon: Landmark, active: false },
    ];

    return (
        <section className="relative w-full flex flex-col">
            {/* Hero Image Area */}
            <div className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center pt-20">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop"
                        alt="Mountain Landscape"
                        fill
                        priority
                        className="object-cover object-center"
                    />
                    {/* Dark overlay for text readability matching Home Page */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#1a1918]"></div>
                </div>

                <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center mt-12">
                    <h1
                        className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-md"
                        style={{ fontFamily: 'var(--font-serif, serif)' }}
                        dangerouslySetInnerHTML={{ __html: t("hero_title") }}
                    />
                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light drop-shadow-md italic">
                        {t("hero_desc")}
                    </p>
                </div>
            </div>

            {/* Category Ribbon - Dark Theme */}
            <div className="w-full bg-[#1a1918] border-b border-white/5 relative z-10 -mt-1">
                <div className="max-w-7xl mx-auto px-6 py-4 overflow-x-auto scrollbar-hide">
                    <div className="flex items-center gap-2 md:gap-6 min-w-max">
                        {CATEGORIES.map((cat) => (
                            <Button
                                key={cat.id}
                                variant={cat.active ? "default" : "ghost"}
                                className={`flex items-center gap-2 rounded-full px-5 py-2 transition-colors ${cat.active
                                    ? 'bg-orange-400 hover:bg-orange-500 text-black font-semibold shadow-sm'
                                    : 'text-gray-400 hover:bg-[#1f1e1c] hover:text-white font-medium'
                                    }`}
                            >
                                <cat.icon className="w-4 h-4" />
                                <span>{cat.label}</span>
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
