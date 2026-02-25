"use client";

import { useTranslations } from "next-intl";
import { HeadphonesIcon } from "lucide-react";

export function NeedHelpCard() {
    const t = useTranslations("BookingConfirmation");

    return (
        <div className="bg-orange-500 text-[#181511] rounded-3xl p-6 md:p-8 relative overflow-hidden">
            {/* Decorative background icon */}
            <HeadphonesIcon className="absolute -bottom-8 -right-8 w-40 h-40 text-[#181511]/10 rotate-12 stroke-[1.5]" />

            <div className="relative z-10">
                <h3 className="text-xl font-black mb-3">{t("need_help_title")}</h3>
                <p className="text-sm text-[#181511]/80 font-medium mb-8 leading-relaxed max-w-[85%]">{t("need_help_desc")}</p>

                <button className="w-full bg-[#181511] text-white hover:bg-[#27272A] font-bold py-3.5 px-6 rounded-xl text-sm transition-colors shadow-sm">
                    {t("contact_support")}
                </button>
            </div>
        </div>
    );
}
