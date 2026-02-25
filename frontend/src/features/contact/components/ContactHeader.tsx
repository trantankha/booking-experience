import { useTranslations } from 'next-intl';

export function ContactHeader() {
    const t = useTranslations("Contact");

    return (
        <div className="mb-12 max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 italic" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                {t("title")}
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed font-light">
                {t("subtitle")}
            </p>
        </div>
    );
}
