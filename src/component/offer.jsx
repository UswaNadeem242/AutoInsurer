import React from 'react'
import img4 from '../assets/images/10.webp'
import img5 from '../assets/images/12.png'
import img6 from '../assets/images/13.png'
import img7 from '../assets/images/14.png'
import img8 from '../assets/images/11.webp'


export default function Offer() {
    return (
        <div className='my-20'>
            <div className='container mx-auto max-w-6xl  px-4'>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-center">
                    {/* Text Column */}
                    <div className="md:col-span-6">
                        <p className='bg-black text-white rounded-md w-36 px-2 mb-6'>What We Offer </p>
                        <h1 className="text-3xl font-bold mb-4">
                            Comprehensive and <br />Flexible Auto Insurance
                        </h1>
                        <p className="text-gray-2 max-w-full">
                            We provide auto insurance solutions designed to protect you, your vehicle, and your loved ones. Our policies combine flexibility, affordability, and reliable coverage so you can drive with confidence, knowing we’ve got you covered on every journey.We’re committed to making insurance simple, transparent, and tailored to your needs, so you can focus on the road ahead.
                        </p>
                    </div>
                    {/* Image Column */}
                    <div className="md:col-span-6">
                        <img src={img4} alt="insurance" className="w-full h-80  rounded-3xl border-4 border-blue-1" />
                    </div>
                </div>





                <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-center mt-6">
                    {/* Text Column */}
                    <div className="md:col-span-6">
                        <ul className='pl-0'>
                            <li className='flex  gap-4 '>
                                <span className="w-20 h-20 rounded-full  overflow-hidden bg-blue-1 flex items-center justify-center shrink-0">
                                    <img
                                        src={img5}
                                        alt="img"
                                        className="w-12 h-12 object-contain"
                                    />
                                </span>


                                <div>
                                    <h4 className='text-xl font-bold pb-4'> Smart Protection Plans</h4>
                                    <p className='text-gray-2'>Protect your car and wallet with flexible insurance options. From basic coverage to full protection, we keep you prepared for the unexpected.</p>
                                </div>
                            </li>
                            <li className='flex  gap-4 py-4'>


                                <span className="w-20 h-20 rounded-full overflow-hidden bg-blue-1 flex items-center justify-center shrink-0">
                                    <img
                                        src={img6}
                                        alt="img"
                                        className="w-12 h-12 object-contain"
                                    />
                                </span>
                                <div>
                                    <h4 className='text-xl font-bold pb-4'>Coverage That Fits Your Life</h4>
                                    <p className='text-gray-2'>Whether it’s daily commutes, weekend adventures, or family trips, our plans adapt to your driving habits and lifestyle.</p>
                                </div>
                            </li>
                            <li className='flex  gap-4'>


                                <span className="w-20 h-20 rounded-full overflow-hidden bg-blue-1 flex items-center justify-center shrink-0">
                                    <img
                                        src={img7}
                                        alt="img"
                                        className="w-12 h-12 object-contain"
                                    />
                                </span>
                                <div>
                                    <h4 className='text-xl font-bold pb-4'>Support You Can Count On</h4>
                                    <p className='text-gray-2'>Rely on our experienced team for fast claims support, clear policy guidance, and peace of mind every step of the way.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    {/* Image Column */}
                    <div className="md:col-span-6">
                        <img src={img8} alt="insurance" className="w-full h-80  rounded-3xl border-4 border-blue-1" />
                    </div>
                </div>

            </div>



        </div>
    )
}
