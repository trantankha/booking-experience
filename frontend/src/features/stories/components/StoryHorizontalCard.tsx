import Image from 'next/image';
import { Link } from '@/i18n/routing';

interface StoryHorizontalCardProps {
    id: string;
    title: string;
    category: string;
    excerpt: string;
    imageUrl: string;
}

export function StoryHorizontalCard({ id, title, category, excerpt, imageUrl }: StoryHorizontalCardProps) {
    return (
        <Link href={`/stories/${id}`} className="group block focus:outline-none focus:ring-2 focus:ring-orange-400 rounded-2xl h-full">
            <div className="flex flex-col md:flex-row gap-6 lg:gap-8 h-full bg-transparent transition-all duration-300 transform group-hover:-translate-y-1">
                {/* Image Section */}
                <div className="relative aspect-square md:w-5/12 overflow-hidden rounded-2xl shadow-md shrink-0">
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none"></div>
                </div>

                {/* Content Section */}
                <div className="flex flex-col justify-center flex-1 py-2">
                    <p className="text-xs text-orange-500 uppercase tracking-widest font-bold mb-3">
                        {category}
                    </p>

                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 line-clamp-2 leading-snug group-hover:text-orange-400 transition-colors" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                        {title}
                    </h3>

                    <p className="text-gray-400 italic mb-6 line-clamp-3 leading-relaxed border-l-2 border-orange-500/30 pl-4">
                        {excerpt}
                    </p>

                    <span className="inline-flex font-bold text-white border-b-2 border-orange-500 group-hover:text-orange-400 pb-1 w-fit transition-colors">
                        Read Story
                    </span>
                </div>
            </div>
        </Link>
    );
}
