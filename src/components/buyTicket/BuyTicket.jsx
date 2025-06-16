import { useState, useEffect } from "react"
import { CalendarDays, MapPin, Clock, Ticket } from "lucide-react"

export default function BuyTicket() {
    const [tickets, setTickets] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [searchQuery, setSearchQuery] = useState("")

    useEffect(() => {
        const fetchTickets = async () => {
            setLoading(true)
            setError(null)

            try {
                const token = localStorage.getItem("authToken")

                const response = await fetch("https://zoom-vroom-backend-api-gateway.onrender.com/tickets/all", {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                })

                if (!response.ok) throw new Error("Failed to fetch tickets")

                const data = await response.json()
                setTickets(Array.isArray(data) ? data : [])
            } catch (err) {
                setError(err.message || "Something went wrong")
            } finally {
                setLoading(false)
            }
        }

        fetchTickets()
    }, [])

    const formatDate = (dateString) => new Date(dateString).toLocaleDateString("en-US", {
        month: "short", day: "numeric", year: "numeric"
    })

    const formatTime = (dateString) => new Date(dateString).toLocaleTimeString("en-US", {
        hour: "2-digit", minute: "2-digit", hour12: true
    })

    const formatDateTime = (dateString) => new Date(dateString).toLocaleString("en-US", {
        month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: true
    })

    const getStatusBadge = (expiryTime) => {
        const now = new Date()
        const expiry = new Date(expiryTime)
        const hoursLeft = (expiry - now) / 3600000

        if (hoursLeft < 0) return <span className="badge red">Expired</span>
        if (hoursLeft < 24) return <span className="badge yellow">Expiring Soon</span>
        return <span className="badge green">Active</span>
    }

    return (
        <div className="w-full max-w-[87%] mx-auto p-6 mt-32 mb-32">
            <div className="bg-white rounded-lg shadow-lg border border-gray-200">
                <div className="bg-[#fff7ea] px-6 py-4 border-b border-gray-200 rounded-t-lg">
                    <div className="flex items-center gap-2">
                        <Ticket className="h-7 w-7 text-blue-600" />
                        <h2 className="text-2xl font-bold text-gray-800">Buy Ticket</h2>
                    </div>
                    <p className="text-gray-600 mt-1">Browse all available travel tickets</p>
                    <div className="flex justify-end px-6 py-4">
                        <input
                            type="text"
                            placeholder="Search by location or ticket ID..."
                            className="border border-gray-300 rounded px-3 py-2 text-sm w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-[#fff7ea]"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                {["Ticket Details", "Location", "Travel Time", "Created At", "Status", "Actions"].map((title) => (
                                    <th key={title} className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        {title}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="text-center py-12">Loading...</td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan="6" className="text-center text-red-600 py-12">{error}</td>
                                </tr>
                            ) : (
                                tickets
                                    .filter(ticket =>
                                        ticket.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                        ticket.ticketId?.toLowerCase().includes(searchQuery.toLowerCase())
                                    )
                                    .map(ticket => (
                                        <tr key={ticket.ticketId} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4">
                                                <div className="font-mono text-sm font-medium text-gray-900">
                                                    TK{ticket.ticketId.split("-")[0]}...
                                                </div>
                                                <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                                                    <Clock className="h-3 w-3" /> Expires: {formatDateTime(ticket.expiryTime)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 flex items-center gap-2">
                                                <MapPin className="h-4 w-4 text-blue-600" />
                                                <span className="text-sm font-medium text-gray-900">{ticket.location}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <CalendarDays className="h-4 w-4 text-green-600" />
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-medium text-gray-900">{formatDate(ticket.travelTime)}</span>
                                                        <span className="text-xs text-gray-500">{formatTime(ticket.travelTime)}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">{formatDateTime(ticket.bookingTimestamp)}</td>
                                            <td className="px-6 py-4">{getStatusBadge(ticket.expiryTime)}</td>
                                            <td className="px-6 py-4 flex gap-2">
                                                <button className="px-3 py-1 text-xs text-white bg-[#FF6F00] rounded font-semibold">Book</button>
                                                <button className="px-3 py-1 text-xs text-[#FF6F00] border border-[#FF6F00] bg-white rounded hover:bg-[#FFF3E0]">Save</button>
                                            </td>
                                        </tr>
                                    ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 rounded-b-lg flex justify-between">
                    <p className="text-sm text-gray-600">
                        Showing {tickets.length} of {tickets.length} tickets
                    </p>
                    <div className="flex gap-4 text-xs text-gray-600 items-center">
                        <div className="flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-full" />Active</div>
                        <div className="flex items-center gap-1"><div className="w-2 h-2 bg-yellow-500 rounded-full" />Expiring Soon</div>
                        <div className="flex items-center gap-1"><div className="w-2 h-2 bg-red-500 rounded-full" />Expired</div>
                    </div>
                </div>
            </div>
        </div>
    )
}
