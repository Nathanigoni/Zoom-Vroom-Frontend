import { useState, useRef } from "react"
import { ChevronDown, Plus } from "lucide-react"

export default function Component() {
    const [openItem, setOpenItem] = useState(1) // Second item is open by default
    const contentRef = useRef(null)

    const faqItems = [
        {
            id: 0,
            question: "What is this ticketing platform?",
            answer:
                "It's a one-stop solution for booking tickets for cars, buses, and trains. Users can register, purchase tickets, view trip details, and manage their bookings easily.",
        },
        {
            id: 1,
            question: "How does ticket booking work?",
            answer:
                "Once you sign up and log in, you can select a vehicle, view available departure times, and book a ticket. For trains, you’ll also be assigned a seat number automatically.",
        },
        {
            id: 2,
            question: "Can I cancel a ticket after booking?",
            answer:
                "Yes, but only if it's more than 3 minutes before the scheduled departure. The system automatically prevents cancellations beyond that window.",
        },
        {
            id: 3,
            question: "What happens if I try to book close to departure time?",
            answer:
                "You won’t be allowed to book a ticket less than 10 minutes before the vehicle departs. This ensures smooth boarding and fair access for all users.",
        },
        {
            id: 4,
            question: "Which types of vehicles are supported?",
            answer:
                "You can book tickets for cars, buses, and trains. Each vehicle type includes relevant details like vehicle number, departure and arrival time—and seat number for trains.",
        },
    ]

    const toggleItem = (id) => {
        setOpenItem(openItem === id ? null : id)
    }

    return (
        <div className="bg-gray-50 px-8 py-20 md:px-8 lg:px-16">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                    {/* Left Column */}
                    <div className="space-y-8">
                        {/* FAQ Badge */}
                        <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border">
                            <Plus className="w-4 h-4" />
                            <span className="text-sm font-medium">FAQ</span>
                        </div>

                        {/* Heading */}
                        <div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                                Frequently
                                <br />
                                <span className="text-gray-600">Asked</span>
                                <br />
                                Questions
                            </h1>
                        </div>

                        {/* CTA Section */}
                        <div className="space-y-4">
                            <p className="text-gray-600 text-lg">Still have a questions in mind?</p>
                            <button className="bg-[#FF6F00] text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
                                Ask a Question
                            </button>
                        </div>
                    </div>

                    {/* Right Column - FAQ Accordion */}
                    <div className="space-y-4">
                        {faqItems.map((item) => {
                            const isOpen = openItem === item.id

                            return (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md"
                                >
                                    <div
                                        onClick={() => toggleItem(item.id)}
                                        className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                                    >
                                        <span className="text-lg font-medium text-gray-900 pr-4">{item.question}</span>
                                        <ChevronDown
                                            className={`w-5 h-5 text-gray-500 transition-all duration-300 flex-shrink-0 ${isOpen ? "rotate-180 text-gray-700" : ""
                                                }`}
                                        />
                                    </div>

                                    <div
                                        className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                            }`}
                                    >
                                        {item.answer && (
                                            <div className="px-6 pb-5">
                                                <div className="pt-2 border-t border-gray-100">
                                                    <p className="text-gray-600 leading-relaxed transform transition-transform duration-300 ease-in-out">
                                                        {item.answer}
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}
