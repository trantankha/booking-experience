"use client";

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ContactHeader } from '@/features/contact/components/ContactHeader';
import { ContactForm } from '@/features/contact/components/ContactForm';
import { ContactInfo } from '@/features/contact/components/ContactInfo';
import { FAQSection } from '@/features/contact/components/FAQSection';

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-[#181511] text-white selection:bg-orange-500 selection:text-black font-sans">
            <Header />

            <main className="max-w-7xl px-6 lg:px-10 mx-auto pt-32 pb-10">

                <section className="mb-10">
                    <ContactHeader />
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-20 items-stretch">
                    <ContactForm />
                    <ContactInfo />
                </div>

                <FAQSection />

            </main>

            <Footer />
        </div>
    );
}
