import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Calendar, Users } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export function HeroSection() {
    const t = useTranslations("Home");

    return (
        <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center pt-20">
            {/* Background Image Setup */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=2070&auto=format&fit=crop"
                    alt="Mountains Landscape"
                    fill
                    priority
                    className="object-cover object-center"
                />
                {/* Dark overlay with gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#1a1918]"></div>
            </div>

            <div className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
                <h1
                    className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight"
                    style={{ fontFamily: 'var(--font-serif, serif)' }}
                    dangerouslySetInnerHTML={{ __html: t("hero_title") }}
                />
                <p className="text-lg md:text-xl text-gray-200 mb-12 max-w-2xl font-light">
                    {t("hero_subtitle")}
                </p>

                {/* Search Bar */}
                <div className="w-full max-w-4xl bg-[#1f1e1c]/80 backdrop-blur-md p-2 rounded-lg flex flex-col md:flex-row gap-2 items-center">
                    <div className="flex-1 flex items-center gap-3 w-full bg-[#1a1918]/60 px-4 py-3 rounded-md border border-white/10 hover:border-white/20 transition-colors">
                        <Search className="w-5 h-5 text-orange-400" />
                        <Input
                            type="text"
                            placeholder={t("search_placeholder")}
                            className="bg-transparent border-none text-white placeholder:text-gray-400 focus-visible:ring-0 px-0 h-auto"
                        />
                    </div>

                    <div className="flex-1 flex items-center gap-3 w-full bg-[#1a1918]/60 px-4 py-3 rounded-md border border-white/10 hover:border-white/20 transition-colors">
                        <Calendar className="w-5 h-5 text-orange-400" />
                        <Input
                            type="text"
                            placeholder={t("add_dates")}
                            className="bg-transparent border-none text-white placeholder:text-gray-400 focus-visible:ring-0 px-0 h-auto"
                        />
                    </div>

                    <div className="flex-1 md:max-w-[200px] flex items-center gap-3 w-full bg-[#1a1918]/60 px-4 py-3 rounded-md border border-white/10 hover:border-white/20 transition-colors">
                        <Users className="w-5 h-5 text-orange-400" />
                        <select className="bg-transparent border-none text-white outline-none w-full appearance-none">
                            <option className="bg-[#1a1918] text-white" value="1">{t("guests_1")}</option>
                            <option className="bg-[#1a1918] text-white" value="2">{t("guests_2")}</option>
                            <option className="bg-[#1a1918] text-white" value="3">{t("guests_3")}</option>
                            <option className="bg-[#1a1918] text-white" value="4">{t("guests_4plus")}</option>
                        </select>
                    </div>

                    <Button className="w-full md:w-auto bg-orange-400 hover:bg-orange-500 text-black font-bold px-8 py-6 rounded-md text-md transition-colors">
                        {t("search")}
                    </Button>
                </div>

                {/* Popular Tags */}
                <div className="mt-8 flex items-center gap-3 text-sm text-gray-300">
                    <span>{t("popular")}</span>
                    <div className="flex items-center gap-3 font-medium">
                        <a href="#" className="hover:text-white transition-colors underline decoration-white/30 underline-offset-4">{t("tea_ceremony")}</a>
                        <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                        <a href="#" className="hover:text-white transition-colors underline decoration-white/30 underline-offset-4">{t("hiking")}</a>
                        <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                        <a href="#" className="hover:text-white transition-colors underline decoration-white/30 underline-offset-4">{t("pottery")}</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
