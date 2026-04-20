import React from 'react'
import img20 from '../../assets/images/22.webp';
import img2 from '../../assets/images/16.png';
import img3 from '../../assets/images/15.png';
import CounterCard from '../../common/cards/countercard';
import img4 from '../../assets/images/23.webp';
import img5 from '../../assets/images/24.webp';
import img6 from '../../assets/images/12.png';
import img7 from '../../assets/images/13.png';
import Trusted from '../../component/trusted';
import CallToActionSection from '../../component/calltoaction';
function AboutPage() {
    return (
        <div>

            <div className='relative overflow-hidden'>
                <div className='container md:px-14 px-4  '>
                    <div className="relative w-full  h-64 md:h-80 lg:h-96 overflow-hidden rounded-[50px_50px_50px_50px]">
                        <img
                            src={img20}
                            alt="Contact Background"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/55"></div>
                        {/* Text Content */}
                        <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-12 lg:px-24 text-white">
                            <h2 className="text-3xl md:text-6xl font-extrabold mb-4">About Us    </h2>
                            <p className="text-sm md:text-lg max-w-xl">
                                Discover how reliable, flexible auto insurance can keep you and your loved ones protected on every journey.

                            </p>
                        </div>
                    </div>
                </div>
                {/* Top-left decorative curve (notch) */}
                <img src={img2} alt='image' className='absolute top-0 left-28 z-30  ' />
                {/* Bottom-right big rounded curve */}
                <img src={img3} alt='image' className=' md:absolute md:right-14 md:-bottom-[1px] z-20   md:block hidden ' />
            </div>


            <div className="container max-w-7xl  mx-auto md:px-20  px-8 md:py-12 py-6">
                <div className="grid grid-cols-12 md:grid-cols-6 gap-4 items-start">

                    {/* Left Column */}
                    <div className="col-span-12  md:col-span-3  md:pl-10">
                        <h1 className=" text-3xl md:text-4xl font-bold text-black mb-4">
                            Trusted Advice <br />from Experienced Insurance Experts
                        </h1>
                    </div>

                    {/* Right Column */}
                    <div className="col-span-12 md:col-span-3">
                        <h3 className="text-black text-lg md:text-lg font-medium md:w-[41rem]">
                            Your peace of mind comes first. We focus on a customer-first approach, making sure your insurance needs are fully met and your experience is smooth and worry-free. Our services are designed to provide personalized support and guidance every step of the way.
                        </h3>

                        <p className='text-gray-2 text-base mt-5 md:w-[41rem] border-l-4 border-blue-2 pl-6'>From choosing the right coverage to understanding every detail of your policy, we provide clear, reliable guidance and personalized support at every step. Our goal is to ensure you feel confident, informed, and fully protected on every journey.</p>
                    </div>

                </div>
                <CounterCard />
            </div>

            <section className="md:py-16 bg-white">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 items-start">

                        {/* Left Side - Text Content */}
                        <div className="col-span-1 space-y-4 ">
                            <span className="inline-block bg-black text-white px-6 py-2 rounded-md  text-sm font-semibold">
                                About Us
                            </span>

                            <h1 className="text-4xl font-bold text-black ">
                                Protecting You, Every <br />Single Mile
                            </h1>

                            <p className="text-gray-2 text-base  md:w-[33rem] ">
                                Our mission is to provide dependable, flexible, and affordable auto insurance solutions that protect drivers, their vehicles, and their families.
                                We are committed to delivering personalized coverage, transparent guidance, and exceptional support, ensuring every client can drive with confidence and peace of mind.
                            </p>

                            <div className="space-y-8">
                                {/* Smart Protection Plans */}
                                <div className="flex items-start space-x-4">
                                    <div className="bg-blue-1 rounded-full md:p-3 shrink-0 md:block hidden">
                                        <img src={img6} alt='image ' />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-extrabold text-black  mb-2">Smart Protection Plans</h3>
                                        <p className="text-gray-2 w-96 text-base">
                                            Protect your car and wallet with flexible insurance options. From basic coverage to full protection, we keep you prepared for the unexpected.
                                        </p>
                                    </div>
                                </div>

                                {/* Coverage That Fits Your Life */}
                                <div className="flex items-start space-x-4">
                                    <div className="bg-blue-1 rounded-full p-3 shrink-0 md:block hidden">
                                        <img src={img7} alt='image ' />

                                    </div>
                                    <div>
                                        <h3 className="text-lg font-extrabold text-black mb-2">Coverage That Fits Your Life</h3>
                                        <p className="text-gray-2 w-96 text-base">
                                            Whether it's daily commutes, weekend adventures, or family trips, our plans adapt to your driving habits and lifestyle.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Image & Vision Card */}
                        <div className="space-y-8 px-4">
                            <div className='grid md:grid-cols-6 grid-col-1 gap-8'>
                                <div className='col-span-3'>
                                    <div className="relative rounded-3xl overflow-hidden shadow-xl h-[36rem]">
                                        <img
                                            src={img5}
                                            alt="Hand holding car keys and clipboard"
                                            className="md:mt-0 mt-5 w-full h-auto object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                    </div>
                                </div>
                                <div className='col-span-3'>
                                    <div>
                                        <h2 className="text-xl font-bold text-black">
                                            Steering Toward a Safer Tomorrow
                                        </h2>
                                        <p className="text-gray-2 text-base my-4">
                                            Our vision is to make auto insurance simple, accessible, and trustworthy for every driver. We strive to combine innovation, transparency,
                                            and personalized service to ensure that everyone can feel secure and confident on the road.
                                        </p>
                                    </div>
                                    <div className="">
                                        <img
                                            src={img4}
                                            alt="Shield with car illustration"
                                            className="rounded-3xl  md:w-[75%] mb-6"
                                        />
                                    </div>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </section>

            <div>
                <CallToActionSection />
                <Trusted />
            </div>
        </div>
    )
}

export default AboutPage
