import React, { useEffect, useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import TicketDocument from '../Components/TicketDocument/TicketDocument';
import useDebounce from '../customHooks/deBounceHook';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faHome,
    faFilePdf,
    faCalendarDay,
    faTrain,
    faMapMarkerAlt,
    faDollarSign,
    faCreditCard,
    faArrowLeft,
    faTicketAlt,
    faExclamationCircle
} from '@fortawesome/free-solid-svg-icons';

export default function PrintTicket() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [pnrNo, setPnrNo] = useState(() => {
        return Number(searchParams.get('pnr') || localStorage.getItem('pnrNo') || '')
    });

    const [bookingDetails, setBookingDetails] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [manualEntry, setManualEntry] = useState(!pnrNo);

    const fetchBookingDetails = async (pnr) => {
        if (!pnr) return;

        setLoading(true);
        setError(null);

        try {
            // pnr = Number(pnr)
            const response = await fetch(`/api/v1/book-ticket/booking-details/c/${pnr}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Failed to fetch booking details');
            }

            if (!result.success) {
                throw new Error(result.message || 'No booking found with this PNR');
            }

            setBookingDetails(result.data);
            setManualEntry(false);

            // Update URL with PNR for shareable link
            navigate(`/print-ticket?pnr=${pnr}`, { replace: true });

        } catch (error) {
            console.error("Error fetching booking details:", error);
            setError(error.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const debounceFetchBookingDetails = useDebounce(fetchBookingDetails, 500);

    useEffect(() => {
        if (pnrNo) {
            localStorage.setItem('pnrNo', pnrNo);
            debounceFetchBookingDetails(pnrNo);
        }
    }, [pnrNo]);

    const handlePnrSubmit = (e) => {
        e.preventDefault();
        if (pnrNo.trim()) {
            fetchBookingDetails(pnrNo.trim());
        }
    };

    const renderTicketDetails = () => {
        if (!bookingDetails) return null;

        const details = [
            { icon: faTicketAlt, label: "PNR", value: pnrNo },
            {
                icon: faCalendarDay,
                label: "Booking Date",
                value: new Date(bookingDetails.bookingDate).toLocaleString(),
            },
            {
                icon: faTrain,
                label: "Train",
                value: `${bookingDetails.trainNo} / ${bookingDetails.trainName}`,
            },
            {
                icon: faCalendarDay,
                label: "Journey Date",
                value: new Date(bookingDetails.dateOfJourney).toLocaleDateString(),
            },
            {
                icon: faMapMarkerAlt,
                label: "From",
                value: bookingDetails.source
            },
            {
                icon: faMapMarkerAlt,
                label: "To",
                value: bookingDetails.destination
            },
            {
                icon: faDollarSign,
                label: "Total Fare",
                value: `₹${bookingDetails.totalFare}`
            },
            {
                icon: faCreditCard,
                label: "Transaction ID",
                value: bookingDetails.paymentId
            },
        ];

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {details.map((item, index) => (
                    <div key={index} className="flex items-center justify-center gap-8 p-3 rounded-md border border-orange-100 bg-orange-50">
                        <FontAwesomeIcon icon={item.icon} className="text-orange-500 mr-3" />
                        <div>
                            <p className="text-sm text-orange-700">{item.label}</p>
                            <p className="font-medium">{item.value || "N/A"}</p>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    const renderLoadingSkeleton = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array(8).fill().map((_, i) => (
                <div key={i} className="flex items-center p-3 rounded-md border animate-pulse">
                    <div className="h-5 w-5 rounded-full bg-gray-200 mr-3"></div>
                    <div className="space-y-2">
                        <div className="h-4 w-20 bg-gray-200 rounded"></div>
                        <div className="h-5 w-40 bg-gray-200 rounded"></div>
                    </div>
                </div>
            ))}
        </div>
    );

    const renderPnrForm = () => (
        <form onSubmit={handlePnrSubmit} className="w-full max-w-md mx-auto space-y-4">
            <div className="space-y-2">
                <label htmlFor="pnr" className="text-sm font-medium text-gray-700">
                    Enter your PNR number
                </label>
                <input
                    id="pnr"
                    type="text"
                    value={pnrNo}
                    onChange={(e) => setPnrNo(e.target.value)}
                    placeholder="Enter your 10-digit PNR number"
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    maxLength={10}
                    required
                />
            </div>
            <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-yellow-400 hover:bg-gradient-to-l text-white rounded-md py-3 px-4 font-medium transition-transform transform hover:scale-105"
            >
                Retrieve Ticket
            </button>
            {error && <p className="text-sm text-red-500">{error}</p>}
        </form>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 p-4 sm:p-6 md:p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="border-b border-orange-100 p-6">
                    <h1 className="text-3xl font-bold text-orange-600 text-center">
                        E-Ticket Details
                    </h1>
                    <p className="text-center text-gray-600 mt-1">
                        View and download your journey ticket
                    </p>
                </div>

                <div className="p-6 space-y-6">
                    {manualEntry ? (
                        renderPnrForm()
                    ) : (
                        <>
                            {loading ? renderLoadingSkeleton() : renderTicketDetails()}

                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-md">
                                    <FontAwesomeIcon icon={faExclamationCircle} className="mr-2" />
                                    {error}
                                    <button
                                        className="text-red-700 underline ml-2"
                                        onClick={() => setManualEntry(true)}
                                    >
                                        Try a different PNR
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>

                <div className="flex flex-col sm:flex-row justify-between gap-4 border-t border-orange-100 p-6">
                    <Link
                        to="/"
                        className="inline-flex items-center justify-center px-4 py-2 border border-orange-200 text-orange-700 bg-white rounded-md hover:bg-orange-50 transition-colors"
                    >
                        <FontAwesomeIcon icon={faHome} className="mr-2" /> Back to Home
                    </Link>

                    <div className="flex gap-2">
                        {!manualEntry && (
                            <button
                                className="inline-flex items-center justify-center px-4 py-2 border border-orange-200 text-orange-700 bg-white rounded-md hover:bg-orange-50 transition-colors"
                                onClick={() => setManualEntry(true)}
                            >
                                <FontAwesomeIcon icon={faArrowLeft} className="mr-2" /> Enter Different PNR
                            </button>
                        )}

                        {bookingDetails && (
                            <PDFDownloadLink
                                document={<TicketDocument bookingDetails={bookingDetails} pnrNo={pnrNo} />}
                                fileName={`Ticket_${pnrNo}.pdf`}
                                className="inline-flex"
                            >
                                {({ loading, error }) => (
                                    <button
                                        disabled={loading || error}
                                        className="bg-gradient-to-r from-orange-500 to-yellow-400 hover:bg-gradient-to-l text-white rounded-md py-2 px-4 inline-flex items-center transition-transform transform hover:scale-105 disabled:opacity-50"
                                    >
                                        {loading ? (
                                            <>Generating PDF...</>
                                        ) : (
                                            <>
                                                <FontAwesomeIcon icon={faFilePdf} className="mr-2" /> Download Ticket
                                            </>
                                        )}
                                    </button>
                                )}
                            </PDFDownloadLink>
                        )}
                    </div>
                </div>
            </div>

            {bookingDetails && bookingDetails.passengers && (
                <div className="max-w-4xl mx-auto mt-6 bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="border-b border-orange-100 p-4">
                        <h2 className="text-xl font-bold text-orange-600">
                            Passenger Details
                        </h2>
                    </div>
                    <div className="p-4">
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="bg-orange-50">
                                        <th className="text-left p-3 border-b border-orange-100">No.</th>
                                        <th className="text-left p-3 border-b border-orange-100">Name</th>
                                        <th className="text-left p-3 border-b border-orange-100">Age</th>
                                        <th className="text-left p-3 border-b border-orange-100">Gender</th>
                                        <th className="text-left p-3 border-b border-orange-100">Seat</th>
                                        <th className="text-left p-3 border-b border-orange-100">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookingDetails.passengers.map((passenger, index) => (
                                        <tr key={index} className="border-b border-orange-50 hover:bg-orange-50">
                                            <td className="p-3">{index + 1}</td>
                                            <td className="p-3">{passenger.name}</td>
                                            <td className="p-3">{passenger.age}</td>
                                            <td className="p-3">{passenger.gender}</td>
                                            <td className="p-3">{passenger.seatNumber || 'Not assigned'}</td>
                                            <td className="p-3">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${passenger.status === 'Confirmed'
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                    {passenger.status || 'Pending'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}