import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTranslations } from 'next-intl';

export function NewsletterSection() {
    const t = useTranslations("Stories");

    return (
        <div className="w-full bg-[#1F1C18] rounded-3xl p-8 md:p-16 lg:p-24 text-center border border-white/5 shadow-2xl relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50"></div>
            <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-orange-500/5 blur-3xl pointer-events-none"></div>

            <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
                <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-8">
                    <Mail className="w-8 h-8 text-orange-500" />
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                    {t("keep_stories_coming")}
                </h2>

                <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                    {t("newsletter_desc")}
                </p>

                <form className="flex flex-col sm:flex-row w-full gap-4 max-w-md" onSubmit={(e) => e.preventDefault()}>
                    <Input
                        type="email"
                        placeholder={t("email_placeholder")}
                        className="bg-[#181511] border-white/10 text-white placeholder:text-gray-500 h-14 px-6 rounded-xl flex-1 focus-visible:ring-orange-500"
                        required
                    />
                    <Button type="submit" className="h-14 px-8 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-base shadow-lg shadow-orange-500/20 transition-all hover:scale-105 active:scale-95">
                        {t("subscribe")}
                    </Button>
                </form>

                <p className="text-xs text-gray-600 mt-6 italic">
                    {t("privacy_note")}
                </p>
            </div>
        </div>
    );
}
