"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Download, CalendarDays, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BookingInfo {
    id: string;
    title: string;
    thumbnail: string;
    dateStr: string;
    timeStr: string;
    location: string;
    guestsCount: number;
}

export function BookingConfirmedCard({ booking }: { booking: BookingInfo }) {
    const t = useTranslations("BookingConfirmation");

    return (
        <div className="bg-[#1C1917] rounded-3xl overflow-hidden shadow-sm border border-white/5 flex flex-col md:flex-row">
            {/* Left side Image */}
            <div className="relative h-72 md:h-auto md:w-2/5 shrink-0 border-r border-white/5 min-h-[300px]">
                <Image
                    src={booking.thumbnail}
                    alt={booking.title}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Right side Details */}
            <div className="p-6 md:p-10 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <div className="flex items-center gap-1.5 text-orange-400 font-bold text-xs tracking-wider mb-2">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span className="uppercase">{t("status_confirmed")}</span>
                        </div>
                        <h2 className="text-3xl font-bold text-white leading-tight pr-4">{booking.title}</h2>
                    </div>

                    {/* Virtual Pass Thumbnail / QR Mock */}
                    <div className="w-16 h-16 bg-zinc-800 rounded-lg p-2 shrink-0 flex items-center justify-center relative overflow-hidden ring-4 ring-[#1C1917]">
                        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat" />
                        <div className="w-10 h-10 bg-white" style={{ maskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='3' width='18' height='18' rx='2' ry='2'/%3E%3Cpath d='M8 8h8v8H8z'/%3E%3Cpath d='M12 12v.01'/%3E%3C/svg>")`, WebkitMaskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='3' width='18' height='18' rx='2' ry='2'/%3E%3Cpath d='M8 8h8v8H8z'/%3E%3Cpath d='M12 12v.01'/%3E%3C/svg>")`, maskSize: 'contain', WebkitMaskSize: 'contain' }} />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-y-8 gap-x-6 mb-10 mt-2">
                    <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">{t("booking_id")}</p>
                        <p className="font-semibold text-white">{booking.id}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">{t("date_time")}</p>
                        <p className="font-semibold text-white leading-snug">{booking.dateStr} | {booking.timeStr}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">{t("location_label")}</p>
                        <p className="font-semibold text-white leading-snug">{booking.location}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">{t("guests_label")}</p>
                        <p className="font-semibold text-white">{booking.guestsCount} Adults</p>
                    </div>
                </div>

                <div className="mt-auto flex flex-col sm:flex-row gap-4 pt-6 border-t border-white/5">
                    <Button className="flex-1 bg-orange-500 hover:bg-orange-600 text-[#181511] font-bold h-12 rounded-xl text-[15px]" size="lg">
                        <Download className="w-5 h-5 mr-2" />
                        {t("download_pass")}
                    </Button>
                    <Button variant="secondary" className="flex-1 bg-white hover:bg-zinc-200 text-[#181511] font-bold h-12 rounded-xl text-[15px]" size="lg">
                        <CalendarDays className="w-5 h-5 mr-2" />
                        {t("add_calendar")}
                    </Button>
                </div>
            </div>
        </div>
    );
}
