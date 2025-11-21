import React from "react";
import { ImArrowRight } from "react-icons/im";

function AboutCom() {
  return (
    <div className="w-full bg-gray-100 min-h-screen">
      {/* HEADER BANNER */}
      <div className="relative h-48 sm:h-64 bg-black/50 text-white flex items-center justify-center">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-wide">
          About KiT CLUB
        </h1>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-5xl mx-auto px-5 py-10">
        
        {/* INTRO */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Your Trusted  Jersey Store
          </h2>
          <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
            KiT CLUB is Bangladesh’s premium online football jersey shop where you 
            can find the latest club & country jerseys at the best price.  
            Quality, comfort, and authenticity — that’s what we deliver.
          </p>
        </div>

        {/* TWO COLUMN SECTION */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* LEFT IMAGE */}
          <div className="w-full">
            <img
              src="https://i.ibb.co/39WZNm0n/Gemini-Generated-Image-liw10uliw10uliw1.png"
              alt="Jersey display"
              className="rounded-2xl shadow-lg w-full h-full object-cover"
            />
          </div>

          {/* RIGHT TEXT */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              Why Choose KiT CLUB?
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-2 items-center"><ImArrowRight /> High-quality premium jerseys</li>
              <li className="flex gap-2 items-center"><ImArrowRight /> Best price in Bangladesh</li>
              <li className="flex gap-2 items-center"><ImArrowRight /> Fast delivery all across the country</li>
              <li className="flex gap-2 items-center"><ImArrowRight /> Cash on Delivery available</li>
              <li className="flex gap-2 items-center"><ImArrowRight /> 24/7 customer support</li>
            </ul>
          </div>
        </div>

        {/* MISSION SECTION */}
        <div className="mt-14 bg-white p-8 rounded-xl shadow-md">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Our Mission
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Our mission is to bring football fans closer to their passion.  
            Every jersey tells a story, and we want to make sure every fan can 
            wear their favorite club or country with pride — without breaking the bank.
          </p>
        </div>

      </div>
    </div>
  );
}

export default AboutCom;
