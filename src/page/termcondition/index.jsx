import React from 'react'

import img2 from '../../assets/images/16.png';
import img3 from '../../assets/images/15.png';
import { privacySections, termSections } from '../../constant';
function TermandCondition() {
    return (
        <div>
            <div className='relative overflow-hidden'>
                <div className='container md:px-14 px-4 '>
                    <div className="relative w-full  md:h-[30rem] h-80 overflow-hidden rounded-[50px_50px_50px_50px]">
                        <div className="absolute inset-0  bg-blue-1"></div>
                        {/* Text Content */}
                        <div className="relative z-10  py-28 flex flex-col justify-center h-full px-6 md:px-12 lg:px-24 text-white">
                            <h2 className="text-3xl md:text-6xl font-extrabold mb-4">Terms <span className='md:text-6xl'>& <br /></span> Conditions
                            </h2>
                            <p className="text-sm md:text-xl max-w-xl">
                                Our Terms and Conditions outline the rules, responsibilities, and guidelines for using Auto Insurance, ensuring clarity, trust, and transparency in every service we provide.
                            </p>
                        </div>
                    </div>
                </div>
                {/* Top-left decorative curve (notch) */}
                <img src={img2} alt='image' className='absolute top-0 left-28 z-30   ' />
                {/* Bottom-right big rounded curve */}
                <img src={img3} alt='image' className=' md:absolute md:right-14 md:-bottom-[1px] z-20  md:block hidden ' />
            </div>
            <section className="md:py-16 py-8  bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <p className="text-gray-2 mb-10  text-sm">
                        Welcome to GoAutoinsurer. By accessing or using our website and services, you agree to comply with and be bound by the following Terms and Conditions. Please read them carefully.
                    </p>

                    {termSections?.map((section, index) => (
                        <div key={index} className="mb-4">
                            <h2 className="text-lg font-extrabold text-black mb-4">
                                {section.title}
                            </h2>

                            <ul className="space-y-2">
                                {section.items.map((item, itemIndex) => (
                                    <li key={itemIndex} className="flex items-start">
                                        <span className="text-blue-2 mr-3 mt-1">•</span>
                                        <span className="text-gray-2">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                        </div>
                    ))}
                    <h6 className='text-gray-2 font-bold'> Go Auto Insurer
                    </h6>
                    <p className='text-gray-2'>Email: <span className='text-blue-2 underline'>Info@goautoinsurer.com</span> </p>
                    <p className='text-gray-2'>Phone: <span className='text-blue-2 underline'>+1(800) 947 - 8070</span> </p>
                </div>
            </section>
        </div>
    )
}

export default TermandCondition
