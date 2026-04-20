// FAQSection.jsx
import React, { useState } from 'react';
import { Faqs } from '../constant';

export const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(0); // First dropdown open by default

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index); // Toggle logic
    };

    return (
        <section className="py-12 bg-white">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                    {/* Left Side - Accordion FAQs (styled like reference) */}
                    <div>
                        {Faqs.map((faq, index) => (
                            <div key={index} className="py-6 ">
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="w-full text-left flex items-center gap-6 focus:outline-none"
                                    aria-expanded={openIndex === index}
                                >
                                    <span
                                        className={`flex-none flex items-center justify-center pb-8   text-2xl ${openIndex === index ? 'text-blue-1' : 'text-gray-800'
                                            }`}
                                    >
                                        {openIndex === index ? '−' : '+'}
                                    </span>

                                    <span
                                        className={`flex-1 border-b border-gray-200 pb-8    md:text-lg font-extrabold  ${openIndex === index ? 'text-blue-1' : 'text-gray-900'
                                            }`}
                                    >
                                        {faq.question}
                                    </span>
                                </button>

                                <div
                                    className={`mt-4 text-gray-600 overflow-hidden transition-max-h duration-300 pl-10 ${openIndex === index ? 'max-h-40' : 'max-h-0'
                                        }`}
                                >
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Side - Title & Description (matching reference) */}
                    <div className="lg:pl-20">
                        <div className="inline-block bg-black text-white px-5 py-2 rounded-lg mb-6 text-sm font-semibold">
                            Frequently Asked Questions
                        </div>

                        <h2 className="text-5xl md:text-4xl font-extrabold text-gray-900 mb-6">
                            Auto Insurance
                            <br />
                            FAQs
                        </h2>

                        <p className="text-base text-gray-1 w-96 leading-relaxed max-w-lg">
                            Get clear and detailed answers to the most frequently asked questions about our auto
                            insurance plans, including coverage options, claims process, policy management, and
                            other important details, so you can make informed decisions and drive with complete confidence.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;