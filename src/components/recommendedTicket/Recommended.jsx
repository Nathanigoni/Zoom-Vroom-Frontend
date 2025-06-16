import { useState, useEffect } from "react"
import { CalendarDays, MapPin, Clock, Ticket } from "lucide-react"
import { useHistory } from 'react-router-dom';

export default function Component() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState("");

  const history = useHistory();
  useEffect(() => {
    const fetchTickets = async () => {
      setLoading(true);
      setError(null);

      try {
        const authToken = localStorage.getItem("authToken"); // Adjust based on your storage

        const response = await fetch("https://zoom-vroom-backend-api-gateway.onrender.com/tickets/all", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authToken}`, // Include your token here
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch tickets");
        }

        const data = await response.json();
        setTickets(Array.isArray(data) ? data.slice(0, 10) : []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);


  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  const formatDateTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  const getStatusBadge = (expiryTime) => {
    const now = new Date()
    const expiry = new Date(expiryTime)
    const hoursUntilExpiry = (expiry - now) / (1000 * 60 * 60)

    if (hoursUntilExpiry < 0) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
          Expired
        </span>
      )
    } else if (hoursUntilExpiry < 24) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
          Expiring Soon
        </span>
      )
    } else {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Active
        </span>
      )
    }
  }

  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg border border-gray-200">
          <div className="bg-[#FFF3E0] px-6 py-4 border-b border-gray-200 rounded-t-lg">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-800">
              <Ticket className="h-7 w-7 text-blue-600" />
              Recommended Tickets
            </h2>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg border border-gray-200">
          <div className="bg-[#FFF3E0] px-6 py-4 border-b border-gray-200 rounded-t-lg">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-red-600">
              <Ticket className="h-7 w-7" />
              Error Loading Tickets
            </h2>
          </div>
          <div className="p-6">
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-[87%] mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        {/* Header */}
        <div className="bg-[#fff7ea] px-6 py-4 border-b border-gray-200 rounded-t-lg">
          <div className="flex items-center gap-2">
            <Ticket className="h-7 w-7 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-800">Recommended Tickets</h2>
          </div>
          <p className="text-gray-600 mt-1">Best travel options for your journey</p>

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
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Ticket Details
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Travel Time
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Created At
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tickets
                .filter(ticket =>
                  ticket.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  ticket.ticketId?.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((ticket, index) => (
                  <tr key={ticket.ticketId} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <div className="text-sm font-medium text-gray-900 font-mono">
                          TK{ticket.ticketId.split("-")[0]}...
                        </div>
                        <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                          <Clock className="h-3 w-3" />
                          Expires: {formatDateTime(ticket.expiryTime)}
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-gray-900">{ticket.location}</span>
                      </div>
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
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{formatDateTime(ticket.bookingTimestamp)}</div>
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(ticket.expiryTime)}</td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {/* <MapPin className="h-4 w-4 text-blue-600" /> */}
                        <span className="text-sm font-medium text-gray-900">₦{ticket.price}</span>
                      </div>
                    </td>

                    <td className="px-6 flex items-center py-4 space-x-2">
                      <button
                        onClick={() => history.push(`/book/${ticket.ticketId}`)}
                        className="px-3 py-1 text-xs font-semibold text-white bg-[#FF6F00] rounded"
                      >
                        Book
                      </button>
                      <button className="px-3 py-1 text-xs font-semibold text-[#FF6F00] bg-white !border !border-[#FF6F00] rounded hover:bg-[#FFF3E0] transition">
                        Save
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 rounded-b-lg">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {tickets.length} of {tickets.length} tickets
            </p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Active</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Expiring Soon</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Expired</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
