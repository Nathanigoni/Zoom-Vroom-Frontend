"use client"

import { useState, useEffect } from "react"
// import Image from "next/image"

const testimonials = [
    {
        id: 1,
        name: "Ademola Kayode",
        title: "Frequent Bus Traveler",
        rating: 5,
        testimonialTitle: "Smooth Booking Experience",
        testimonial:
            "This platform made booking my interstate bus tickets incredibly simple. I love how I can see all the trip details clearly before confirming.",
        avatar: "/placeholder.svg?height=60&width=60",
    },
    {
        id: 2,
        name: "Ngozi Okafor",
        title: "Student, University of Lagos",
        rating: 5,
        testimonialTitle: "Reliable & Timely",
        testimonial:
            "No more last-minute rush! I always know if I can still book or cancel based on the countdown to departure time.",
        avatar: "/placeholder.svg?height=60&width=60",
    },
    {
        id: 3,
        name: "Chidi Nwosu",
        title: "Train Commuter",
        rating: 5,
        testimonialTitle: "Seat Booking Made Easy",
        testimonial:
            "Booking train tickets with assigned seat numbers is a game-changer. The system is efficient and accurate every time.",
        avatar: "/placeholder.svg?height=60&width=60",
    },
    {
        id: 4,
        name: "Aisha Bello",
        title: "Working Professional",
        rating: 5,
        testimonialTitle: "Trip History On Point",
        testimonial:
            "I love being able to see my past and upcoming tickets. Makes managing my travel routine so much easier.",
        avatar: "/placeholder.svg?height=60&width=60",
    },
    {
        id: 5,
        name: "Tunde Alabi",
        title: "Small Business Owner",
        rating: 5,
        testimonialTitle: "User-Friendly Platform",
        testimonial:
            "From registration to ticket confirmation, every step is seamless. The interface is clean and intuitive.",
        avatar: "/placeholder.svg?height=60&width=60",
    },
    {
        id: 6,
        name: "Zainab Musa",
        title: "University Lecturer",
        rating: 5,
        testimonialTitle: "Peace of Mind",
        testimonial:
            "I used to worry about missing the bus or train. Now I get all the details upfront and never book late thanks to the timing restrictions.",
        avatar: "/placeholder.svg?height=60&width=60",
    },
]


export default function TestimonialsSection() {
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
        }, 4000) // Move every 4 seconds

        return () => clearInterval(interval)
    }, [])

    const getVisibleTestimonials = () => {
        const visible = []
        for (let i = 0; i < 3; i++) {
            const index = (currentIndex + i) % testimonials.length
            visible.push(testimonials[index])
        }
        return visible
    }

    const StarRating = ({ rating }) => (
        <div className="flex items-center gap-1 mb-4">
            <span className="text-[#FF6F00] text-lg">★</span>
            <span className="text-gray-600 font-medium">{rating}/5</span>
        </div>
    )

    return (
        <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center px-4 py-2 bg-[#efddb9] text-black-700 rounded-full text-sm font-medium mb-6">
                        Trusted by Travelers
                    </div>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Real stories from people who’ve booked rides and managed their trips using our platform.
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-hidden">
                    {getVisibleTestimonials().map((testimonial, index) => (
                        <div
                            key={`${testimonial.id}-${currentIndex}`}
                            className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-500 transform"
                            style={{
                                animation: `slideIn 0.8s ease-out ${index * 0.2}s both`,
                            }}
                        >
                            <StarRating rating={testimonial.rating} />

                            <h3 className="text-xl font-bold text-gray-900 mb-4">{testimonial.testimonialTitle}</h3>

                            <p className="text-gray-600 mb-8 leading-relaxed">{testimonial.testimonial}</p>

                            <div className="flex items-center">
                                <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4 bg-gray-200">
                                    <img
                                        src={testimonial.avatar || "/placeholder.svg"}
                                        alt={testimonial.name}
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500">{testimonial.title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Progress Indicators */}
                <div className="flex justify-center mt-12 space-x-2">
                    {testimonials.map((_, index) => (
                        <div
                            key={index}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-[#FF6F00] w-8" : "bg-gray-300 hover:bg-gray-400"
                                }`}
                            onClick={() => setCurrentIndex(index)}
                        />
                    ))}
                </div>
            </div>

            <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    )
}
