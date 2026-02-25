import Image from 'next/image';
import { MapPin, MessageSquare, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function ContactInfo() {
    const t = useTranslations("Contact");

    const CONTACT_METHODS = [
        {
            icon: MapPin,
            title: t('studio_title'),
            line1: t('studio_l1'),
            line2: t('studio_l2'),
            highlight: ''
        },
        {
            icon: MessageSquare,
            title: t('whatsapp_title'),
            line1: t('whatsapp_l1'),
            line2: '',
            highlight: t('whatsapp_hl')
        },
        {
            icon: Mail,
            title: t('email_title'),
            line1: t('email_l1'),
            line2: '',
            highlight: ''
        }
    ];

    return (
        <div className="flex flex-col h-full justify-between">
            {/* Contact Methods */}
            <div className="space-y-10 mb-12">
                {CONTACT_METHODS.map((method, index) => {
                    const Icon = method.icon;
                    return (
                        <div key={index} className="flex items-start gap-6">
                            {/* Icon Circle */}
                            <div className="w-12 h-12 rounded-full bg-[#1F1A12] flex items-center justify-center shrink-0">
                                <Icon className="w-5 h-5 text-orange-500" />
                            </div>

                            {/* Details */}
                            <div className="flex flex-col mt-1">
                                <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                                    {method.title}
                                </h3>
                                <p className="text-gray-400 font-light text-[15px]">{method.line1}</p>
                                {method.line2 && <p className="text-gray-400 font-light text-[15px]">{method.line2}</p>}
                                {method.highlight && (
                                    <p className="text-xs font-bold text-orange-500 uppercase tracking-widest mt-3">
                                        {method.highlight}
                                    </p>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Map Area */}
            <div className="relative w-full aspect-[16/9] md:aspect-auto md:h-64 rounded-2xl overflow-hidden border border-white/5 opacity-80 hover:opacity-100 transition-opacity">
                <Image
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" // Abstract dark map placeholder
                    alt="Map Location"
                    fill
                    className="object-cover grayscale mx-auto"
                    style={{ filter: 'brightness(0.3) contrast(1.2) grayscale(1)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181511] to-transparent"></div>

                {/* View Location Button Area */}
                <div className="absolute bottom-6 left-6 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></span>
                    <span className="text-xs font-bold text-white uppercase tracking-widest">{t("view_location")}</span>
                </div>
            </div>
        </div>
    );
}
