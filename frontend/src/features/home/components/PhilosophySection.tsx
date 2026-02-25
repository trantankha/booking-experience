import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export function PhilosophySection() {
    const t = useTranslations("Home");
    return (
        <section className="relative py-32 px-6 flex items-center min-h-[500px] overflow-hidden">
            {/* Background with Forest Image */}
            <div className="absolute inset-0 z-0 bg-[#0d0d0c]">
                <Image
                    src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=2074&auto=format&fit=crop"
                    alt="Dark Forest"
                    fill
                    className="object-cover opacity-20 object-right"
                />
                {/* Gradient fade to match background */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#1a1918] via-[#1a1918]/80 to-transparent"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto w-full">
                <div className="max-w-2xl">
                    <h3 className="text-orange-400 font-bold tracking-wider text-sm uppercase mb-4">{t("philosophy_tag")}</h3>
                    <h2
                        className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight"
                        style={{ fontFamily: 'var(--font-serif, serif)' }}
                        dangerouslySetInnerHTML={{ __html: t("philosophy_title") }}
                    />
                    <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
                        {t("philosophy_desc")}
                    </p>
                    <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-6 rounded-md uppercase tracking-wider text-sm transition-all duration-300">
                        {t("read_story")}
                    </Button>
                </div>
            </div>
        </section>
    );
}
