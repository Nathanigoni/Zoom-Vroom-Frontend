import React from "react";
import { ArrowRight } from "lucide-react"; // Optional: Replace with any icon you prefer
import vehicleImg from "../../assets/Group-355.png"; // Adjust path as needed
import mobileImg from "../../assets/mockrocket-capture-5.png";
// import logoImg from "../assets/Group-331.png"; // The top-left logo/image
import "./bookCard.css";

export default function BookingCard() {
    return (
        <section className="maipa-card">
            <div className="maipa-card-box">
                <div className="maipa-card-content">
                    {/* <img src={logoImg} alt="Platform Logo" className="w-32 h-auto mb-4" /> */}
                    <h1>
                        Book Your Ride with Ease
                    </h1>
                    <p >
                        Our ticketing system is now live! Create an account and reserve your seat on cars, buses, or trains in seconds. Travel smart and stress-free.
                    </p>
                    <a
                        href="/signup" // change this to your actual signup or booking link
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Start Booking
                        <ArrowRight className="w-5 h-5" />
                    </a>
                </div>

                {/* Large screen image */}
                <img
                    src={vehicleImg}
                    alt="Trip Visual"
                    className="maipa-card-box-img hidden md:block w-1/2 object-cover"
                />

                {/* Small screen image */}
                <img
                    src={mobileImg}
                    alt="Trip Visual Small"
                    className="maipa-card-box-img-sm block md:hidden w-full mt-4"
                />
            </div>
        </section>
    );
}
