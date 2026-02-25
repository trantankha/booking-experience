"use client";

import { useState, use } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckoutForm } from "@/features/checkout/components/CheckoutForm";
import { OrderSummaryCard } from "@/features/checkout/components/OrderSummaryCard";
import type { CheckoutFormData, CheckoutSummary } from "@/features/checkout/types/checkout.types";
import { Map } from "lucide-react";
import { Header } from "@/components/layout/Header";

export default function CheckoutPage({ params }: { params: Promise<{ locale: string; bookingId: string }> }) {
    const { locale, bookingId } = use(params);
    const t = useTranslations("Checkout");
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Mock Data for the selected experience
    const mockExperience = {
        title: "Artisan Tuscan Cooking Class & Wine Tasting",
        thumbnail: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80",
        rating: 4.9,
        reviewsCount: 128,
        dateStr: "Wednesday, Oct 25, 2023",
        timeStr: "10:00 AM — 2:00 PM (4 hours)",
        location: "Piazza della Signoria, Florence",
        guestsCount: 2,
    };

    const mockSummary: CheckoutSummary = {
        subtotal: 290.0,
        serviceFee: 12.5,
        taxes: 30.25,
        total: 332.75,
    };

    const handleSubmit = async (data: CheckoutFormData) => {
        setIsSubmitting(true);
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            console.log("Checkout Data:", data);
            alert(`Payment of $${mockSummary.total} Processing! (Check console for payload)`);
            // Add success routing logic here eventually
            // router.push(`/${locale}/bookings/${bookingId}/confirmed`);
        } catch (error) {
            console.error(error);
            alert("Failed to process payment");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#181511] text-white selection:bg-orange-500 selection:text-black font-sans pb-20">
            {/* Top Navigation Bar */}
            <Header variant="checkout" />

            <div className="container mx-auto max-w-6xl px-4 md:px-6">
                {/* Breadcrumb & Title Section */}
                <div className="mb-10 max-w-2xl">
                    <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">
                        <Link href={`/${locale}`} className="hover:text-orange-400 transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-white">{t("title")}</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">{t("title")}</h1>
                    <p className="text-zinc-400 text-lg">{t("subtitle")}</p>
                </div>

                {/* Main Layout Grid */}
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                    {/* Left Column: Forms */}
                    <div className="flex-1 w-full order-2 lg:order-1">
                        <CheckoutForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:w-[420px] shrink-0 order-1 lg:order-2">
                        <div className="sticky top-24">
                            <OrderSummaryCard
                                experience={mockExperience}
                                summary={mockSummary}
                                isSubmitting={isSubmitting}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
