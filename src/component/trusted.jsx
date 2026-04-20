import React from 'react'
import img1 from '../assets/images/7.webp'
import img2 from '../assets/images/8.png'
import img3 from '../assets/images/9.png'

export default function Trusted() {
    return (
        <> <div className='container mx-auto max-w-6xl  px-4 my-10'>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-center mt-10">
                {/* Image Column */}
                <div className="md:col-span-6">
                    <img src={img1} alt="insurance" className="w-full h-72  object-cover rounded-3xl  border-8 border-blue-1 " />
                </div>
                {/* Text Column */}
                <div className="md:col-span-6">
                    <p className='bg-black text-white rounded-md w-40 px-2 '>Why Choose Us </p>

                    <h1 className="text-3xl font-bold mb-4">
                        Trusted Insurance That <br />Puts You First
                    </h1>
                    <p className="text-gray-1 max-w-full">
                        We make auto insurance simple, affordable, and reliable with personalized plans, flexible payment options, and expert support. Our focus is on protecting your car, your family, and your peace of mind every mile of the way.
                    </p>
                </div>
            </div>
        </div>      <section className="py-16 bg-white">
                <div className="container max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-center items-center gap-16 max-w-7xl relative">

                        {/* Hidden on mobile, visible on md+ */}
                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-300 -translate-x-1/2"></div>

                        {/* Email Card */}
                        <div className="text-center relative z-10">
                            <div className="w-32 h-32 mx-auto mb-6 bg-blue-1 rounded-3xl flex items-center justify-center">
                                <img
                                    src={img2}
                                    alt="Email Icon"
                                    className="w-20 h-20 object-contain"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Email Us At</h3>
                            <a href="mailto:info@goautoinsurer.com" className="text-2xl font-bold text-blue-1 ">
                                info@goautoinsurer.com
                            </a>
                        </div>

                        {/* Phone Card */}
                        <div className="text-center relative z-10">
                            <div className="w-32 h-32 mx-auto mb-6 bg-blue-1 rounded-3xl flex items-center justify-center">
                                <img
                                    src={img3}
                                    alt="Call Icon"
                                    className="w-20 h-20 object-contain"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Call Us for Any Questions</h3>
                            <a href="tel:+18009478070" className="text-2xl font-bold text-blue-1  ">
                                +1 (800) 947-8070
                            </a>
                        </div>
                    </div>
                </div>
            </section>












        </>


    )
}
