import { TrendingUp, Handshake, Award, Globe2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function TimelineSection() {
    const t = useTranslations("About");

    const TIMELINE_STEPS = [
        {
            year: t('t_year1'),
            title: t('t_title1'),
            description: t('t_desc1'),
            icon: TrendingUp
        },
        {
            year: t('t_year2'),
            title: t('t_title2'),
            description: t('t_desc2'),
            icon: Handshake
        },
        {
            year: t('t_year3'),
            title: t('t_title3'),
            description: t('t_desc3'),
            icon: Award
        },
        {
            year: t('t_year4'),
            title: t('t_title4'),
            description: t('t_desc4'),
            icon: Globe2
        }
    ];

    return (
        <section className="py-24 max-w-7xl mx-auto px-6 lg:px-10 border-t border-b border-white/5 mb-32 bg-[#1A1816]/50">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-20" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                {t("timeline_title")}
            </h2>

            <div className="relative">
                {/* Horizontal Line connector (hidden on mobile, visible on lg screens) */}
                <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-px bg-white/10 z-0"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
                    {TIMELINE_STEPS.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <div key={index} className="flex flex-col items-center text-center group">
                                {/* Icon Circle */}
                                <div className="w-14 h-14 rounded-full bg-[#181511] border-2 border-orange-500/50 flex items-center justify-center mb-6 shadow-lg shadow-orange-500/10 group-hover:border-orange-400 group-hover:scale-110 transition-all duration-300">
                                    <Icon className="w-6 h-6 text-orange-500" />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-white mb-2">{step.year}</h3>
                                <h4 className="text-sm font-semibold text-orange-400 mb-3 uppercase tracking-wide">{step.title}</h4>
                                <p className="text-sm text-gray-400 font-light leading-relaxed max-w-[250px]">
                                    {step.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
