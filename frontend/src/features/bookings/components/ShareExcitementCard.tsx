"use client";

import { useTranslations } from "next-intl";
import { Share2, Camera, Globe } from "lucide-react";

export function ShareExcitementCard() {
    const t = useTranslations("BookingConfirmation");

    return (
        <div className="bg-[#1C1917] rounded-3xl p-6 md:p-8 border border-white/5 flex flex-col items-center text-center">
            <h3 className="text-xl font-bold text-white mb-2">{t("share_title")}</h3>
            <p className="text-sm text-zinc-400 mb-8">{t("share_subtitle")}</p>

            <div className="flex gap-4">
                <button className="w-12 h-12 rounded-full bg-[#27272A] border border-white/10 flex items-center justify-center text-orange-400 hover:scale-105 hover:bg-orange-500/10 hover:border-orange-500/30 transition-all active:scale-95">
                    <Share2 className="w-5 h-5 fill-transparent text-orange-400" />
                </button>
                <button className="w-12 h-12 rounded-full bg-[#27272A] border border-white/10 flex items-center justify-center text-orange-400 hover:scale-105 hover:bg-orange-500/10 hover:border-orange-500/30 transition-all active:scale-95">
                    <Camera className="w-5 h-5 fill-transparent text-orange-400" />
                </button>
                <button className="w-12 h-12 rounded-full bg-[#27272A] border border-white/10 flex items-center justify-center text-orange-400 hover:scale-105 hover:bg-orange-500/10 hover:border-orange-500/30 transition-all active:scale-95">
                    <Globe className="w-5 h-5 fill-transparent text-orange-400" />
                </button>
            </div>
        </div>
    );
}
