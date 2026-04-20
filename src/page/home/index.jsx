import React from 'react'
import Slider from '../../common/carsousel'
import { slides } from '../../constant'
import img1 from '../../assets/images/1.webp'
import { FeaturesSection } from '../../common/cards'
import About from '../../component/about'
import Trusted from '../../component/trusted'
import Insurance from '../../component/insurance'
import Offer from '../../component/offer'
import QuoteFormPage from '../../component/quoteform'
import CallToActionSection from '../../component/calltoaction'
import img2 from '../../assets/images/16.png';
import img3 from '../../assets/images/15.png';
import FAQSection from '../../component/faq'
function Home() {
    return (
        <div>
            <div className="relative overflow-hidden">

                <div className="relative container md:px-14 px-4  rounded-3xl">
                    <Slider slides={slides} />
                </div>
                <img src={img2} alt='image' className='absolute top-0 md:left-28 left-10 z-30  ' />
                <img src={img3} alt='image' className=' md:absolute md:right-14 md:-bottom-[1px] z-20  md:block hidden ' />
            </div>
            <FeaturesSection />
            <About />
            <CallToActionSection />
            <Trusted />
            <Insurance />
            <Offer />
            <QuoteFormPage />
            <FAQSection />


        </div>
    )
}

export default Home
