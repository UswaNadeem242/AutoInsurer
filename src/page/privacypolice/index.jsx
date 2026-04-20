import React from 'react'
import img2 from '../../assets/images/16.png';
import img3 from '../../assets/images/15.png';
import { privacySections } from '../../constant';
function PrivacyPolice() {
    return (
        <div>
            <div className='relative overflow-hidden'>
                <div className='container md:px-14 px-4  '>
                    <div className="relative w-full md:h-[30rem] h-80 overflow-hidden rounded-[50px_50px_50px_50px]">

                        <div className="absolute inset-0  bg-blue-1"></div>

                        {/* Text Content */}
                        <div className="relative z-10  py-28 flex flex-col justify-center h-full px-6 md:px-12 lg:px-24 text-white">
                            <h2 className="text-3xl md:text-6xl font-extrabold mb-4">Privacy Policy
                            </h2>
                            <p className="text-sm md:text-xl font-normal max-w-xl">
                                We protect your personal information and keep your data safe with our Privacy Policy, ensuring transparency and trust in every interaction.

                            </p>
                        </div>
                    </div>
                </div>
                <img src={img2} alt='image' className='absolute top-0 left-28 z-30' />
                <img src={img3} alt='image' className=' md:absolute md:right-14 md:-bottom-[1px] z-20   md:block hidden ' />
            </div>
            <section className="md:py-16 py-8 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <p className="text-gray-2 mb-10  text-base font-normal">
                        At GoAutoInsurer, we value your trust and are committed to protecting your privacy.
                        This Privacy Policy explains how we collect, use, and safeguard your personal information
                        when you visit our website or use our services.
                    </p>
                    {privacySections?.map((section, index) => (
                        <div key={index} className="mb-4">
                            <h2 className="text-2xl font-extrabold text-black mb-4">
                                {section.title}
                            </h2>
                            <p className="text-gray-2  text-base  mb-2">
                                {section.description}
                            </p>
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
                    <h6 className='text-gray-2 font-bold'> GoAutoinsurer
                    </h6>
                    <p className='text-gray-2'>  Email:<span className='text-blue-2 underline'>Info@goautoinsurer.com</span> </p>
                    <p className='text-gray-2'>    Phone: <span className='text-blue-2 underline'>+1(800) 947 - 8070</span> </p>
                </div>
            </section>
        </div>
    )
}

export default PrivacyPolice
