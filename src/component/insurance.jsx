import React from 'react'
import img4 from '../assets/images/9.webp'

export default function Insurance() {
    return (
        <div>
            <div className='container mx-auto max-w-6xl  px-4'>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-center">
                    {/* Text Column */}
                    <div className="md:col-span-6">
                        <p className='bg-black text-white  font-bold rounded-md w-32 px-2 '>Road Shield </p>
                        <h1 className="text-3xl font-bold mb-4">
                            Smart Auto Insurance <br /> Coverage
                        </h1>
                        <p className="text-gray-2 max-w-full">
                            Flexible auto insurance to keep you, your car, and family protected on every journey.
                        </p>
                    </div>
                    {/* Image Column */}
                    <div className="md:col-span-6">
                        <div className="grid grid-cols-1 md:grid-cols-2  gap-8  mx-auto">
                            {/* Card 1: Custom Auto Coverage */}
                            <div className="bg-blue-1   rounded-3xl py-9 px-4   shadow-lg  ">
                                <h3 className="text-3xl font-bold text-black hover:text-blue-3   text-start mb-4">Vehicle Protection</h3>
                                <p className="text-base text-start">
                                    Health insurance helps reduce the financial burden of healthcare for individuals and families.                                    </p>
                            </div>
                            {/* Card 1: Custom Auto Coverage */}
                            <div className="bg-blue-2  rounded-3xl py-9 px-4   shadow-lg ">
                                <h3 className="text-3xl font-bold text-start mb-4  text-white hover:text-blue-1">Liability <br /> Coverage</h3>
                                <p className="text-base  text-white text-start">
                                    Protect yourself against costs from injuries or damages caused to others while driving.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-4 gap-8 items-center my-14'>
                    <div className='bg-[#ebf8ff] py-12 px-9  rounded-3xl'>
                        <h3 className='text-3xl font-bold text-black hover:text-blue-3   text-start mb-4'>Collision Coverage</h3>
                        <p className='text-base  text-black text-start'>
                            Get financial support for repairs or replacement if your car is damaged in an accident.
                        </p>
                    </div>
                    <div className='bg-blue-1 py-12 px-9 rounded-3xl'>
                        <h3 className='text-3xl font-bold text-start mb-4  text-black hover:text-blue-3'>Full Coverage</h3>
                        <p className='text-base  text-black text-start'>
                            Stay secure against fire, theft, vandalism, and natural disasters beyond basic accidents.                        </p>
                    </div>
                    <div className='bg-blue-2 py-12 px-9 rounded-3xl'>
                        <h3 className='text-3xl font-bold text-white hover:text-blue-3   text-start mb-4'>Uninsured Protection</h3>
                        <p className='text-base  text-white text-start'>
                            Drive with confidence knowing you’re covered even if the other driver has no insurance.                        </p>
                    </div>
                    <div
                        className="py-7 px-9 rounded-3xl"
                        style={{
                            backgroundColor: '#ebf8ff',       // keeps your color
                            backgroundImage: `url(${img4})`, // adds image
                            backgroundSize: 'cover',          // makes image cover the div
                            backgroundPosition: 'center',     // centers the image
                            backgroundRepeat: 'no-repeat',    // prevents tiling
                        }}
                    >
                        <h3 className="text-3xl font-bold text-white hover:text-blue-3 text-start mb-4">
                            Need <br />Help?
                        </h3>
                        <p className="text-base text-white text-start">
                            Our support team is always ready to guide you anytime with quick answers and reliable assistance.
                        </p>
                        <p className='text-2xl font-bold text-blue-1 text-start pt-3'>+1(800)9478070
                        </p>
                    </div>
                </div>
                <div className='flex justify-center'>
                    <button className='bg-blue-1  text-black font-bold px-6 py-4 rounded-full hover:bg-blue-2 hover:text-white'>Get a Quote</button>
                </div>
            </div>






        </div>
    )
}
