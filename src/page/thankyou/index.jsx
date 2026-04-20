import React from 'react';
import { Link } from 'react-router-dom';

export default function ThankYouPage() {
  return (
    <div className="flex items-center justify-center    p-4">
      <div className="bg-white p-10   text-center">
        <h1 className="text-6xl font-bold text-black mb-4">Thank You!</h1>
        <p className="text-black md:text-3xl font-bold mb-6">
          We have received your submission and will get back to you shortly.
        </p>
        <p className='text-black md:text-3xl font-bold mb-6'>+1 (800) 947-8070</p>
        <p className='text-black md:text-3xl font-bold mb-6'>If you have any questions or need immediate assistance, feel free to contact us at the number above:</p>
        <Link
          to="/"
          className="inline-block bg-blue-1   text-black hover:bg-blue-2 hover:text-white font-semibold px-6 py-3 rounded-full transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
