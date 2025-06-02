import React from "react";


export default function SlideFour() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between mt-20 h-full px-10 py-20 bg-gray-50 rounded-lg">
      <section>
        <h2 className="text-4xl text-gray-950 font-bold mb-12 text-start">WHY TRAVELERS <br/> CHOOSE US</h2>
                    <p className="italic text-gray-700 text-3xl text-end font-medium leading-snug">
                      WE ARE THE <br /> TOP <br /> TRAVEL APPS
                    </p>
                    <p className="text-1xl text-end text-gray-700  mt-2">
                      They have already joined <br /> our community. And you?
                    </p>
        <div className="grid md:grid-cols-3 mt-7 gap-6 text-center">
          <div className="bg-[#e8d7ff] p-8 rounded-xl">
            <h3 className="font-semibold text-lg h-60 mb-2">CLEAR & SIMPLE APP INTERFACE</h3>
            <p>Any tour is just two clicks. It's possible with our app</p>
          </div>  
          <div className="bg-[#e1e9ff] p-8 rounded-xl">
            <h3 className="font-semibold text-lg mb-2">THE MOBILE APP IS FREE FOR YOU</h3>
            <p>You can use the application without a paid subscription</p>
          </div>
          <div className="bg-[#d5f2fd] p-8 rounded-xl">
            <h3 className="font-semibold text-lg mb-2">A LOT OF COOL TOURS & ROUTES</h3>
            <p>You can choose the tour you are interested in with our app</p>
          </div>
        </div>
      </section>  
    </div>
  );
}
