"use client";

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { Heart, Clock, Star } from 'lucide-react';
import type { Experience } from '../types/experience.types';

interface ExperienceCardProps {
    experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
    // Use translations or fallbacks
    const translation = experience.translations?.[0];
    const title = translation?.title || 'Untitled Experience';
    const shortDesc = translation?.short_description || 'Explore the hidden gems with our local experts.';

    // Use real data if available, otherwise mock data matching the design
    const rating = experience.rating || (4.5 + Math.random() * 0.5).toFixed(1);
    const price = experience.base_price || Math.floor(Math.random() * 100) + 30;
    const hours = experience.duration_minutes ? Math.round(experience.duration_minutes / 60) : Math.floor(Math.random() * 4) + 2;

    // Try to use true images if available, else a realistic placeholder
    const imageUrl = experience.images?.[0]?.url || 'https://images.unsplash.com/photo-1576092762791-dd9e2220abd1?q=80&w=2070&auto=format&fit=crop';

    return (
        <Link href={`/experiences/${experience.id || '1'}`} className="group block h-full focus:outline-none focus:ring-2 focus:ring-orange-400 rounded-lg">
            <div className="flex flex-col h-full bg-[#1f1e1c] rounded-lg overflow-hidden border border-white/5 shadow-sm hover:border-white/20 transition-all duration-300 hover:-translate-y-1">

                {/* Image Section */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1a1918]">
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <button
                        className="absolute top-3 right-3 p-2 bg-black/60 backdrop-blur-sm rounded-full text-white hover:text-orange-400 transition-colors z-10 focus:outline-none border border-white/10"
                        onClick={(e) => { e.preventDefault(); /* Handle favorite */ }}
                        aria-label="Add to favorites"
                    >
                        <Heart className="w-4 h-4" />
                    </button>
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="text-xl font-bold text-white line-clamp-2 font-serif leading-snug group-hover:text-orange-400 transition-colors" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                            {title}
                        </h3>
                        <div className="flex items-center gap-1 text-orange-400 font-bold text-sm shrink-0 pt-1">
                            <Star className="w-3.5 h-3.5 fill-current" />
                            <span>{rating}</span>
                        </div>
                    </div>

                    <p className="text-sm text-gray-400 line-clamp-2 mb-6 flex-1 leading-relaxed">
                        {shortDesc}
                    </p>

                    <div className="flex items-end justify-between pt-4 border-t border-white/10">
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1 font-medium">Starts From</p>
                            <p className="text-white font-bold text-lg leading-none">${price}</p>
                        </div>
                        <div className="text-sm text-gray-400 flex items-center gap-1.5 font-medium">
                            <Clock className="w-4 h-4" />
                            {hours} hours
                        </div>
                    </div>
                </div>

            </div>
        </Link>
    );
}
