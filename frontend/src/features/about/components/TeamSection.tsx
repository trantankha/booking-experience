import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { Award, GraduationCap, MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function TeamSection() {
    const t = useTranslations("About");

    const TEAM_MEMBERS = [
        {
            id: '1',
            name: 'Ananya Sharma',
            role: t('master_historian'),
            description: t('team_desc1'),
            tags: t('team_tag1'),
            icon: GraduationCap,
            imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop'
        },
        {
            id: '2',
            name: 'Arjun Karki',
            role: t('master_artisan'),
            description: t('team_desc2'),
            tags: t('team_tag2'),
            icon: Award,
            imageUrl: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=1989&auto=format&fit=crop'
        },
        {
            id: '3',
            name: 'Priya Thapa',
            role: t('trekking_lead'),
            description: t('team_desc3'),
            tags: t('team_tag3'),
            icon: MapPin,
            imageUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=2070&auto=format&fit=crop'
        }
    ];

    return (
        <section className="mb-32 max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-6 gap-6">
                <div className="max-w-2xl">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                        {t("meet_experts")}
                    </h2>
                    <p className="text-gray-400 text-lg font-light leading-relaxed">
                        {t("meet_experts_desc")}
                    </p>
                </div>

                <Link href="/experts" className="text-orange-400 hover:text-orange-300 font-bold text-sm tracking-wide flex items-center shrink-0 transition-colors">
                    {t("view_experts")} <span className="ml-2 text-lg leading-none">→</span>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {TEAM_MEMBERS.map((member) => {
                    const TagIcon = member.icon;
                    return (
                        <div key={member.id} className="bg-[#1A1816] rounded-2xl overflow-hidden border border-white/5 shadow-lg flex flex-col group">
                            {/* Image Section */}
                            <div className="relative aspect-square w-full">
                                <Image
                                    src={member.imageUrl}
                                    alt={member.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {/* Role Badge overlaying image */}
                                <div className="absolute bottom-4 left-4 bg-orange-500 text-black text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded shadow-lg">
                                    {member.role}
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                                    {member.name}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                                    {member.description}
                                </p>

                                {/* Bottom Tag */}
                                <div className="flex items-center gap-2 text-xs font-medium text-orange-400/80 pt-4 border-t border-white/5">
                                    <TagIcon className="w-4 h-4" />
                                    {member.tags}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
