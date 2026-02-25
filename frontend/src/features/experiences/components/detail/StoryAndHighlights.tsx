import { Highlight } from '../../data/mockExperienceDetails';
import { Map, Utensils, Castle, Users } from 'lucide-react';
import { useTranslations } from 'next-intl';

// A simple map to convert string names to Lucide icons
const iconMap: Record<string, any> = {
    'ScenicTrail': Map,
    'FarmLunch': Utensils,
    'CulturalDive': Castle,
    'SmallGroup': Users
};

interface StoryAndHighlightsProps {
    story: string[];
    highlights: Highlight[];
}

export function StoryAndHighlights({ story, highlights }: StoryAndHighlightsProps) {
    const t = useTranslations("ExperienceDetail");

    return (
        <section className="mb-20">
            {/* The Story */}
            <div className="mb-16">
                <div className="flex items-center mb-6">
                    <div className="w-1.5 h-8 bg-orange-500 mr-4 rounded-full"></div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                        {t("story_section")}
                    </h2>
                </div>

                <div className="space-y-6 text-gray-300 font-light leading-relaxed">
                    {story.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>
            </div>

            {/* Experience Highlights */}
            <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-8" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                    {t("highlights")}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {highlights.map((highlight, index) => {
                        const IconComponent = iconMap[highlight.icon_name] || Map; // fallback icon

                        return (
                            <div
                                key={index}
                                className="bg-[#1C1916] border border-white/5 rounded-2xl p-6 flex flex-col sm:flex-row gap-5 items-start transition-all hover:bg-[#24211D] hover:border-orange-500/20"
                            >
                                <div className="bg-[#2A241D] w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                                    <IconComponent className="w-6 h-6 text-orange-400" />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-white mb-2">{highlight.title}</h3>
                                    <p className="text-sm text-gray-400 font-light leading-relaxed">
                                        {highlight.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
