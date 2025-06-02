import React, { useState } from "react";
import paris1 from "../assets/paris1.jpg";
import china1 from "../assets/china1.jpg";
import italy1 from "../assets/italy1.jpg";
import bali1 from "../assets/bali1.jpeg";
import yatch2 from "../assets/yatch2.jpeg";
import avatar1 from "../assets/avatar1.jpeg";
import avatar2 from "../assets/avatar2.jpeg";
import avatar3 from "../assets/avatar3.jpeg";

const locationImages = {
  paris: paris1,
  china: china1,
  yatch: yatch2,
  italy: italy1,
  bali: bali1,
};

export default function SlideTwo() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="bg-[#f6f7fb] min-h-screen mt-20 w-full rounded-xl font-sans px-4 md:px-16 py-10">
      {/* Main Section */}
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left Column */}
        <div className="space-y-6 pt-0">
          <h1 className="text-5xl font-extrabold leading-tight text-black">
            JOIN OUR <br /> COMMUNITY
          </h1>
          <p className="text-gray-700 max-w-md">
            Become a user of our mobile app and your travels will become more enjoyable and amazing.
          </p>
          <button className="mt-4 mb-6 bg-orange-400 text-gray-900 px-4 py-2 rounded-2xl border border-gray-300 hover:bg-yellow-400/80 transition">
            Download App
          </button>
        </div>

        {/* Right Column */}
        <div className="relative w-full flex flex-col items-center">
          <div className="absolute top-0 right-0 text-right">
            <p className="italic text-gray-700 text-3xl font-medium leading-snug">
              THE BEST <br /> EXPERIENCE <br /> IN TRAVEL
            </p>
            <p className="text-1xl text-gray-700 mt-2">
              They have already joined <br /> our community. And you?
            </p>
            <div className="flex justify-end items-center space-x-2 mt-2">
              <img src={avatar1} alt="user1" className="w-8 h-8 rounded-full" />
              <img src={avatar2} alt="user2" className="w-8 h-8 rounded-full" />
              <img src={avatar3} alt="user3" className="w-8 h-8 rounded-full" />
              <span className="text-xs text-gray-500">+3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tour Cards */}
      <div className="flex justify-center flex-wrap gap-6 mt -12 min-h-[100px]">
        {["china", "bali", "yatch", "paris", "italy"].map((location) => (
          <div
            key={location}
            className={`bg-white shadow-md rounded-lg overflow-hidden w-48 ${
              location === "yatch" ? "h-[70%]" : "h-auto"
            }`}
          >
            <img
              src={locationImages[location]}
              alt={location}
              className={`w-full object-cover ${
                location === "yatch" ? "h-48" : "h-40"
              }`}
            />
            <div className="p-2 text-center">
              <p className="font-semibold text-sm capitalize">{location}</p>
              <button
                className="mt-2 bg-orange-400 px-3 py-1 text-white text-xs rounded-2xl border border-gray-300 hover:bg-yellow-400/80 transition"
                onClick={() => setSelectedImage(locationImages[location])}
              >
                See more
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
