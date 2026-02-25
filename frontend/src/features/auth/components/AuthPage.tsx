import React from "react";
import Image from "next/image";
import { Link } from '@/i18n/routing';
import { Map } from 'lucide-react';

interface AuthPageProps {
    /** optional background image for left side */
    imageSrc?: string;
    /** main quote or headline displayed on the left panel */
    quote?: string;
    /** secondary description text on the left panel */
    description?: string;
    children: React.ReactNode;
}

export function AuthPage({
    imageSrc,
    quote,
    description,
    children,
}: AuthPageProps) {
    return (
        <div className="flex min-h-screen bg-background">
            {/* left panel with image & text; hidden on small screens */}
            <div className="relative hidden lg:flex w-1/2 bg-[#1A1A1A]">
                {imageSrc && (
                    <Image
                        src={imageSrc}
                        alt=""
                        fill
                        className="object-cover"
                        priority
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                <div className="absolute top-8 left-8">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                        <Map className="w-6 h-6 text-orange-400" />
                        <span>LocalGems</span>
                    </Link>
                </div>
                <div className="relative z-10 flex flex-col justify-center p-12 text-white max-w-lg mt-32">
                    {quote && (
                        <h1 className="text-5xl font-serif font-bold leading-tight drop-shadow-lg">
                            {quote}
                        </h1>
                    )}
                    {description && (
                        <p className="mt-6 text-lg text-gray-200 drop-shadow">{description}</p>
                    )}
                </div>
            </div>

            {/* right panel contains the form content */}
            <div className="flex flex-1 items-center justify-center p-6 bg-[#171614] text-gray-200">
                <div className="w-full max-w-md">{children}</div>
            </div>
        </div>
    );
}
