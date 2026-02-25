"use client";

import { useTranslations } from "next-intl";
import { Mail, MessageCircle, Navigation, LayoutList } from "lucide-react";

export function NextStepsList({ hostName = "Haruki" }: { hostName?: string }) {
    const t = useTranslations("BookingConfirmation");

    const steps = [
        {
            icon: <Mail className="w-5 h-5 text-orange-400 focus:outline-none" />,
            bg: "bg-orange-500/10 border border-orange-500/20",
            title: t("step1_title"),
            desc: t("step1_desc"),
        },
        {
            icon: <MessageCircle className="w-5 h-5 text-orange-400" />,
            bg: "bg-orange-500/10 border border-orange-500/20",
            title: t("step2_title"),
            desc: t("step2_desc", { hostName }),
        },
        {
            icon: <Navigation className="w-5 h-5 text-orange-400" />,
            bg: "bg-orange-500/10 border border-orange-500/20",
            title: t("step3_title"),
            desc: t("step3_desc"),
        }
    ];

    return (
        <div className="bg-[#1C1917] rounded-3xl p-6 md:p-8 shadow-sm border border-white/5">
            <div className="flex items-center gap-3 mb-8">
                <LayoutList className="w-5 h-5 text-orange-400" />
                <h3 className="text-xl font-bold text-white">{t("next_steps")}</h3>
            </div>

            <div className="space-y-8">
                {steps.map((step, index) => (
                    <div key={index} className="flex gap-4">
                        <div className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center mt-1 ${step.bg}`}>
                            {step.icon}
                        </div>
                        <div>
                            <h4 className="font-bold text-white mb-1">{step.title}</h4>
                            <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
