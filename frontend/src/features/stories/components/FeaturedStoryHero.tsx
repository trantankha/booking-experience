import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface FeaturedStoryHeroProps {
    title: string;
    excerpt: string;
    imageUrl: string;
    href: string;
    category?: string;
}

export function FeaturedStoryHero({ title, excerpt, imageUrl, href, category }: FeaturedStoryHeroProps) {
    const t = useTranslations("Stories");
    const displayCategory = category || t("featured_story");

    return (
        <div className="relative w-full h-[60vh] min-h-[500px] flex rounded-2xl overflow-hidden shadow-xl mb-12 group">
            {/* Background Image Area */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={imageUrl}
                    alt={title}
                    fill
                    priority
                    className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181511] via-[#181511]/60 to-transparent lg:bg-gradient-to-r lg:from-[#181511]/90 lg:via-[#181511]/50 lg:to-transparent"></div>
            </div>

            {/* Content Area */}
            <div className="relative z-10 w-full flex flex-col justify-end lg:justify-center p-8 lg:p-16 max-w-3xl">
                <div className="inline-block px-3 py-1 mb-6 bg-orange-500 text-black text-xs font-bold uppercase tracking-widest rounded-full self-start">
                    {displayCategory}
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                    {title}
                </h1>

                <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl font-light drop-shadow-md leading-relaxed">
                    {excerpt}
                </p>

                <Link href={href} className="inline-flex items-center text-orange-400 font-bold hover:text-orange-300 transition-colors group/link w-fit">
                    {t("read_feature")}
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover/link:translate-x-1" />
                </Link>
            </div>
        </div>
    );
}
