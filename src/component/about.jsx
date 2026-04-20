import React from 'react'
import img4 from '../assets/images/5.webp'
import img3 from '../assets/images/6.webp'

import { CheckIcon } from '@heroicons/react/16/solid'
export default function About() {
    return (
        <div className='container mx-auto max-w-6xl  px-4'>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-center">
                {/* Text Column */}
                <div className="md:col-span-6">
                    <p className='bg-black text-white rounded-md w-24 px-2 '>About us </p>
                    <h1 className="text-4xl font-bold mb-4">
                        Driven by Protection, Trust,<br /> and Care
                    </h1>
                    <p className="text-gray-2 max-w-full">
                        At our core we are committed to delivering more than just auto insurance.
                        We provide dependable protection, lasting trust, and genuine care for every
                        driver and family we serve. From personalized coverage options to flexible
                        payment plans, our goal is to make insurance simple, affordable, and tailored
                        to your unique needs. With a dedicated team of experts by your side, we ensure
                        that every claim is handled with fairness and efficiency, giving you complete
                        peace of mind on the road. For us it is not only about insuring your car,
                        it is about safeguarding your journey and the people who matter most to you.
                    </p>
                </div>

                {/* Image Column */}
                <div className="md:col-span-6">
                    <img src={img4} alt="insurance" className="w-full h-80  rounded-3xl border-4 border-blue-1" />
                </div>
            </div>



            <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-center mt-10">
                {/* Image Column */}
                <div className="md:col-span-6 ">
                    <img src={img3} alt="insurance" className="w-full h-72  rounded-3xl border-4 border-blue-1" />
                </div>
                {/* Text Column */}
                <div className="md:col-span-6">
                    <h1 className="text-4xl font-bold mb-4">
                        Comprehensive Auto <br /> Insurance Solutions
                    </h1>
                    <p className="text-gray-2 max-w-full">
                        Our auto insurance solutions protect you, your car, and your loved ones with flexible options and affordable plans, giving you peace of mind on every journey.
                    </p>
                    <ul className='py-5'>
                        <li className='text-gray-2 flex gap-6'><span><CheckIcon className='text-blue-1 w-6 h-6' /></span> Personalized coverage for every driver</li>
                        <li className='text-gray-2 flex gap-6 py-2'><span><CheckIcon className='text-blue-1 w-6 h-6' /></span>Quick and fair claims support</li>
                        <li className='text-gray-2 flex gap-6'><span><CheckIcon className='text-blue-1 w-6 h-6' /></span>Flexible plans that fit your budget</li>
                    </ul>
                    <button className='bg-blue-1 text-black font-bold px-6 py-4 rounded-full hover:bg-blue-2 hover:text-white'>About Us</button>
                </div>


            </div>

        </div>
    )
}
