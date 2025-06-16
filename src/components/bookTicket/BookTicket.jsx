
import { useState, useEffect } from "react"
import { ChevronDown, MapPin, Clock, DollarSign, Car, Bus, Train, Sparkles, Check, Loader2 } from "lucide-react"
import { useParams, useHistory } from "react-router-dom"
import { toast } from 'react-hot-toast'

const API_BASE_URL = "https://zoom-vroom-backend-api-gateway.onrender.com"


const vehicleConfigs = {
    car: {
        name: "Luxury Car",
        icon: Car,
        rows: ["A", "B", "C"],
        seatsPerRow: 4,
        layout: "car",
        color: "from-purple-500 to-pink-500",
        description: "Premium comfort for small groups",
        priceMultiplier: 1.5,
    },
    bus: {
        name: "Express Bus",
        icon: Bus,
        rows: ["A", "B", "C", "D", "E", "F", "G", "H"],
        seatsPerRow: 4,
        layout: "bus",
        color: "from-blue-500 to-cyan-500",
        description: "Spacious seating for longer journeys",
        priceMultiplier: 1.0,
    },
    train: {
        name: "High-Speed Train",
        icon: Train,
        rows: ["A", "B", "C", "D", "E", "F"],
        seatsPerRow: 6,
        layout: "train",
        color: "from-emerald-500 to-teal-500",
        description: "Fast and efficient travel",
        priceMultiplier: 1.2,
    },
}

export default function BookingPage() {
    const params = useParams()
    const history = useHistory()
    const ticketId = params?.ticketId
    const [selectedVehicle, setSelectedVehicle] = useState("car")
    const [selectedSeats, setSelectedSeats] = useState([])
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const [hoveredSeat, setHoveredSeat] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const [ticket, setTicket] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const currentConfig = vehicleConfigs[selectedVehicle]
    const IconComponent = currentConfig.icon

    // Fetch ticket data on component mount
    useEffect(() => {
        const fetchTicket = async () => {
            try {
                setLoading(true)
                const authToken = localStorage.getItem("authToken")

                if (!authToken) {
                    history.push("/login")
                    return
                }

                const response = await fetch(`${API_BASE_URL}/tickets/${ticketId}`, {
                    headers: {
                        "Authorization": `Bearer ${authToken}`,
                        "Content-Type": "application/json"
                    }
                })

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`)
                }

                const data = await response.json()
                setTicket(data)
            } catch (err) {
                setError(err.message)
                toast.error("Failed to load ticket details")
            } finally {
                setLoading(false)
            }
        }

        if (ticketId) {
            fetchTicket()
        }
    }, [ticketId, history])

    const toggleSeat = (seatId) => {
        setSelectedSeats((prev) => (prev.includes(seatId) ? [] : [seatId]))
    }

    const handleSubmitBooking = async () => {
        if (!selectedSeats.length) {
            toast.error("Please select at least one seat")
            return
        }

        try {
            setIsSubmitting(true)
            const authToken = localStorage.getItem("authToken")

            const response = await fetch(`${API_BASE_URL}/tickets/book/${ticketId}`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${authToken}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    vehicleType: selectedVehicle,
                    seats: selectedSeats,
                })
            })

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
 
            const data = await response.json()
            alert("Booking confirmed successfully!")
            toast.success("Booking confirmed successfully!")
            history.push(`/booking-confirmation/${data.bookingId}`)
        } catch (err) {
            console.error("Booking error:", err)
            toast.error("Failed to confirm booking")
        } finally {
            setIsSubmitting(false)
        }
    }

    const renderSeat = (row, seatNumber) => {
        const seatId = `${row}${seatNumber}`
        const isSelected = selectedSeats.includes(seatId)
        const isHovered = hoveredSeat === seatId

        return (
            <div
                key={seatId}
                onClick={() => toggleSeat(seatId)}
                onMouseEnter={() => setHoveredSeat(seatId)}
                onMouseLeave={() => setHoveredSeat(null)}
                disabled={loading || isSubmitting}
                className={`flex justify-center items-center relative w-12 h-12 rounded-xl font-bold text-sm transition-all duration-300 transform hover:scale-110 hover:shadow-lg
                    ${isSelected
                        ? `bg-[#FF6F00] text-white shadow-xl border-2 border-white`
                        : isHovered
                            ? "bg-gradient-to-br from-gray-200 to-gray-300 text-gray-800 shadow-md border-2 border-gray-400"
                            : "bg-white text-gray-600 shadow-sm border-2 border-gray-200 hover:border-gray-300"
                    } ${(loading || isSubmitting) ? "opacity-50 cursor-not-allowed" : ""}`}
            >
                {isSelected && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-green-500" />
                    </div>
                )}
                <span className="relative z-10">{seatId}</span>
            </div>
        )
    }

    const renderSeatRow = (row) => {
        const seats = []
        if (currentConfig.layout === "car" || currentConfig.layout === "bus") {
            seats.push(renderSeat(row, 1))
            seats.push(renderSeat(row, 2))
            seats.push(
                <div key={`aisle-${row}`} className="w-12 flex justify-center">
                    <div className="w-1 h-8 bg-gradient-to-b from-gray-200 to-gray-300 rounded-full"></div>
                </div>,
            )
            seats.push(renderSeat(row, 3))
            seats.push(renderSeat(row, 4))
        } else {
            seats.push(renderSeat(row, 1))
            seats.push(renderSeat(row, 2))
            seats.push(renderSeat(row, 3))
            seats.push(
                <div key={`aisle-${row}`} className="w-12 flex justify-center">
                    <div className="w-1 h-8 bg-gradient-to-b from-gray-200 to-gray-300 rounded-full"></div>
                </div>,
            )
            seats.push(renderSeat(row, 4))
            seats.push(renderSeat(row, 5))
            seats.push(renderSeat(row, 6))
        }

        return (
            <div key={row} className="flex items-center justify-center gap-3 mb-4">
                <div className="w-8 text-center font-bold text-gray-500 text-lg">{row}</div>
                <div className="flex gap-3">{seats}</div>
            </div>
        )
    }

    return (
        <div className="min-h-screen from-slate-50 p-4 md:p-8 mt-32">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg mb-4">
                        <Sparkles className="w-5 h-5 text-yellow-500" />
                        <span className="font-semibold text-gray-700">Premium Booking Experience</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
                        Choose Your Perfect Seat
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Select your preferred vehicle and seat for the ultimate travel experience
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column - Ticket Info & Vehicle Selection */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Ticket Info Card */}
                        {loading ? (
                            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl animate-pulse">
                                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                                <div className="h-4 bg-gray-200 rounded"></div>
                            </div>
                        ) : error ? (
                            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 shadow-xl">
                                <p className="text-red-600 font-medium">Error: {error}</p>
                            </div>
                        ) : ticket ? (
                            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
                                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                    Trip Details
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <span className="text-blue-600 font-bold text-sm">ID</span>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Ticket ID</p>
                                            <p className="font-semibold text-gray-800">{ticket.ticketId}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                            <MapPin className="w-4 h-4 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Route</p>
                                            <p className="font-semibold text-gray-800">{ticket.location}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                                            <Clock className="w-4 h-4 text-purple-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Departure</p>
                                            <p className="font-semibold text-gray-800">{new Date(ticket.travelTime).toLocaleString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
                                        <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                                            <DollarSign className="w-4 h-4 text-yellow-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Price</p>
                                            <p className="font-bold text-xl text-gray-800">₦{ticket.price.toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : null}

                        {/* Vehicle Selection */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Select Vehicle</h3>
                            <div className="relative">
                                <div
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-4 text-left shadow-sm hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className={`w-10 h-10 rounded-lg bg-[#FF6F00] flex items-center justify-center`}
                                        >
                                            <IconComponent className="w-5 h-5 text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-semibold text-gray-800">{currentConfig.name}</p>
                                            <p className="text-sm text-gray-500">{currentConfig.description}</p>
                                        </div>
                                        <ChevronDown
                                            className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                                        />
                                    </div>
                                </div>

                                {dropdownOpen && (
                                    <div className="absolute z-20 mt-2 w-full bg-white shadow-2xl rounded-xl py-2 border border-gray-100 backdrop-blur-sm">
                                        {Object.entries(vehicleConfigs).map(([key, config]) => {
                                            const VehicleIcon = config.icon
                                            return (
                                                <div
                                                    key={key}
                                                    onClick={() => {
                                                        setSelectedVehicle(key)
                                                        setSelectedSeats([])
                                                        setDropdownOpen(false)
                                                    }}
                                                    className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors duration-200 ${selectedVehicle === key ? "bg-blue-50" : ""}`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className={`w-8 h-8 rounded-lg bg-[#FF6F00] flex items-center justify-center`}
                                                        >
                                                            <VehicleIcon className="w-4 h-4 text-white" />
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-800">{config.name}</p>
                                                            <p className="text-xs text-gray-500">{config.description}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Seat Map */}
                    <div className="lg:col-span-2">
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
                            <div className="text-center mb-8">
                                <div className="flex items-center justify-center gap-3 mb-4">
                                    <div
                                        className={`w-12 h-12 rounded-xl bg-[#FF6F00] flex items-center justify-center`}
                                    >
                                        <IconComponent className="w-6 h-6 text-white" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-gray-800">{currentConfig.name} Seat Map</h2>
                                </div>

                                <div className="flex items-center justify-center gap-8 text-sm bg-gray-50 rounded-xl p-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 bg-white border-2 border-gray-200 rounded-lg shadow-sm"></div>
                                        <span className="font-medium text-gray-600">Available</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-5 h-5 bg-[#FF6F00] rounded-lg shadow-sm`}></div>
                                        <span className="font-medium text-gray-600">Selected</span>
                                    </div>
                                </div>
                            </div>

                            {/* Front Indicator */}
                            <div className="text-center mb-8">
                                <div className="inline-block bg-gradient-to-r from-gray-700 to-gray-900 text-white px-8 py-3 rounded-2xl text-sm font-bold shadow-lg">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                        FRONT OF VEHICLE
                                    </div>
                                </div>
                            </div>

                            {/* Seat Grid */}
                            <div className="max-w-lg mx-auto bg-gradient-to-b from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-100">
                                {currentConfig.rows.map((row) => renderSeatRow(row))}
                            </div>

                            {/* Selection Summary */}
                            {selectedSeats.length > 0 && (
                                <div className={`mt-8 bg-gradient-to-b from-gray-200 to-gray-300 p-1 rounded-2xl shadow-xl`}>
                                    <div className="bg-white rounded-xl p-6">
                                        <h3 className="font-bold text-gray-800 mb-4 text-lg">Booking Summary</h3>
                                        <div className="flex flex-wrap gap-3 mb-6">
                                            {selectedSeats.map((seatId) => (
                                                <div
                                                    key={seatId}
                                                    className={`bg-[#FF6F00] text-white px-4 py-2 rounded-xl font-bold shadow-lg flex items-center gap-2`}
                                                >
                                                    <Check className="w-4 h-4" />
                                                    Seat {seatId}
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <button
                                                onClick={handleSubmitBooking}
                                                disabled={isSubmitting}
                                                className={`flex-1 bg-[#FF6F00] hover:opacity-90 text-white px-8 py-4 rounded-xl font-bold transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 ${isSubmitting ? "opacity-80" : ""}`}
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <Loader2 className="w-5 h-5 animate-spin" />
                                                        Processing...
                                                    </>
                                                ) : (
                                                    `Confirm Booking (${selectedSeats.length} seat${selectedSeats.length !== 1 ? "s" : ""})`
                                                )}
                                            </button>
                                            <button
                                                onClick={() => setSelectedSeats([])}
                                                disabled={isSubmitting}
                                                className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-4 rounded-xl font-bold transition-all duration-200 shadow-lg disabled:opacity-50"
                                            >
                                                Clear Selection
                                            </button>
                                        </div>
                                        {ticket && (
                                            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-gray-600">Total Price:</span>
                                                    <span className="font-bold text-lg">
                                                        ₦{(ticket.price).toLocaleString()}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
