"use client";

import { use } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Check } from "lucide-react";
import Image from "next/image";

// Booking Components
import { BookingConfirmedCard } from "@/features/bookings/components/BookingConfirmedCard";
import { NextStepsList } from "@/features/bookings/components/NextStepsList";
import { ShareExcitementCard } from "@/features/bookings/components/ShareExcitementCard";
import { NeedHelpCard } from "@/features/bookings/components/NeedHelpCard";
import { Globe } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Mock Data
const mockBooking = {
    id: "#TRV-882910",
    title: "Sunset Zen Meditation & Tea",
    thumbnail: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop",
    dateStr: "Oct 24, 2023",
    timeStr: "5:00 PM",
    location: "Kennin-ji Temple,\nKyoto",
    guestsCount: 2,
};

const mockStories = [
    {
        id: 1,
        title: "Finding Stillness: The Hidden Gardens of Northern Kyoto",
        image: "https://images.unsplash.com/photo-1601625463688-648b26f595b1?q=80&w=2069&auto=format&fit=crop",
        readTime: "5 min read",
        author: "Local Guide",
    },
    {
        id: 2,
        title: "A Night in Gion: Etiquette and Secret Tea Houses",
        image: "https://images.unsplash.com/photo-1542931287-023b922fa89b?q=80&w=1974&auto=format&fit=crop",
        readTime: "8 min read",
        author: "Culture Expert",
    },
    {
        id: 3,
        title: "The Master's Whisk: The 500 Year History of Matcha",
        image: "https://images.unsplash.com/photo-1582787895088-34448512dd44?q=80&w=1934&auto=format&fit=crop",
        readTime: "12 min read",
        author: "Tea Master",
    },
];

export default function BookingConfirmationPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
    const { locale } = use(params);
    const t = useTranslations("BookingConfirmation");

    return (
        <div className="min-h-screen bg-[#181511] text-white selection:bg-orange-500 selection:text-black font-sans relative">
            {/* Top Navigation Bar */}
            <Header />

            <main className="container mx-auto max-w-7xl px-4 md:px-6 pt-32">
                {/* Success Header */}
                <div className="flex flex-col items-center text-center justify-center max-w-2xl mx-auto mb-16">
                    <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mb-6 text-orange-500 ring-1 ring-orange-500/30">
                        <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-[#181511]">
                            <Check className="w-6 h-6 stroke-[3]" />
                        </div>
                    </div>
                    <h1 className="text-3xl md:text-[40px] font-bold text-white mb-4 tracking-tight">{t("thank_you")}</h1>
                    <p className="text-zinc-400 text-lg leading-relaxed max-w-xl mx-auto">
                        {t("subtitle", { location: "Kyoto" })}
                    </p>
                </div>

                {/* Main Content Grid */}
                <div className="flex flex-col lg:flex-row gap-8 mb-20">
                    {/* Left Column */}
                    <div className="flex-1 flex flex-col gap-6">
                        <BookingConfirmedCard booking={mockBooking} />
                        <NextStepsList hostName="Haruki" />
                    </div>

                    {/* Right Column */}
                    <div className="w-full lg:w-[380px] shrink-0 flex flex-col gap-6">
                        <ShareExcitementCard />
                        <NeedHelpCard />
                    </div>
                </div>

                <div className="h-px bg-white/10 w-full mb-16" />

                {/* Recommended Stories */}
                <div className="mb-20">
                    <div className="flex justify-between items-end mb-8">
                        <h2 className="text-2xl font-bold text-white">{t("recommended_stories")}</h2>
                        <Link href={`/${locale}/stories`} className="text-sm font-bold text-orange-400 hover:text-orange-500 flex items-center gap-1 transition-colors">
                            {t("view_all_stories")} →
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {mockStories.map(story => (
                            <div key={story.id} className="group cursor-pointer">
                                <div className="relative h-48 rounded-2xl overflow-hidden mb-4 bg-[#1C1917] border border-white/5">
                                    <Image
                                        src={story.image}
                                        alt={story.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <h3 className="font-bold text-white mb-2 leading-snug group-hover:text-orange-400 transition-colors">
                                    {story.title}
                                </h3>
                                <p className="text-xs text-zinc-500 font-medium">{story.readTime} • {story.author}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* Footer Minimal */}
            <Footer />
        </div>
    );
}
