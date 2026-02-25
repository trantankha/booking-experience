"use client";

import { use } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { DetailHeader } from '@/features/experiences/components/detail/DetailHeader';
import { DetailGallery } from '@/features/experiences/components/detail/DetailGallery';
import { StoryAndHighlights } from '@/features/experiences/components/detail/StoryAndHighlights';
import { ItineraryTimeline } from '@/features/experiences/components/detail/ItineraryTimeline';
import { BookingWidget } from '@/features/experiences/components/detail/BookingWidget';
import { TravelerMoments } from '@/features/experiences/components/detail/TravelerMoments';
import { getMockExperienceDetails } from '@/features/experiences/data/mockExperienceDetails';
import { notFound } from 'next/navigation';

export default function ExperienceDetailPage(props: { params: Promise<{ locale: string, id: string }> }) {
    const params = use(props.params);

    // Ensure we have an ID
    if (!params.id) {
        notFound();
    }

    // Fetch the enriched mock data based on ID
    const details = getMockExperienceDetails(params.id);

    // Mock basic experience data that would normally come from the backend's main experience table
    // In a real app, you'd fetch both or the backend would return a deeply nested object.
    const baseInfo = {
        title: "Authentic Village Trek: The Hidden Valley Route",
        location: "Kathmandu Valley, Nepal",
        rating: 4.9,
        reviewsCount: 124,
        price: 120
    };

    return (
        <div className="min-h-screen bg-[#181511] text-white selection:bg-orange-500 selection:text-black font-sans">
            <Header />

            <main className="max-w-8xl px-8 lg:px-14 mx-auto pt-28 md:pt-32 pb-10">

                {/* Top Section: Header & Gallery */}
                <DetailHeader
                    title={baseInfo.title}
                    location={baseInfo.location}
                    rating={baseInfo.rating}
                    reviewsCount={baseInfo.reviewsCount}
                />
                <DetailGallery images={details.gallery} />

                {/* Middle Layout: Core Info (Left) + Booking Widget (Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

                    {/* Left Column (Main Content) */}
                    <div className="lg:col-span-2 flex flex-col">
                        <StoryAndHighlights
                            story={details.story}
                            highlights={details.highlights}
                        />
                        <ItineraryTimeline
                            itinerary={details.itinerary}
                        />
                    </div>

                    {/* Right Column (Sticky Sidebar) */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-32">
                            <BookingWidget basePrice={baseInfo.price} />
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Moments */}
                <TravelerMoments moments={details.moments} />

            </main>

            <Footer />
        </div>
    );
}
