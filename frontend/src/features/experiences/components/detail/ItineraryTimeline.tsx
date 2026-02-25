import { ItineraryStep } from '../../data/mockExperienceDetails';
import { useTranslations } from 'next-intl';

interface ItineraryTimelineProps {
    itinerary: ItineraryStep[];
}

export function ItineraryTimeline({ itinerary }: ItineraryTimelineProps) {
    const t = useTranslations("ExperienceDetail");

    return (
        <section className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-10" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                {t("itinerary_section")}
            </h2>

            <div className="relative border-l border-white/10 ml-4 md:ml-6 space-y-12 pb-4">
                {itinerary.map((step, index) => (
                    <div key={index} className="relative pl-8 md:pl-12">
                        {/* Timeline Node */}
                        <div className="absolute top-1 -left-[9px] w-4 h-4 rounded-full bg-[#181511] border-2 border-orange-500"></div>

                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 mb-2">
                            <span className="text-sm font-bold text-orange-400 tracking-wider shrink-0 w-24">
                                {step.time}
                            </span>
                            <h3 className="text-xl font-bold text-white">
                                {step.title}
                            </h3>
                        </div>

                        <div className="sm:ml-[118px]">
                            <p className="text-gray-400 font-light leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    </div>
                ))}

                {/* Fading gradient at the bottom to transition out the line */}
                <div className="absolute bottom-0 left-[-1px] w-[2px] h-16 bg-gradient-to-b from-white/10 to-transparent"></div>
            </div>
        </section>
    );
}
