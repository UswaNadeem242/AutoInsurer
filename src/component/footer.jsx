import React from 'react'
import logo from '../assets/images/flogo.png'
import img1 from '../assets/images/15.png';
import Facebookicon from '../assets/icons/facebook';
import FacebookIcon from '../assets/icons/facebook';
import InstagramIcon from '../assets/icons/instgarm';
import { ChevronRightIcon } from '@heroicons/react/16/solid';
import { Link } from 'react-router-dom';
const Footer = () => {
    return (
        <footer className="relative ">
            <div className='absolute top-0'>
                <Link to="/"> <img src={img1} alt='image' className="rotate-180" />
                </Link>
            </div>
            <div className="bg-[#07364f] text-sky-200 rounded-tr-[80px]">
                <div className="max-w-7xl mx-auto px-6 pt-48 pb-20">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="md:space-y-6 space-y-4">
                            <img src={logo} alt="GoAuto insurer" className="w-48" />
                            <p className="max-w-sm text-white">
                                Auto Insurance delivers trusted coverage and personalized service to keep you protected on every journey.                            </p>
                            <div className="flex items-center gap-4 text-sky-200">
                                <Link to="https://www.facebook.com/goautoinsurer" className="">
                                    <FacebookIcon />
                                </Link>
                                <Link to="#" className=" ">
                                    <InstagramIcon />
                                </Link>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-2xl font-extrabold text-sky-200 mb-4">Useful Links</h4>
                            <ul className="space-y-5 text-white ">
                                <Link to="/">
                                    <li className='flex gap-2 items-center'> <span> <ChevronRightIcon className='w-5 h-5 text-blue-1' /></span>Home</li>
                                </Link>
                                <Link to="/about">
                                    <li className='flex gap-2 items-center py-2'> <span> <ChevronRightIcon className='w-5 h-5 text-blue-1' /></span>About</li>
                                </Link>
                                <Link to="/contact">
                                    <li className='flex gap-2 items-center'> <span> <ChevronRightIcon className='w-5 h-5 text-blue-1' /></span>Contact</li>
                                </Link>

                            </ul>
                        </div>

                        <div>
                            <h4 className="text-2xl font-extrabold text-sky-200 mb-4">Legal Links</h4>
                            <ul className="space-y-3 text-white">
                                <Link to="/privacy">
                                    <li className='flex gap-2 items-center'> <span> <ChevronRightIcon className='w-5 h-5 text-blue-1' /></span>Privacy Policy</li>
                                </Link>
                                <Link to="/terms-and-conditions" className=''>
                                    <li className='flex gap-2 items-center pt-2'> <span> <ChevronRightIcon className='w-5 h-5 text-blue-1' /></span>Terms &amp; Conditions</li>
                                </Link>

                            </ul>
                        </div>

                        <div>
                            <h4 className="text-2xl font-extrabold text-sky-200 mb-4">Contact Info</h4>
                            <ul className="space-y-4 text-white">
                                <li className="flex items-center gap-3">


                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-none"><path d="M6.6 10.2a15.5 15.5 0 0 0 7.2 7.2l2.1-2.1a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10 21 3 14 3 4a1 1 0 0 1 1-1h2.6a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6.2.4 0 .8-.2 1l-2.4 2.6z" fill="#7dd3fc" /></svg> +1 (800) 947-8070</li>
                                <li className="flex items-center gap-3">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-none"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="#7dd3fc" /></svg> info@goautoinsurer.com</li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-12 text-sm  text-center text-white">
                        <p>Copyright 2025 © GoAutoInsurer. All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
