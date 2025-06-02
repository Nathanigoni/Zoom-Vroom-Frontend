import React from "react";
import phone2 from "../assets/phone2.jpg";

export default function SlideOne() {
  return (
    <div className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-10 py-16 bg-[#f5f2f6]">
      {/* Content Section */}
      <div className="relative z-20 md:w-1/2 space-y-10">
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-black">PLAN YOUR</h1>
          <h2 className="text-5xl md:text-6xl italic text-black mt-2">ESCAPE</h2>
        </div>

        <div className="bg-purple-100 p-6 rounded-2xl shadow-md space-y-4">
          <p className="text-gray-900 text-lg">
            We have the largest selection of unique tours. Try our easy and quick tour selection for any request. 24-hour support is always happy to answer all your questions.
          </p>

          <button className="bg-orange-400 text-gray-900 px-6 py-2 rounded-2xl border border-orange-400 hover:bg-yellow-400/80 transition">
            Get Started
          </button>

          <div className="flex items-center space-x-4 pt-2">
            <p className="text-sm text-gray-900">The mobile app is available now</p>
            <div className="flex space-x-2">
              <button className="bg-orange-400 hover:bg-yellow-400/80 text-black p-2 rounded-full text-sm">iOS</button>
              <button className="bg-orange-400 hover:bg-yellow-400/80 text-black p-2 rounded-full text-sm">Play</button>
            </div>
          </div>
        </div>
      </div>

      {/* Phone Image Section */}
      <div className="mt-10 md:mt-0 md:w-1/2  flex justify-center">
        <img
  src={phone2}
  alt="App preview"
  style={{
    marginTop: "20px",
    padding: "20px",
    width: "300px",
    height: "530px",
    // border: "2px solid orange",         
    borderRadius: "57px",              
    boxShadow: "0 8px 20px rg,0 0 0 0)" 
  }}
/>


      </div>
    </div>
  );
}

