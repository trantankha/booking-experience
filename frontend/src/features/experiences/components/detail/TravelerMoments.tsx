import Image from 'next/image';
import { useTranslations } from 'next-intl';

interface Moment {
    imageUrl: string;
    username: string;
}

interface TravelerMomentsProps {
    moments: Moment[];
}

export function TravelerMoments({ moments }: TravelerMomentsProps) {
    const t = useTranslations("ExperienceDetail");

    return (
        <section className="mt-24 mb-32 border-t border-white/5 pt-20">
            <div className="flex items-center justify-between mb-10">
                <h2 className="text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                    {t("moments_section")}
                </h2>
                <span className="font-bold text-orange-500 tracking-wider">
                    #VillageTrek
                </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {moments.map((moment, index) => (
                    <div key={index} className="relative aspect-square w-full rounded-2xl overflow-hidden group">
                        <Image
                            src={moment.imageUrl}
                            alt={`Traveler moment by ${moment.username}`}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {/* Gradient overlay for text readability at bottom */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>

                        <div className="absolute bottom-4 left-4">
                            <span className="text-white text-xs font-bold tracking-wide">
                                {moment.username}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
