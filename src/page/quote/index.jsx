import React from 'react'
import img20 from '../../assets/images/21.webp';
import img2 from '../../assets/images/16.png';
import img3 from '../../assets/images/15.png';
import Phonicon from '../../assets/icons/phonicon';
import Envelope from '../../assets/icons/envelope';
import FacebookIcon from '../../assets/icons/facebook';
import InstagramIcon from '../../assets/icons/instgarm';
import { Link } from 'react-router-dom';
function QuotePage() {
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
                            <h2 className="text-3xl md:text-5xl font-bold mb-4">Get A Quote</h2>
                            <p className="text-sm md:text-xl max-w-xl">
                                Looking for the right coverage at the best price? Get a personalized quote in just a few clicks—quick, simple, and tailored to your needs.
                            </p>
                        </div>
                    </div>
                </div>
                {/* Top-left decorative curve (notch) */}
                <img src={img2} alt='image' className='absolute top-0 left-28 z-30  ' />
                {/* Bottom-right big rounded curve */}
                <img src={img3} alt='image' className=' md:absolute md:right-14 md:-bottom-[1px] z-20   md:block hidden ' />
            </div>
            <div className="grid grid-cols-12 gap-8 items-start container max-w-7xl  mx-auto md:px-14 px-4 pt-16 mb-24 ">

                {/* LEFT CONTENT */}
                <div className="col-span-12 lg:col-span-6">
                    <h2 className="text-black text-2xl font-extrabold mb-2">
                        Your Quote Your Way
                    </h2>
                    <p className="text-gray-2 mb-6">
                        Get a quote that’s tailored to your unique needs, giving you the flexibility,
                        confidence, and control to choose the coverage that works best for you.
                    </p>
                    <div>
                        <div className='flex  items-center md:gap-8 gap-2 '>
                            <div className=" flex items-center ">
                                <span className="bg-blue-1 rounded-[50px] md:p-10 p-7  flex items-center transition-shadow">
                                    <Envelope className="w-10 h-10 " />
                                </span>
                            </div>
                            <div>
                                <h6 className='text-base hover:text-black text-blue-1 font-semibold'>email</h6>
                                <p className='md:text-2xl  text-base text-blue-2 font-extrabold'>Info@goautoinsurer.com</p>
                            </div>
                        </div>
                        <div className='flex  items-center md:gap-8  gap-2 mt-8'>
                            <div className="flex   items-center">
                                <span className="bg-blue-1 rounded-[50px] md:p-10 p-7 flex items-center transition-shadow">
                                    <Phonicon className="w-10 h-10 " />
                                </span>
                            </div>
                            <div>
                                <h6 className='text-base hover:text-black text-blue-1 font-semibold'>Phone</h6>
                                <p className='md:text-2xl text-base  text-blue-2 font-extrabold'>
                                    +1 (800) 947-8070</p>
                            </div>
                        </div>
                    </div>
                    <p className='text-gray-2 mt-4'>Stay connected with us through our social channels to get the latest updates, helpful tips, and important news because we’re always here for you.</p>
                    <div className='flex  items-center gap-12 mt-6'>
                        <h3 className="text-2xl font-semibold ">Follow Us</h3>

                        <div className="flex items-center gap-4">
                            <Link to='https://www.facebook.com/goautoinsurer'>  <FacebookIcon
                                className="w-12 h-12 flex items-center justify-center rounded-full text-white bg-blue-2"
                            />
                            </Link>
                            <Link to='#'> <InstagramIcon
                                className="w-12 h-12 flex items-center justify-center rounded-full text-white bg-blue-2"
                            />
                            </Link>
                        </div>
                    </div>
                </div>
                {/* RIGHT FORM */}
                <div className="col-span-12 lg:col-span-6">
                    <div className=" md:pt-0 pt-10 lg:pl-16">
                        <div className="bg-blue-1 rounded-3xl p-8 shadow-2xl">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
                                Complete the form below
                            </h2>
                            <p className="text-gray-2 text-[10px] text-center mb-10 italic">
                                Get your personalized auto insurance quote in minutes and find coverage that fits you.
                            </p>
                            <form className="space-y-6">
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    className="w-full px-6 py-4 rounded-3xl bg-white  placeholder:text-black focus:outline-none"
                                />
                                <input
                                    type="text"
                                    placeholder="Last Name"
                                    className="w-full px-6 py-4 rounded-3xl bg-white  placeholder:text-black focus:outline-none"
                                />
                                <input
                                    type="text"
                                    placeholder="Zip Code*"
                                    className="w-full px-6 py-4 rounded-3xl bg-white  placeholder:text-black focus:outline-none"
                                />
                                <input
                                    type="tel"
                                    placeholder="(123) 456-7890"
                                    className="w-full px-6 py-4 rounded-3xl bg-white  placeholder:text-black focus:outline-none"
                                />
                                <div className="bg-white rounded-2xl p-4 flex items-start space-x-3">
                                    <input type="checkbox" className="mt-1" />
                                    <p className="text-sm text-gray-2">
                                        By proceeding with your quote, you are providing express consent that you may be contacted by telephone
                                        (via call and/or text messages) and/or email for marketing purposes by GoAutoInsurer.
                                    </p>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-blue-2 text-white font-bold py-4 rounded-full "
                                >
                                    Submit
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

            </div>


        </div>
    )
}

export default QuotePage
