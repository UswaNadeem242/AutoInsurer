import img2 from '../../assets/images/2.webp';
import img3 from '../../assets/images/3.webp';
import img4 from '../../assets/images/4.webp';

export const FeaturesSection = () => {
    return (
        <section className="md:py-16 py-8  ">
            <div className="container mx-auto px-4 max-w-6xl  text-center">
                <h2 className="md:text-5xl text-2xl font-extrabold text-gray-900 mb-4">
                    Safeguard Your Drive with<br /> Customized Auto Coverage
                </h2>
                <p className="text-gray-600  max-w-3xl mx-auto mb-12">
                    Protect your car and loved ones with our reliable auto insurance solutions. Whether you need full coverage, liability protection, or flexible plans, we provide personalized policies to keep you safe on every journey.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-4  gap-8  mx-auto">
                    {/* Card 1: Custom Auto Coverage */}
                    <div className="bg-blue-950 text-white rounded-3xl p-6   shadow-lg md:h-96 h-80">
                        <h3 className="text-2xl font-bold text-start mb-4 mt-10">Custom Auto Coverage</h3>
                        <p className="text-base text-start">
                            Get protection designed around your car, lifestyle, and driving needs, ensuring safety and peace of mind on every journey.
                        </p>
                    </div>

                    {/* Card 2: Trusted Protection - with image background */}
                    <div
                        className="rounded-3xl md:mt-16 text-white bg-cover bg-center relative overflow-hidden p-6 shadow-lg h-80"
                        style={{
                            backgroundImage: `url(${img2})`
                        }}
                    >
                        <div className="absolute inset-0 bg-black/50"></div> {/* Dark overlay for text readability */}
                        <div className="relative z-10">
                            <h3 className="text-2xl  text-start font-bold mb-4 mt-6">Trusted Protection</h3>
                            <p className="text-base text-start">
                                Count on reliable coverage with claims handled quickly and fairly,
                                giving you confidence and security when you need it most.
                            </p>
                        </div>
                    </div>

                    {/* Card 3: Combined Flexible Payments + Expert Support */}
                    <div className="bg-blue-100 rounded-3xl p-6  h-96 ">
                        <div className="grid grid-cols-1 gap-8">
                            {/* Flexible Payments */}
                            <div className="text-start">

                                <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-4">Flexible Payments</h3>
                                <p className="text-gray-700">
                                    Enjoy dependable insurance with easy options that fit your budget,
                                    making it simple to stay protected without financial strain.
                                </p>
                                <img
                                    src={img3}
                                    className=" mx-auto mb-4 object-contain"
                                />
                            </div>


                        </div>
                    </div>

                    {/* Card 4: Combined Flexible Payments + Expert Support */}
                    <div className="bg-blue-1 rounded-3xl  p-6  h-96">
                        <div className="grid grid-cols-1 gap-8">
                            {/* Flexible Payments */}
                            <div className="text-start">

                                <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-4">Expert Support</h3>
                                <p className="text-gray-700">
                                    Rely on our team for guidance and peace of mind on the road, with experts ready to support you at every step.
                                </p>
                                <img
                                    src={img4}
                                    className="  mx-auto mb-4 object-contain"
                                />
                            </div>


                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};