import React from 'react'
import img20 from '../../assets/images/20.png';
import img2 from '../../assets/images/16.png';
import img3 from '../../assets/images/15.png';
function ContactPage() {
    return (
        <>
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
                            <h2 className="text-3xl md:text-5xl font-bold mb-4">Contact Us</h2>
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

            <div className='container mx-auto'>
                <div className="flex flex-col md:flex-row gap-6 justify-center items-center my-12 px-4 w-full md:w-2/3 mx-auto">
                    {/* Email Card */}
                    <div className="flex flex-col items-center bg-blue-50 border border-blue-300 rounded-xl p-6 w-full">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-200 mb-3">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-6 h-6 text-blue-2"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 2v.01L12 13 4 6.01V6h16zM4 18V8l8 5 8-5v10H4z" />
                            </svg>
                        </div>
                        <h3 className="text-blue-400 font-semibold text-xl mb-1">Email Us At</h3>
                        <p className="text-blue-2  text-xl font-bold">info@goautoinsurer.com</p>
                    </div>

                    {/* Call Card */}
                    <div className="flex flex-col items-center bg-blue-50 border border-blue-300 rounded-xl p-6 w-full">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-200 mb-3">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-6 h-6 text-blue-2"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21 11.72 11.72 0 003.64.58 1 1 0 011 1v3.5a1 1 0 01-1 1C9.16 21.5 2.5 14.84 2.5 6a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.47.58 3.64a1 1 0 01-.21 1.11l-2.2 2.2z" />
                            </svg>
                        </div>
                        <h3 className="text-blue-1 font-semibold text-xl mb-1">Call Us At</h3>
                        <p className="text-blue-2  text-xl font-bold">+1 (800) 947-8070</p>
                    </div>
                </div>
            </div>

            {/* Centered contact form (reference design) */}
            <div className='md:px-0 px-4'>
                <div className="max-w-2xl mx-auto bg-blue-5 rounded-3xl   p-8 md:p-12 my-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-center text-black mb-4">We're Here to Help</h2>
                    <p className="text-center text-gray-2  max-w-2xl mx-auto mb-8">
                        Have questions or need support? Our dedicated team is always ready to assist you. Reach out to us anytime, and we'll make sure you get the guidance and answers you need.
                    </p>

                    <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="First Name" className="px-5 py-3 rounded-full md:rounded-full bg-white placeholder-gray-400 focus:outline-none" />
                        <input type="text" placeholder="Last Name" className="px-5 py-3 rounded-full md:rounded-full bg-white placeholder-gray-400 focus:outline-none" />

                        <input type="email" placeholder="Email" className="px-5 py-3 rounded-full bg-white placeholder-gray-400 focus:outline-none" />
                        <input type="tel" placeholder="Phone" className="px-5 py-3 rounded-full bg-white placeholder-gray-400 focus:outline-none" />

                        <textarea placeholder="Message" className="md:col-span-2 w-full min-h-[120px] px-5 py-4 rounded-2xl bg-white placeholder-gray-400 focus:outline-none"></textarea>

                        <div className="md:col-span-2">
                            <button type="submit" className="w-full bg-blue-2 text-white font-semibold py-4 rounded-full shadow-lg">Send</button>
                        </div>
                    </form>
                </div>
            </div>



        </>

    )
}

export default ContactPage
