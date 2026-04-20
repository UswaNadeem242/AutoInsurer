// QuoteFormPage.jsx (Separate Page/Component)
import React from 'react';
import img1 from '../assets/images/15.png';
import img2 from '../assets/images/25.webp';
export const QuoteFormPage = () => {
    return (
        <div className='container mx-auto md:px-14 px-2 pt-16 '>
            <div className="min-h-screen bg-gradient-to-br from-blue-950 to-blue-900 relative overflow-visible mb-24  rounded-3xl   px-4"            >

                {/* Right bottom curve shape */}
                <div className="absolute right-0 -bottom-0 w-0 md:w-[486px] max-w-none pointer-events-none select-none overflow-hidden">
                    <img src={img1} alt="decor" className="w-full h-auto block" />
                </div>
                <div className="container mx-auto px-4 relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto items-start ">
                        {/* Left Side - Form */}
                        <div className="relative  md:pt-0 pt-10 md:pl-16">
                            <div className="bg-blue-1 rounded-3xl p-8 shadow-2xl  transform lg:-translate-y-24 z-40">
                                <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
                                    Complete the form below
                                </h2>
                                <p className="text-gray-2 text-xs text-center mb-10">
                                    Get your personalized auto insurance quote in minutes and find coverage that fits you.
                                </p>
                                <form className="space-y-6 ">
                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        className="w-full px-6 py-4 rounded-full bg-white text-gray-800 focus:outline-none outline-none placeholder:text-black "
                                    />
                                    <input
                                        type="text"
                                        placeholder="Last Name"
                                        className="w-full px-6 py-4 rounded-full bg-white text-gray-800 focus:outline-none outline-none placeholder:text-black "
                                    />
                                    <input
                                        type="text"
                                        placeholder="Zip Code*"
                                        className="w-full px-6 py-4 rounded-full bg-white text-gray-800 focus:outline-none outline-none placeholder:text-black "
                                    />
                                    <input
                                        type="tel"
                                        placeholder="(123) 456-7890"
                                        className="w-full px-6 py-4 rounded-full bg-white text-gray-800 focus:outline-none outline-none placeholder:text-black "
                                    />

                                    <div className="bg-white rounded-2xl p-4 flex items-start space-x-3">
                                        <input type="checkbox" className="mt-1" />
                                        <p className="text-sm text-gray-600">
                                            By proceeding with your quote, you are providing express consent that you may be contacted by telephone (via call and/or text messages)
                                            and/or email for marketing purposes by GoAutoInsurer, its agents, and/or affiliates.
                                        </p>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-blue-950 text-white font-bold py-4 rounded-full hover:bg-blue-2 transition"
                                    >
                                        Submit
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Right Side - Content */}
                        <div className="text-white pl-0  py-10  md:pt-28 lg:pl-12">
                            <button className="bg-cyan-400 text-blue-950 font-bold px-4 py-2 rounded-md mb-8 hover:bg-cyan-300 transition">
                                Get A Quote
                            </button>

                            <h1 className="text-3xl font-bold mb-6">
                                Instant Auto Insurance <br /> Quote
                            </h1>

                            <p className="text-lg leading-relaxed">
                                Get clear, detailed, and easy-to-understand answers to the most frequently asked questions about our auto insurance plans. Learn everything you need to know about coverage options, policy management, pricing, eligibility, and other important details. Our goal is to provide you with all the information necessary to make confident, informed decisions, ensuring that you and your loved ones are fully protected on every journey.
                            </p>
                        </div>
                    </div>


                </div>
            </div>
        </div>

    );
};

export default QuoteFormPage;