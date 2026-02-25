import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTranslations } from 'next-intl';

export function AboutCTA() {
    const t = useTranslations("About");

    return (
        <section className="max-w-5xl mx-auto px-6 lg:px-10 mb-24">
            <div className="w-full bg-gradient-to-br from-[#2A241D] to-[#1A1816] rounded-[2rem] p-8 md:p-16 text-center border border-orange-500/10 shadow-2xl relative overflow-hidden">
                {/* Decorative background glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-500/5 blur-[100px] rounded-full pointer-events-none"></div>

                <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                        {t("cta_title")}
                    </h2>

                    <p className="text-gray-300 text-lg mb-10 leading-relaxed font-light">
                        {t("cta_desc")}
                    </p>

                    <form className="flex flex-col sm:flex-row w-full gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                        <Input
                            type="email"
                            placeholder={t("email_placeholder")}
                            className="bg-[#181511] border-white/10 text-white placeholder:text-gray-500 h-14 px-6 rounded-xl flex-1 focus-visible:ring-orange-500"
                            required
                        />
                        <Button type="submit" className="h-14 px-10 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-base shadow-lg shadow-orange-500/20 transition-all hover:scale-105 active:scale-95">
                            {t("join_us")}
                        </Button>
                    </form>

                    <p className="text-xs text-gray-500 mt-6 tracking-wide">
                        {t("privacy")}
                    </p>
                </div>
            </div>
        </section>
    );
}
