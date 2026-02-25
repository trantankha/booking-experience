import { Link } from '@/i18n/routing';
import { ChevronRight, MapPin, Star } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface DetailHeaderProps {
    title: string;
    location: string;
    rating: number;
    reviewsCount: number;
}

export function DetailHeader({ title, location, rating, reviewsCount }: DetailHeaderProps) {
    const tNav = useTranslations("Navigation");
    const tDetail = useTranslations("ExperienceDetail");

    return (
        <div className="mb-8">
            {/* Breadcrumbs */}
            <nav className="flex items-center text-sm text-gray-400 font-light mb-6">
                <Link href="/" className="hover:text-orange-500 transition-colors">Home</Link>
                <ChevronRight className="w-4 h-4 mx-2 text-gray-600" />
                <Link href="/experiences" className="hover:text-orange-500 transition-colors">{tNav("experiences")}</Link>
                <ChevronRight className="w-4 h-4 mx-2 text-gray-600" />
                <span className="text-gray-200 truncate max-w-[200px] md:max-w-none">{title}</span>
            </nav>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 italic leading-tight" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                {title}
            </h1>

            {/* Location & Rating */}
            <div className="flex flex-wrap items-center gap-4 text-sm font-light text-gray-300">
                <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1 text-orange-500" />
                    {location}
                </div>

                <span className="text-gray-600">•</span>

                <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 text-orange-500 fill-orange-500" />
                    <span className="font-bold text-white mr-1">{rating.toFixed(1)}</span>
                    <span className="text-gray-400">({reviewsCount} {tDetail("reviews")})</span>
                </div>
            </div>
        </div>
    );
}
