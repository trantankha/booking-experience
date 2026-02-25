"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Calendar, Clock, Users, Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CheckoutSummary } from "../types/checkout.types";

interface ExperienceDetails {
    title: string;
    thumbnail: string;
    rating: number;
    reviewsCount: number;
    dateStr: string;
    timeStr: string;
    location: string;
    guestsCount: number;
}

interface OrderSummaryCardProps {
    experience: ExperienceDetails;
    summary: CheckoutSummary;
    formId?: string; // ID of the checkout form to trigger submission
    isSubmitting?: boolean;
}

export function OrderSummaryCard({ experience, summary, formId = "checkout-form", isSubmitting }: OrderSummaryCardProps) {
    const t = useTranslations("Checkout");

    return (
        <div className="bg-[#1C1917] rounded-2xl p-6 shadow-sm border border-white/5 flex flex-col h-full lg:sticky lg:top-8">
            {/* Experience Header */}
            <div className="flex gap-4 mb-6">
                <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 border border-white/10">
                    <Image
                        src={experience.thumbnail}
                        alt={experience.title}
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="flex flex-col justify-center">
                    <div className="text-[10px] font-bold tracking-wider text-orange-400 uppercase mb-1 bg-orange-500/10 inline-block px-2 py-0.5 rounded w-max">Highly Rated</div>
                    <h3 className="text-sm font-bold text-white leading-snug mb-1">{experience.title}</h3>
                    <div className="flex items-center gap-1 text-xs text-zinc-400">
                        <Star className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                        <span className="font-medium text-white">{experience.rating}</span>
                        <span>({experience.reviewsCount} reviews)</span>
                    </div>
                </div>
            </div>

            <div className="space-y-4 mb-8">
                <div className="flex gap-3 text-sm text-zinc-400">
                    <Calendar className="w-5 h-5 text-zinc-500 shrink-0" />
                    <div>
                        <p className="font-semibold text-white">{experience.dateStr}</p>
                        <p className="text-xs text-zinc-500">Flexible rescheduling available</p>
                    </div>
                </div>

                <div className="flex gap-3 text-sm text-zinc-400">
                    <Clock className="w-5 h-5 text-zinc-500 shrink-0" />
                    <div>
                        <p className="font-semibold text-white">{experience.timeStr}</p>
                        <p className="text-xs text-zinc-500">{experience.location}</p>
                    </div>
                </div>

                <div className="flex gap-3 text-sm text-zinc-400 items-center">
                    <Users className="w-5 h-5 text-zinc-500 shrink-0" />
                    <p className="font-semibold text-white">{experience.guestsCount} Guests (Adults)</p>
                </div>
            </div>

            <div className="h-px bg-white/10 mb-6" />

            {/* Pricing Breakdown */}
            <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">{t("subtotal")} (${(summary.subtotal / experience.guestsCount).toFixed(2)} x {experience.guestsCount})</span>
                    <span className="text-white">${summary.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">{t("service_fee")}</span>
                    <span className="text-white">${summary.serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">{t("taxes")} (VAT 10%)</span>
                    <span className="text-white">${summary.taxes.toFixed(2)}</span>
                </div>
            </div>

            <div className="flex gap-2 mb-6">
                <Input placeholder={t("promo_code")} className="bg-[#27272A] border-white/10 text-white placeholder:text-zinc-500" />
                <Button variant="secondary" className="bg-white text-[#181511] hover:bg-zinc-200">{t("apply")}</Button>
            </div>

            <div className="h-px bg-white/10 mb-6" />

            <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-white">{t("total_amount")}</span>
                <span className="text-2xl font-bold text-orange-400">${summary.total.toFixed(2)}</span>
            </div>

            {/* Primary Action */}
            <Button
                type="submit"
                form={formId}
                disabled={isSubmitting}
                size="lg"
                className="w-full bg-orange-500 hover:bg-orange-600 text-[#181511] font-bold py-6 text-base rounded-xl mb-4"
            >
                {isSubmitting ? "Processing..." : t("confirm_pay", { amount: `$${summary.total.toFixed(2)}` })}
            </Button>

            <p className="text-[10px] text-center text-zinc-500 mb-6 px-4">
                {t("terms_consent")} <a href="#" className="underline text-zinc-400 hover:text-white transition-colors">{t("terms_link")}</a> {t("and")} <a href="#" className="underline text-zinc-400 hover:text-white transition-colors">{t("cancellation_link")}</a>.
            </p>

            {/* Trust Badge */}
            <div className="mt-auto bg-orange-500/5 rounded-xl p-4 flex gap-3 border border-orange-500/20">
                <ShieldCheck className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                    <p className="text-xs font-bold text-orange-300 mb-1">{t("book_with_confidence")}</p>
                    <p className="text-[10px] text-zinc-400 leading-relaxed">
                        {t("cancel_policy")}
                    </p>
                </div>
            </div>
        </div>
    );
}
