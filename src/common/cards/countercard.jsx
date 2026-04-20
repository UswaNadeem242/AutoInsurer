// import React from 'react'

// export default function CounterCard() {
//     const stats = [
//         {
//             number: '10',
//             label: 'Years of Experience',
//         },
//         {
//             number: '5K',
//             label: 'Satisfied Clients',
//         },
//         {
//             number: '100%',
//             label: 'Success Rate',
//         },
//     ];

//     return (
//         <div>
//             <section className="py-16 bg-white">
//                 <div className="container mx-auto px-4">
//                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
//                         {stats.map((stat, index) => (
//                             <div
//                                 key={index}
//                                 className="bg-blue-100 rounded-3xl p-10 text-center shadow-lg hover:shadow-xl transition-shadow"
//                             >
//                                 <h3 className="text-6xl font-bold text-blue-950 mb-4">
//                                     {stat.number}
//                                 </h3>
//                                 <p className="text-lg font-medium text-blue-900">
//                                     {stat.label}
//                                 </p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </div>
//     )
// }




// StatsSection.jsx (No external dependency for scroll trigger)
import React, { useState, useEffect } from 'react';
import CountUp from 'react-countup';

const stats = [
    { end: 10, label: 'Years of Experience' },
    { end: 5000, label: 'Satisfied Clients', suffix: 'K' },
    { end: 100, label: 'Success Rate', suffix: '%' },
];

export default function StatsSection() {
    const [startCount, setStartCount] = useState(false);

    useEffect(() => {
        setStartCount(true); // Page load pe animation start
    }, []);

    const formatValue = (value, suffix) => {
        if (suffix === 'K') return (value / 1000).toFixed(1).replace('.0', '') + 'K';
        if (suffix === '%') return value + '%';
        return value;
    };

    return (
        <section className="  pt-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-blue-4 rounded-3xl md:py-20  py-10 md:px-10 px-6 text-center  "
                        >
                            <h3 className="md:text-8xl  text-4xl font-bold text-blue-2 mb-4">
                                {startCount && (
                                    <CountUp
                                        start={0}
                                        end={stat.end}
                                        duration={2.5}
                                        formattingFn={(value) => formatValue(value, stat.suffix || '')}
                                        useEasing={true}
                                    />
                                )}
                            </h3>
                            <p className="text-lg   font-semibold text-black">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

