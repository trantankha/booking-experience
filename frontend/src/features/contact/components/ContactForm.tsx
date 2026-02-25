"use client";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useTranslations } from 'next-intl';

export function ContactForm() {
    const t = useTranslations("Contact");

    return (
        <div className="bg-[#1D1A17] p-8 md:p-10 rounded-2xl border border-white/5">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-2 relative">
                        <Label htmlFor="fullName" className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">{t("name_label")}</Label>
                        <Input
                            id="fullName"
                            type="text"
                            placeholder={t("name_placeholder")}
                            className="bg-[#151310] border-transparent focus:border-orange-500/50 text-white placeholder:text-gray-600 h-14 rounded-xl px-4"
                        />
                    </div>

                    {/* Email Address */}
                    <div className="space-y-2 relative">
                        <Label htmlFor="email" className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">{t("email_label")}</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder={t("email_placeholder")}
                            className="bg-[#151310] border-transparent focus:border-orange-500/50 text-white placeholder:text-gray-600 h-14 rounded-xl px-4"
                        />
                    </div>
                </div>

                {/* Topic of Inquiry */}
                <div className="space-y-2 relative">
                    <Label htmlFor="topic" className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">{t("topic_label")}</Label>
                    <div className="relative">
                        <select
                            id="topic"
                            className="w-full bg-[#151310] border-transparent focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 text-white h-14 rounded-xl px-4 appearance-none outline-none transition-colors"
                        >
                            <option className="bg-[#151310] text-white" value="general">{t("topic_general")}</option>
                            <option className="bg-[#151310] text-white" value="booking">{t("topic_booking")}</option>
                            <option className="bg-[#151310] text-white" value="custom">{t("topic_custom")}</option>
                            <option className="bg-[#151310] text-white" value="support">{t("topic_support")}</option>
                        </select>
                        {/* Custom Dropdown Arrow */}
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Message */}
                <div className="space-y-2 relative">
                    <Label htmlFor="message" className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">{t("message_label")}</Label>
                    <textarea
                        id="message"
                        rows={6}
                        placeholder={t("message_placeholder")}
                        className="w-full bg-[#151310] border-transparent hover:border-transparent focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 text-white placeholder:text-gray-600 rounded-xl px-4 py-4 outline-none transition-colors resize-none"
                    ></textarea>
                </div>

                <Button type="submit" className="w-full h-14 bg-orange-500 hover:bg-orange-600 text-black font-bold text-base rounded-xl transition-all">
                    {t("send_button")} <span className="ml-2 font-normal">→</span>
                </Button>

            </form>
        </div>
    );
}
