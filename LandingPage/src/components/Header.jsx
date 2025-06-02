import React from "react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-gray-50 z-50  px-8 py-4 flex justify-between items-center">
      <div className="text-3xl font-bold text-gray-900 hover:text-orange-400  transition">Zoom Vroom</div>
      <nav className="space-x-16 hidden md:flex">
        <a href="#" className="text-gray-900 hover:text-orange-400 transition">About us</a>
        <a href="#" className="text-gray-900 hover:text-orange-400 transition">Reviews</a>
        <a href="#" className="text-gray-900 hover:text-orange-400 transition">Our blog</a>
      </nav>
      {/* <button className="bg-orange-400 text-black px-4 py-2 rounded-2xl border border-gray-900 p-4 hover:bg-yellow-400/80 transition">
        Download App
      </button> */}

      <button className="bg-orange-400 text-black px-4 py-2 rounded-2xl  border-orange-400 p-4 hover:bg-yellow-400/80 transition">
        Get Started 
      </button>
    </header>
  );
}
