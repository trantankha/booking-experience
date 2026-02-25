"use client";

import { useTransition, useRef, useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { Globe, ChevronDown } from 'lucide-react';

export function LanguageSwitcher() {
    const t = useTranslations('LocaleSwitcher');
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const locales = ['en', 'vi'] as const;

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const onSelectChange = (nextLocale: typeof locales[number]) => {
        if (nextLocale === locale) {
            setIsOpen(false);
            return;
        }

        startTransition(() => {
            router.replace(
                { pathname },
                { locale: nextLocale }
            );
        });
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                disabled={isPending}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors 
                    hover:bg-white/10 ${isPending ? 'opacity-50 cursor-not-allowed' : ''}
                    ${isOpen ? 'bg-white/10' : 'bg-transparent'}`}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <Globe className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-medium uppercase tracking-wider hidden sm:block">
                    {locale}
                </span>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-32 origin-top-right rounded-lg bg-[#1A1816] border border-white/10 shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none z-50 overflow-hidden transform opacity-100 scale-100 transition-all duration-200">
                    <div className="py-1" role="menu" aria-orientation="vertical">
                        {locales.map((cur) => (
                            <button
                                key={cur}
                                onClick={() => onSelectChange(cur)}
                                className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${locale === cur
                                        ? 'bg-orange-500/10 text-orange-400 font-bold'
                                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                    }`}
                                role="menuitem"
                            >
                                {t(cur)}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
