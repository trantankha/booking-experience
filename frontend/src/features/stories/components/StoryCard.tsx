import Image from 'next/image';
import { Link } from '@/i18n/routing';

interface StoryCardProps {
    id: string;
    title: string;
    category: string;
    readTime: string;
    imageUrl: string;
}

export function StoryCard({ id, title, category, readTime, imageUrl }: StoryCardProps) {
    return (
        <Link href={`/stories/${id}`} className="group block focus:outline-none focus:ring-2 focus:ring-orange-400 rounded-xl h-full">
            <div className="flex flex-col h-full bg-transparent transition-all duration-300 transform group-hover:-translate-y-1">
                {/* Image Section */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl mb-5 shadow-md">
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none"></div>
                </div>

                {/* Content Section */}
                <div className="flex flex-col flex-1 px-1">
                    <p className="text-xs text-orange-500 uppercase tracking-widest font-bold mb-3 flex items-center gap-2">
                        {category} <span className="w-1 h-1 bg-gray-600 rounded-full"></span> {readTime}
                    </p>

                    <h3 className="text-2xl font-bold text-white line-clamp-3 font-serif leading-snug group-hover:text-orange-400 transition-colors" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                        {title}
                    </h3>
                </div>
            </div>
        </Link>
    );
}
