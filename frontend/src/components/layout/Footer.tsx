import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Map, Instagram, Twitter } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function Footer() {
    const t = useTranslations("Footer");

    return (
        <footer className="bg-[#1f1e1c] text-white pt-16 pb-8 px-8 md:px-16 border-t border-white/10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                {/* Brand & Newsletter */}
                <div className="md:col-span-2 space-y-6">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                        <Map className="w-6 h-6 text-orange-400 fill-orange-400" />
                        <span>LocalGems</span>
                    </Link>
                    <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                        {t("newsletter_desc")}
                    </p>
                    <div className="flex gap-2 max-w-md">
                        <Input
                            type="email"
                            placeholder={t("placeholder")}
                            className="bg-[#1a1918] border-white/10 text-white placeholder:text-gray-500 focus-visible:ring-orange-400 rounded-none h-11"
                        />
                        <Button className="bg-orange-400 hover:bg-orange-500 text-black font-semibold rounded-none h-11 px-6">
                            {t("subscribe")}
                        </Button>
                    </div>
                </div>

                {/* Links - Company */}
                <div className="space-y-4">
                    <h4 className="font-bold text-sm tracking-wider uppercase mb-6">{t("company")}</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li><Link href="/about" className="hover:text-white transition-colors">{t("about_us")}</Link></li>
                        <li><Link href="/careers" className="hover:text-white transition-colors">{t("careers")}</Link></li>
                        <li><Link href="/press" className="hover:text-white transition-colors">{t("press")}</Link></li>
                    </ul>
                </div>

                {/* Links - Support */}
                <div className="space-y-4">
                    <h4 className="font-bold text-sm tracking-wider uppercase mb-6">{t("support")}</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li><Link href="/contact" className="hover:text-white transition-colors">{t("contact")}</Link></li>
                        <li><Link href="/terms" className="hover:text-white transition-colors">{t("terms")}</Link></li>
                        <li><Link href="/privacy" className="hover:text-white transition-colors">{t("privacy")}</Link></li>
                    </ul>
                </div>
            </div>

            {/* Social & Copyright */}
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between border-t border-white/10 pt-8 text-sm text-gray-500">
                <p>{t("rights_reserved")}</p>

                {/* We place Social links here as in standard footers or according to mockup. The mockup puts SOCIAL to the right of SUPPORT, but let's see. Ah wait, in the mockup SOCIAL is a header above the icons. Let's adjust slightly. */}
                <div className="flex items-center gap-4 mt-4 md:mt-0">
                    <span className="font-bold tracking-wider uppercase text-white mr-2 hidden md:inline-block">{t("social")}</span>
                    <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                    <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                </div>
            </div>
        </footer>
    );
}
