"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function FAQSection() {
    const t = useTranslations("Contact");

    const FAQS = [
        {
            question: t('q1'),
            answer: t('a1')
        },
        {
            question: t('q2'),
            answer: t('a2')
        },
        {
            question: t('q3'),
            answer: t('a3')
        },
        {
            question: t('q4'),
            answer: t('a4')
        }
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(0); // First one open by default

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="max-w-3xl mx-auto py-24 px-6 md:px-0 border-t border-white/5 mt-20">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 italic" style={{ fontFamily: 'var(--font-serif, serif)' }}>
                    {t("faq_title")}
                </h2>
                <p className="text-gray-400 font-light">
                    {t("faq_subtitle")}
                </p>
            </div>

            <div className="space-y-4">
                {FAQS.map((faq, index) => {
                    const isOpen = openIndex === index;
                    return (
                        <div
                            key={index}
                            className="bg-[#24211D] border border-white/5 rounded-xl overflow-hidden transition-all duration-300"
                        >
                            <button
                                onClick={() => toggleFaq(index)}
                                className="w-full text-left px-8 py-6 flex items-center justify-between focus:outline-none"
                            >
                                <span className="font-bold text-white lg:text-lg">{faq.question}</span>
                                <ChevronDown
                                    className={`w-5 h-5 text-gray-500 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-orange-500' : ''}`}
                                />
                            </button>

                            <div
                                className={`px-8 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-8 opacity-100' : 'max-h-0 pb-0 opacity-0'
                                    }`}
                            >
                                <p className="text-gray-400 font-light leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
