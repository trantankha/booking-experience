import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Star, Clock } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

const MOCK_EXPERIENCES = [
    {
        id: 1,
        title: 'Sunrise Tea Ceremony',
        description: 'Start your day with mindfulness. Join a local master for a silent tea pouring ritual overlooking ...',
        duration: '2.5 Hours',
        category: 'Cultural',
        price: 85,
        rating: 4.9,
        reviews: 128,
        image: 'https://images.unsplash.com/photo-1576092762791-dd9e2220abd1?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 2,
        title: 'Ancient Village Walk',
        description: 'Trek through centuries-old pathways, visit hidden shrines, and learn the history of the original ...',
        duration: '4 Hours',
        category: 'Adventure',
        price: 50,
        rating: 4.8,
        reviews: 85,
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2076&auto=format&fit=crop'
    },
    {
        id: 3,
        title: 'Master Pottery Workshop',
        description: 'Get your hands dirty with a master potter. Create your own ceramic keepsake using traditional local ...',
        duration: '3 Hours',
        category: 'Workshop',
        price: 120,
        rating: 5.0,
        reviews: 42,
        image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=2070&auto=format&fit=crop'
    }
];

export function ExperiencesSection() {
    const t = useTranslations("Home");

    return (
        <section className="bg-[#1a1918] py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-xl">
                        <h3 className="text-orange-400 font-bold tracking-wider text-sm uppercase mb-3">{t("curated")}</h3>
                        <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-serif, serif)' }}>{t("handpicked")}</h2>
                        <p className="text-gray-400 text-lg">
                            {t("handpicked_desc")}
                        </p>
                    </div>
                    <Link href="/experiences" className="text-orange-400 font-semibold flex items-center gap-2 hover:text-orange-300 transition-colors whitespace-nowrap">
                        {t("view_all_exp")} <span aria-hidden="true">&rarr;</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {MOCK_EXPERIENCES.map((exp) => (
                        <div key={exp.id} className="group bg-[#1f1e1c] rounded-lg overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-300 hover:-translate-y-1">
                            <div className="relative h-64 overflow-hidden">
                                <Image
                                    src={exp.image}
                                    alt={exp.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />

                                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded flex items-center gap-1.5 border border-white/10">
                                    <Star className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                                    <span className="text-white font-medium text-xs">{exp.rating} <span className="text-gray-400">({exp.reviews})</span></span>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center gap-3 text-orange-400 text-xs font-bold uppercase tracking-wider mb-3">
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="w-3.5 h-3.5" />
                                        <span>{exp.duration}</span>
                                    </div>
                                    <span className="w-1 h-1 rounded-full bg-orange-400/50"></span>
                                    <span>{exp.category}</span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 font-serif" style={{ fontFamily: 'var(--font-serif, serif)' }}>{exp.title}</h3>
                                <p className="text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed">
                                    {exp.description}
                                </p>

                                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                    <div>
                                        <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{t("starting_from")}</p>
                                        <p className="text-white font-bold text-lg">${exp.price} <span className="text-gray-500 font-normal text-sm">{t("per_person")}</span></p>
                                    </div>
                                    <Button className="bg-[#1a1918] hover:bg-orange-400 hover:text-black text-orange-400 border border-orange-400/30 transition-colors font-semibold">
                                        {t("book_now")}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
