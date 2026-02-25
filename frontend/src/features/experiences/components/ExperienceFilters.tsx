"use client";

import { Input } from "@/components/ui/input";
import { useTranslations } from "next-intl";

export function ExperienceFilters({ onSearch }: { onSearch: (term: string) => void }) {
    const t = useTranslations("ExperiencesList");

    return (
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <Input
                    type="search"
                    placeholder={t("search_placeholder")}
                    className="w-full bg-[#1A1A1A] border-[#2F271E] text-white pl-10 h-12 rounded-xl focus-visible:ring-[#f59e0b]"
                    onChange={(e) => onSearch(e.target.value)}
                />
            </div>
            <div className="w-full md:w-auto flex gap-4">
                <select className="bg-[#1A1A1A] border border-[#2F271E] text-white h-12 rounded-xl px-4 py-2 focus:ring-[#f59e0b] outline-none w-full md:w-auto">
                    <option className="bg-[#1A1A1A] text-white" value="">{t("select_category")}</option>
                    <option className="bg-[#1A1A1A] text-white" value="cultural">{t("sel_cultural")}</option>
                    <option className="bg-[#1A1A1A] text-white" value="adventure">{t("sel_outdoor")}</option>
                    <option className="bg-[#1A1A1A] text-white" value="culinary">{t("sel_food")}</option>
                    <option className="bg-[#1A1A1A] text-white" value="art">{t("sel_art")}</option>
                </select>
                <select className="bg-[#1A1A1A] border border-[#2F271E] text-white h-12 rounded-xl px-4 py-2 focus:ring-[#f59e0b] outline-none w-full md:w-auto">
                    <option className="bg-[#1A1A1A] text-white" value="">{t("select_location")}</option>
                    <option className="bg-[#1A1A1A] text-white" value="hanoi">Hanoi</option>
                    <option className="bg-[#1A1A1A] text-white" value="hoian">Hoi An</option>
                    <option className="bg-[#1A1A1A] text-white" value="hcmc">Ho Chi Minh City</option>
                </select>
            </div>
        </div>
    );
}
