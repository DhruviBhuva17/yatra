import React from 'react';
import TicketDocument from '../TicketDocument/TicketDocument.jsx';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faCalendarDay,
    faTrain,
    faMapMarkerAlt,
    faCreditCard,
    faTimesCircle,
    faCheckCircle,
    faClock,
    faTag,
    faFileDownload,
    faBan
} from '@fortawesome/free-solid-svg-icons';

export default function DisplayBooking({ booking, compareDates, onCancelClick }) {
    if (!booking) return null;

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const StatusBadge = ({ isCancelled }) => (
        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${isCancelled
            ? 'bg-red-100 text-red-800'
            : 'bg-green-100 text-green-800'
            }`}>
            <FontAwesomeIcon
                icon={isCancelled ? faTimesCircle : faCheckCircle}
                className="mr-1.5"
            />
            {isCancelled ? 'Cancelled' : 'Confirmed'}
        </div>
    );

    return (
        <div className='w-full bg-white shadow-lg rounded-xl overflow-hidden border border-gray-100'>
            {/* Header with gradient background */}
            <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-4 text-white">
                <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold">Booking Details</h3>
                    <StatusBadge isCancelled={booking.isCancelled} />
                </div>
                <div className="mt-2 text-sm opacity-90">PNR: {booking.pnrNo || "N/A"}</div>
            </div>

            {/* Journey summary */}
            <div className="bg-orange-50 p-4 border-b border-gray-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div className="flex items-center mb-2 md:mb-0">
                        <div className="bg-white p-2 rounded-full shadow-sm mr-3">
                            <FontAwesomeIcon icon={faTrain} className="text-orange-500 text-lg" />
                        </div>
                        <div>
                            <div className="font-bold text-gray-800">{booking.trainName[0] || "N/A"}</div>
                            <div className="text-sm text-gray-600">{booking.trainNo[0] || "N/A"}</div>
                        </div>
                    </div>

                    <div className="flex items-center">
                        <div className="text-right">
                            <div className="font-medium text-sm text-gray-600">{formatDate(booking.dateOfJourney)}</div>
                            <div className="font-bold text-gray-800">{booking.departureTime || "N/A"}</div>
                            <div className="text-sm text-gray-600">{booking.source || "N/A"}</div>
                        </div>

                        <div className="mx-3 text-gray-400">
                            <div className="h-0.5 w-16 bg-gray-300 my-2"></div>
                            →
                        </div>

                        <div>
                            <div className="font-medium text-sm text-gray-600">{formatDate(booking.dateOfJourney)}</div>
                            <div className="font-bold text-gray-800">{booking.arrivalTime || "N/A"}</div>
                            <div className="text-sm text-gray-600">{booking.destination || "N/A"}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Details section */}
            <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <h4 className="font-semibold text-gray-700 border-b pb-2">Journey Information</h4>

                        <div className="flex items-center">
                            <div className="bg-orange-100 p-2 rounded-lg mr-3">
                                <FontAwesomeIcon icon={faCalendarDay} className="text-orange-600" />
                            </div>
                            <div className="font-medium">
                                {formatDate(booking.dateOfJourney)}
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="bg-orange-100 p-2 rounded-lg mr-3">
                                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-orange-600" />
                            </div>
                            <div className="font-medium">
                                {booking.source || "N/A"} → {booking.destination || "N/A"}
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="bg-orange-100 p-2 rounded-lg mr-3">
                                <FontAwesomeIcon icon={faClock} className="text-orange-600" />
                            </div>
                            <div className="font-medium">
                                {booking.departureTime || "N/A"} - {booking.arrivalTime || "N/A"}
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="bg-orange-100 p-2 rounded-lg mr-3">
                                <FontAwesomeIcon icon={faTag} className="text-orange-600" />
                            </div>
                            <div className="font-medium">
                                {booking.className[0] || "N/A"}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-semibold text-gray-700 border-b pb-2">Booking Information</h4>

                        <div className="flex items-center">
                            <div className="bg-blue-100 p-2 rounded-lg mr-3">
                                <FontAwesomeIcon icon={faCreditCard} className="text-blue-600" />
                            </div>
                            <div className="font-medium">
                                ₹{booking.totalFare?.toLocaleString() || "N/A"}
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="bg-blue-100 p-2 rounded-lg mr-3">
                                <FontAwesomeIcon icon={faCalendarDay} className="text-blue-600" />
                            </div>
                            <div className="font-medium">
                                {formatDate(booking.bookingDate)}
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="bg-blue-100 p-2 rounded-lg mr-3">
                                <FontAwesomeIcon icon={faCreditCard} className="text-blue-600" />
                            </div>
                            <div className="text-sm font-medium">{booking.paymentId || "N/A"}</div>

                        </div>
                    </div>
                </div>
            </div>

            {/* Action buttons */}
            {compareDates(booking.dateOfJourney, String(booking.departureTime)) && !booking.isCancelled && (
                <div className='bg-gray-50 p-4 border-t border-gray-200 flex flex-col sm:flex-row justify-end gap-4'>
                    <PDFDownloadLink
                        document={<TicketDocument bookingDetails={booking} pnrNo={booking.pnrNo} />}
                        fileName={`${booking.pnrNo}.pdf`}
                        className="w-full sm:w-auto"
                    >
                        {({ loading }) => (
                            <button
                                type='button'
                                className='bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-lg px-6 py-3 flex items-center justify-center w-full sm:w-auto transition duration-200 shadow-md'
                            >
                                <FontAwesomeIcon icon={faFileDownload} className="mr-2" />
                                {loading ? 'Generating PDF...' : 'Download Ticket'}
                            </button>
                        )}
                    </PDFDownloadLink>

                    <button
                        type='button'
                        onClick={() => onCancelClick(booking)}
                        className='bg-white border border-red-500 text-red-500 hover:bg-red-50 px-6 py-3 rounded-lg flex items-center justify-center w-full sm:w-auto transition duration-200'
                    >
                        <FontAwesomeIcon icon={faBan} className="mr-2" />
                        Cancel Booking
                    </button>
                </div>
            )}
        </div>
    );
}