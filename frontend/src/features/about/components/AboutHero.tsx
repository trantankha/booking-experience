import Image from 'next/image';
import { useTranslations } from 'next-intl';

export function AboutHero() {
    const t = useTranslations("About");

    return (
        <div className="relative w-full h-[100vh] min-h-[500px] flex items-center justify-center -mt-24 pt-24 overflow-hidden mb-24">
            {/* Background Image Area */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1589356334553-09e6a9a3b42c?q=80&w=727&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Heritage Temple Structure"
                    fill
                    priority
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/60"></div>
                {/* Gradient fade out to the background color at the bottom */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#181511] to-transparent"></div>
            </div>

            {/* Content Area */}
            <div className="relative z-10 w-full px-6 flex flex-col items-center text-center max-w-4xl mt-10">
                <div className="inline-block px-4 py-1.5 mb-6 bg-orange-500/20 text-orange-400 text-xs font-black uppercase tracking-[0.2em] rounded border border-orange-500/50 backdrop-blur-sm">
                    {t("deep_roots")}
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight drop-shadow-lg" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                    {t("hero_title")}
                </h1>

                <p className="text-xl md:text-2xl text-gray-300 font-serif italic drop-shadow-md">
                    {t("hero_desc")}
                </p>
            </div>
        </div>
    );
}
