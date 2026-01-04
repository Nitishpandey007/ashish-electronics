
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Visit Our Showroom</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Located in the heart of Munger, we are ready to serve you with the best in electronics and electricals.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
          <div className="bg-blue-100 p-4 rounded-full text-blue-600 mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3">Our Location</h3>
          <p className="text-gray-600">{BUSINESS_INFO.address}</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
          <div className="bg-green-100 p-4 rounded-full text-green-600 mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3">Phone Support</h3>
          <p className="text-gray-600 font-bold text-lg mb-1">{BUSINESS_INFO.phone}</p>
          <p className="text-gray-400 text-sm">Call us for instant help</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
          <div className="bg-purple-100 p-4 rounded-full text-purple-600 mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3">Working Hours</h3>
          <p className="text-gray-600 text-sm">{BUSINESS_INFO.workingHours}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[600px]">
        <div className="md:w-1/2 p-12 bg-blue-600 text-white flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-6">Let's Talk Business</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Have a bulk requirement for a project? Or simply looking for a specific item? Drop us a message and our owner <strong>{BUSINESS_INFO.ownerName}</strong> or the team will get back to you.
          </p>
          <div className="space-y-4">
             <div className="flex items-center gap-4">
                <div className="bg-white/20 p-2 rounded-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <span>{BUSINESS_INFO.email}</span>
             </div>
          </div>
        </div>
        <div className="md:w-1/2 p-4 relative grayscale hover:grayscale-0 transition duration-1000">
           <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115200.00000000001!2d86.4!3d25.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE4JzAwLjAiTiA4Niw0MCcwMC4wIkU!5e0!3m2!1sen!2sin!4v1634567890123" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="Business Location"
            className="rounded-2xl"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
