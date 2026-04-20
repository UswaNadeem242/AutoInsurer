import React, { useState, useEffect } from 'react';



// Reusable Slider Component
export default function Slider({ slides }) {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, [slides.length]);

    return (
        <div className="relative h-[751px] overflow-hidden ">
            <div className="relative h-[751px] overflow-hidden ">
                {slides?.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000
                        ${index === currentSlide ? 'opacity-100  rounded-3xl' : 'opacity-0  rounded-3xl'}`}
                        style={{ backgroundImage: `url(${slide.image})` }}
                    >
                        {/* Overlay (ONLY on image) */}
                        <div className="absolute inset-0 bg-black/25 rounded-3xl z-10"></div>

                        {/* Content */}
                        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-start text-white">
                            <h1 className="md:text-6xl text-2xl md:pl-28 max-w-[38rem] font-bold mb-4">
                                {slide.title}
                            </h1>

                            <p className="text-base mb-8 md:pl-28 max-w-[43rem]">
                                {slide.subtitle}
                            </p>

                            <div className="w-full md:pl-28">
                                <input
                                    type="text"
                                    placeholder="Zip Code"
                                    className="px-4 py-3 md:w-[45%] w-80   rounded-[15px] bg-white text-black placeholder:text-black  placeholder:font-semibold placeholder:text-sm focus:outline-none"
                                />
                            </div>

                            <div className="md:pl-28 mt-4">
                                <button className="px-6 py-3  md:w-[35.5rem] w-80 bg-blue-2 text-white  rounded-full  ">
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};