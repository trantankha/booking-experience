import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function MissionSection() {
    const t = useTranslations("About");

    return (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-32 max-w-7xl mx-auto px-6 lg:px-10">
            {/* Content Left */}
            <div className="flex flex-col">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                    {t("mission_head")}
                </h2>

                <div className="space-y-6 text-gray-300 text-lg leading-relaxed mb-10 font-light">
                    <p>{t("mission_p1")}</p>
                    <p>{t("mission_p2")}</p>
                </div>

                <div className="bg-[#1F1C18] border border-orange-500/20 rounded-2xl p-6 flex items-start gap-4 shadow-lg shadow-orange-500/5">
                    <div className="bg-orange-500/20 p-3 rounded-full shrink-0">
                        <ShieldCheck className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-lg mb-1">{t("local_ownership")}</h4>
                        <p className="text-sm text-gray-400">{t("local_ownership_desc")}</p>
                    </div>
                </div>
            </div>

            {/* Image Right */}
            <div className="relative">
                {/* Decorative off-center background box matching design intent but in dark theme */}
                <div className="absolute top-6 -left-6 w-full h-full bg-[#2A241D] rounded-3xl -z-10 border border-white/5"></div>

                <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                        src="https://images.unsplash.com/photo-1599303000936-1cf21eac4456?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="Local artisan weaving silk"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl pointer-events-none"></div>
                </div>
            </div>
        </section>
    );
}
