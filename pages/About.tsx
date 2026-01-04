
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-slate-900 text-white py-24 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Legacy of Excellence</h1>
        <p className="max-w-2xl mx-auto text-slate-400 text-lg">
          Serving the Munger community for years with high-standard electrical and electronic solutions.
        </p>
      </section>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 -mt-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img 
              src="https://picsum.photos/seed/storefront/800/1000" 
              alt="Store Interior" 
              className="relative rounded-3xl shadow-2xl object-cover h-[500px] w-full"
            />
          </div>
          
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Dedicated to Quality</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Ashish Electronics & Electricals, led by <strong>{BUSINESS_INFO.ownerName}</strong>, has established itself as a cornerstone for reliable electrical sales in Bihar. Our journey began with a simple mission: to provide every household with access to the safest and most efficient electronics on the market.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <span className="text-3xl font-bold text-blue-600 block mb-1">10+</span>
                <span className="text-gray-500 font-medium">Years Experience</span>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <span className="text-3xl font-bold text-blue-600 block mb-1">5k+</span>
                <span className="text-gray-500 font-medium">Happy Families</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900">Our Core Principles:</h3>
              <ul className="space-y-3">
                {[
                  "Uncompromising Quality Standards",
                  "Verified Authentic Brand Partnerships",
                  "Expert Customer Support and Advice",
                  "Ethical Business Practices",
                  "Community-First Service Focus"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
