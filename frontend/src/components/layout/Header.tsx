import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Map, User, ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';

interface HeaderProps {
    variant?: 'default' | 'checkout';
}

export function Header({ variant = 'default' }: HeaderProps) {
    const t = useTranslations("Navigation");

    const headerClasses = variant === 'checkout'
        ? "sticky top-0 bg-[#1C1917] border-b border-white/10 w-full z-50 py-4 px-4 md:px-8 flex items-center justify-between text-white mb-8"
        : "absolute top-0 w-full z-50 py-6 px-8 flex items-center justify-between text-white";

    return (
        <header className={headerClasses}>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                <Map className="w-6 h-6 text-orange-400" />
                <span>LocalGems</span>
            </Link>

            {/* Navigation & Actions */}
            {variant === 'checkout' ? (
                <>
                    {/* Middle: Back Link */}
                    <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
                        <Link
                            href="/experiences"
                            className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back to Experience</span>
                        </Link>
                    </div>

                    {/* Right: Language Switcher + Avatar */}
                    <div className="flex items-center gap-4">
                        <LanguageSwitcher />
                        <div className="w-8 h-8 rounded-full bg-zinc-800 overflow-hidden outline outline-2 outline-offset-2 outline-white/10 shrink-0 hidden sm:block">
                            <div className="w-full h-full bg-[url('https://api.dicebear.com/7.x/avataaars/svg?seed=Felix')] bg-cover" />
                        </div>
                    </div>
                </>
            ) : (
                <>
                    {/* Default Navigation */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <Link href="/experiences" className="hover:text-orange-400 transition-colors">
                            {t("experiences")}
                        </Link>
                        <Link href="/stories" className="hover:text-orange-400 transition-colors">
                            {t("stories")}
                        </Link>
                        <Link href="/about" className="hover:text-orange-400 transition-colors">
                            {t("about")}
                        </Link>
                        <Link href="/contact" className="hover:text-orange-400 transition-colors">
                            {t("contact")}
                        </Link>
                    </nav>

                    {/* Default Actions */}
                    <div className="flex items-center gap-2 md:gap-4">
                        <LanguageSwitcher />
                        <Link href="/login" className="hidden sm:block">
                            <Button className="bg-orange-400 hover:bg-orange-500 text-black font-semibold border-none rounded-md px-6 flex items-center gap-2">
                                <User className="w-4 h-4" />
                                {t("sign_in")}
                            </Button>
                        </Link>
                    </div>
                </>
            )}
        </header>
    );
}
