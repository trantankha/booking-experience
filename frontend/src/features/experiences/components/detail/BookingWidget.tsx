"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Calendar, HelpCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface BookingWidgetProps {
    basePrice: number;
}

export function BookingWidget({ basePrice }: BookingWidgetProps) {
    const t = useTranslations("ExperienceDetail");
    const [guests, setGuests] = useState(2);
    // Simple state for demo purposes. Using generic date input for mock functionality.
    const [date, setDate] = useState('2023-10-24');

    // Derived values
    const serviceFee = 75;
    const itemsTotal = basePrice * guests;
    const grandTotal = itemsTotal + serviceFee;

    const handleDecrement = () => {
        if (guests > 1) setGuests(guests - 1);
    };

    const handleIncrement = () => {
        if (guests < 8) setGuests(guests + 1); // Mock limit to 8
    };

    return (
        <div className="sticky top-32">
            <div className="bg-[#1C1A17] border border-white/5 rounded-2xl p-6 md:p-8 shadow-2xl">

                {/* Header: Price */}
                <div className="flex items-baseline mb-6">
                    <span className="text-sm text-gray-400 mr-2">{t("starting_from")}</span>
                    <span className="text-3xl font-bold text-white">${basePrice}</span>
                    <span className="text-sm text-gray-400 ml-1">{t("per_person")}</span>

                    <div className="ml-auto inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-bold rounded-full border border-orange-500/20">
                        <span className="animate-pulse">⚡</span> {t("instant_book")}
                    </div>
                </div>

                <div className="space-y-5 mb-8">
                    {/* Date Selector */}
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">{t("select_date")}</label>
                        <div className="relative">
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full bg-[#151310] border border-white/5 text-white h-12 rounded-xl px-12 outline-none focus:border-orange-500/50 transition-colors [color-scheme:dark]"
                            />
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* Guests Selector */}
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">{t("guests")}</label>
                        <div className="flex items-center justify-between bg-[#151310] border border-white/5 rounded-xl h-12 px-4">
                            <span className="text-white font-medium">{guests} {guests === 1 ? t("adult") : t("adults")}</span>
                            <div className="flex items-center gap-4">
                                <button onClick={handleDecrement} disabled={guests <= 1} className="w-8 h-8 rounded-full bg-[#24211D] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#2A241D] disabled:opacity-50 transition-colors">
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="text-white font-bold w-4 text-center">{guests}</span>
                                <button onClick={handleIncrement} disabled={guests >= 8} className="w-8 h-8 rounded-full bg-[#24211D] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#2A241D] disabled:opacity-50 transition-colors">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pricing Calculation breakdown */}
                <div className="space-y-3 mb-6 pb-6 border-b border-white/10">
                    <div className="flex justify-between text-gray-400 text-sm">
                        <span>${basePrice} x {guests} {guests === 1 ? t("guest") : t("guests_plural")}</span>
                        <span className="text-white">${itemsTotal}</span>
                    </div>
                    <div className="flex justify-between text-gray-400 text-sm">
                        <span>{t("service_fee")}</span>
                        <span className="text-white">${serviceFee}</span>
                    </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center mb-6">
                    <span className="font-bold text-white text-lg">{t("total")}</span>
                    <span className="font-bold text-white text-2xl">${grandTotal}</span>
                </div>

                <Button className="w-full h-14 bg-orange-500 hover:bg-orange-600 text-black font-bold text-base rounded-xl transition-all shadow-lg shadow-orange-500/20 mb-4">
                    {t("book_now")}
                </Button>

                <p className="text-center text-xs text-gray-500 font-light">
                    {t("no_charge")}
                </p>
            </div>

            {/* Help Block Below */}
            <div className="mt-6 border border-white/5 bg-[#1C1A17]/50 rounded-xl p-5 flex items-start gap-4">
                <div className="bg-[#24211D] p-2 rounded-full shrink-0">
                    <HelpCircle className="w-5 h-5 text-gray-400" />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-white mb-1">{t("need_help")}</h4>
                    <p className="text-xs text-orange-400 hover:text-orange-300 cursor-pointer transition-colors">
                        {t("contact_support")}
                    </p>
                </div>
            </div>

        </div>
    );
}
