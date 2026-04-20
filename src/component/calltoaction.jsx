// CallToActionSection.jsx (Separate reusable component)
import React from 'react';
import img8 from '../assets/images/17.webp';
import img2 from '../assets/images/15.png';

export const CallToActionSection = () => {
  return (
    <section className="md:py-16 px-4">
      <div className="mx-auto">
        <div className="relative overflow-hidden"> 
          <div className=" flex items-center justify-center p-4">
            <div className="w-full  mx-auto"> 
              <div className='absolute bottom-4 z-50'>
                <img src={img2} alt='image' className="-scale-x-100 md:block hidden" />
              </div>
              <div className='absolute top-4  right-4 z-50'>
                <img src={img2} alt='image' className="-scale-x-100 rotate-180" />
              </div>

              {/* Main Card with clip-path */}
              <div
                className="relative bg-blue-1 rounded-[50px] overflow-hidden"
                style={{
                  clipPath: 'url(#organicShape)'
                }}
              >
                {/* Content */}
                <div className="px-8 md:px-16 py-16 md:py-28 text-center ">
                  <h1 className="text-lg md:text-5xl font-extrabold leading-tight text-gray-900 pt-10">
                    Get Your Free Auto Insurance
                    <br />
                    Quote Today
                  </h1>

                  <p className="mt-6 md:mt-8 text-base text-gray-800 max-w-3xl mx-auto leading-relaxed">
                  Protect your car and family with reliable coverage that fits your needs, keeps you secure on every journey, and gives you lasting peace of mind on the road.
                  </p>

                  {/* CTA Button */}
                  <div className="mt-10 md:mt-12">
                    <button className="bg-white  hover:bg-blue-2  hover:text-white font-semibold text-base  px-4 md:px-6 py-3 md:py-4 rounded-full  ">
                      Get a Quote
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>


         
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;