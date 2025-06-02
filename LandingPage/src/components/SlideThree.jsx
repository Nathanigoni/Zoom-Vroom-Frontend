import React from "react";
import travelbackground from "../assets/travelbackground.jpeg";
import plane1  from "../assets/plane1.jpeg";
import yatch2  from "../assets/yatch2.jpeg";
import taxi1  from "../assets/taxi1.jpeg";


export default function SlideThree() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between min-h-screen px-8 py-16 pt-30 bg-white">
      
      {/* Left Content */}
      <div className="md:w-1/2 space-y-8">
        {/* Stats */}
        <div className="flex justify-around gap-20 px-15 space-x-40 text-center  text-gray-800 font-semibold">
          <div>
            <p className="text-8xl space-x-15 font-bold">1K+</p>
            <p className="text-sm mt-1">UNIQUE TOURS</p>
          </div>
          <div>
            <p className="text-8xl space-x-15   font-bold">10K+</p>
            <p className="text-sm mt-1">HAPPY TRAVELERS</p>
          </div>
          <div>
            <p className="text-8xl space-x-15   font-bold">4.8+</p>
            <p className="text-sm mt-1">APP STORE RATING</p>
          </div>
        </div>

        {/* Heading */}
        
        <h1 className="text-4xl pl-10 md:text-5xl font-bold leading-tight pt-20 ">
          IMMENSE TOURS SELECTION
        </h1>
        <p className="text-gray-600 pl-10 text-lg md:text-xl">
          WE TURN YOUR DREAMS INTO UNFORGETTABLE TRAVEL
        </p>

        {/* Button */}
        <div className="pl-10 ">
        <button className="bg-orange-400 text-gray-900 px-6 py-3 rounded-2xl hover:bg-orange-500 transition border border-gray-300">
          View Reviews
        </button>
        </div>
        
      </div>

      {/* Right: Overlapping Phone Images */}
      <div className=" md:w-1/2 mt-12  md:mt-0 flex justify-center relative ">
  <img
    src={yatch2}
    alt="Phone 1"
    className="w-80 h-50 mt-50 md:w-56 lg:w-80 lg:h-60 rounded-3xl shadow-lg transform scale-95 translate-x-10 z-10 transition-transform duration-300 hover:scale-125 hover:z-30"
  />
  <img
    src={plane1}
    alt="Phone 2"
    className="w-80 h-50 mt-50 md:w-56 lg:w-80 lg:h-60 rounded-3xl shadow-xl absolute left-1/2 top-0 transform -translate-x-1/2 z-20 transition-transform duration-300 hover:scale-125 hover:z-30"
  />
  
  <img
    src={taxi1}
    alt="Phone 3"
    className="w-80 h-50 mt-50 md:w-56 lg:w-80 lg:h-60 rounded-3xl shadow-lg transform scale-95 -translate-x-10 z-10 transition-transform duration-300 hover:scale-125 hover:z-30"
  />
</div>


    </div>
  );
}