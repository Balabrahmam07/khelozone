"use client";
import React from 'react'
import { useState } from "react";
import { faqs } from "@/lib/data";

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);
    return (
        <section id="faq" className="bg-gray-50 py-16 px-5">
            {/* Header */}
            <div className="text-center mb-9">
                <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-2">FAQ</p>
                <h2 className="text-[clamp(22px,3vw,32px)] font-black text-gray-900">
                Frequently Asked Questions
                </h2>
            </div>

            {/* Accordion */}
            <div className="max-w-[680px] mx-auto flex flex-col gap-2.5">
                {faqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                    <div
                    key={faq.q}
                    className={`bg-white border-[1.5px] rounded-2xl overflow-hidden cursor-pointer transition-colors ${
                        isOpen ? "border-green-600" : "border-gray-200 hover:border-green-600"
                    }`}
                    onClick={() => toggle(i)}
                    >
                    <div className="flex items-center justify-between gap-3.5 px-5 py-[17px]">
                        <span className="text-[13px] font-bold text-gray-900 flex-1">{faq.q}</span>
                        <span
                        className="text-[22px] font-bold text-green-600 flex-shrink-0 leading-none transition-transform duration-200"
                        style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                        >
                        ⌵
                        </span>
                    </div>
                    {isOpen && (
                        <div className="px-5 pb-4 pt-3 text-xs text-gray-500 leading-relaxed border-t border-gray-100">
                        {faq.a}
                        </div>
                    )}
                    </div>
                );
                })}
            </div>
        </section>
    )
}

export default FAQSection
