import React, { useEffect, useState } from "react";
import { CalendarDays, Clock, MapPin, Ticket, Trash2 } from "lucide-react";
import Modal from "../../components/alertModal/AlertModal"; // adjust the path if needed


const MyTicketTable = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("authToken");
    const [searchQuery, setSearchQuery] = useState("");
    const [modal, setModal] = useState({ isOpen: false, title: "", message: "", onConfirm: null });

    useEffect(() => {
        fetchMyTickets();
    }, []);

    const fetchMyTickets = async () => {
        setLoading(true);
        try {
            const response = await fetch(
                `https://zoom-vroom-backend-api-gateway.onrender.com/tickets/user/${userId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );
            const data = await response.json();
            setTickets(
                Array.isArray(data)
                    ? data.filter((ticket) => ticket.status !== "SAVED")
                    : []
            );
        } catch (error) {
            console.error("Failed to fetch my tickets:", error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) =>
        new Date(dateString).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });

    const formatTime = (dateString) =>
        new Date(dateString).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });

    const formatDateTime = (dateString) =>
        new Date(dateString).toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });

    const getStatusBadge = (expiryTime) => {
        const now = new Date();
        const expiry = new Date(expiryTime);
        const hoursUntilExpiry = (expiry - now) / (1000 * 60 * 60);

        if (hoursUntilExpiry < 0) {
            return (
                <span className="text-xs font-semibold bg-red-100 text-red-800 px-2 py-1 rounded-full">
                    Expired
                </span>
            );
        } else if (hoursUntilExpiry < 24) {
            return (
                <span className="text-xs font-semibold bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                    Expiring Soon
                </span>
            );
        } else {
            return (
                <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded-full">
                    Active
                </span>
            );
        }
    };

    const handleCancel = (ticketId, travelTime, status) => {
        const now = new Date();
        const travel = new Date(travelTime);
        const minutesBeforeTravel = (travel - now) / (1000 * 60);

        if (status !== "CONFIRMED") {
            setModal({
                isOpen: true,
                title: "Not Allowed",
                message: "Only confirmed tickets can be cancelled.",
                onConfirm: () => setModal({ ...modal, isOpen: false }),
            });
            return;
        }

        if (minutesBeforeTravel < 3) {
            setModal({
                isOpen: true,
                title: "Too Late",
                message: "You cannot cancel this ticket less than 3 minutes before departure.",
                onConfirm: () => setModal({ ...modal, isOpen: false }),
            });
            return;
        }

        setModal({
            isOpen: true,
            title: "Cancel Ticket?",
            message: "Are you sure you want to cancel this ticket?",
            onConfirm: async () => {
                setModal({ ...modal, isOpen: false });

                try {
                    const response = await fetch(
                        "https://zoom-vroom-backend-api-gateway.onrender.com/tickets/cancel",
                        {
                            method: "POST",
                            headers: {
                                Authorization: `Bearer ${token}`,
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({ ticketId, userId }),
                        }
                    );

                    if (response.status === 204) {
                        setModal({
                            isOpen: true,
                            title: "Cancelled",
                            message: "✅ Ticket cancelled successfully.",
                            onConfirm: () => {
                                setModal({ ...modal, isOpen: false });
                                fetchMyTickets(); // Refresh list
                            },
                        });
                    } else {
                        const data = await response.json();
                        setModal({
                            isOpen: true,
                            title: "Error",
                            message: "❌ " + (data.message || "Failed to cancel ticket."),
                            onConfirm: () => setModal({ ...modal, isOpen: false }),
                        });
                    }
                } catch (error) {
                    console.error("Cancel ticket error:", error);
                    setModal({
                        isOpen: true,
                        title: "Error",
                        message: "An error occurred while cancelling the ticket.",
                        onConfirm: () => setModal({ ...modal, isOpen: false }),
                    });
                }
            },
        });
    };




    return (
        <div className="w-full max-w-7xl mx-auto p-6 mt-32 mb-32">
            <div className="bg-white rounded-lg shadow-lg border border-gray-200">
                {/* Header */}
                <div className="bg-[#fff7ea] px-6 py-4 border-b border-gray-200 rounded-t-lg">
                    <div className="flex items-center gap-2">
                        <Ticket className="h-7 w-7 text-blue-600" />
                        <h2 className="text-2xl font-bold text-gray-800">My Tickets</h2>
                    </div>

                    <div className="flex justify-end px-2 py-4">
                        <input
                            type="text"
                            placeholder="Search by location or ticket ID..."
                            className="border border-gray-300 rounded px-3 py-2 text-sm w-full max-w-xs focus:outline-none focus:ring-2 focus:ring-[#fff7ea]"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Ticket
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Location
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Travel Time
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Booked At
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {tickets
                                    .filter(
                                        (ticket) =>
                                            ticket.location
                                                ?.toLowerCase()
                                                .includes(searchQuery.toLowerCase()) ||
                                            ticket.ticketId
                                                ?.toLowerCase()
                                                .includes(searchQuery.toLowerCase())
                                    )
                                    .map((ticket) => (
                                        <tr
                                            key={ticket.ticketId}
                                            className="hover:bg-gray-50 transition-colors duration-200"
                                        >
                                            <td className="px-6 py-4 font-mono text-sm">
                                                TK{ticket.ticketId.slice(0, 6)}...
                                                <div className="text-xs text-gray-500 flex items-center gap-1">
                                                    <Clock className="h-3 w-3" />
                                                    Expires: {formatDateTime(ticket.expiryTime)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <MapPin className="h-4 w-4 text-blue-600" />
                                                    <span className="text-sm font-medium text-gray-900">
                                                        {ticket.location}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <CalendarDays className="h-4 w-4 text-green-600" />
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-medium text-gray-900">
                                                            {formatDate(ticket.travelTime)}
                                                        </span>
                                                        <span className="text-xs text-gray-500">
                                                            {formatTime(ticket.travelTime)}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm">
                                                {formatDateTime(ticket.bookingTimestamp)}
                                            </td>
                                            <td className="px-6 py-4">
                                                {getStatusBadge(ticket.expiryTime)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <button onClick={() =>
                                                    handleCancel(ticket.ticketId, ticket.travelTime, ticket.status)
                                                } className="px-3 py-1 text-xs font-semibold text-[#FF6F00] bg-white !border !border-[#FF6F00] rounded hover:bg-[#FFF3E0] transition">
                                                    Cancel
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <Modal {...modal} />
        </div>
    );
};

export default MyTicketTable;
