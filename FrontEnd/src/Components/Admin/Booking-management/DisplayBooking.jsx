import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faIdCard,
    faTrain,
    faCalendarAlt,
    faMapMarkerAlt,
    faTimesCircle,
    faCheckCircle,
    faTicketAlt,
    faAngleDown,
    faAngleUp,
    faUser,
    faCreditCard,
    faMoneyBillWave,
    faClock,
    faRoute,
    faSuitcase,
    faChair
} from '@fortawesome/free-solid-svg-icons';

export default function DisplayBooking({ booking, onBtnClick, expandedBooking }) {
    const isExpanded = expandedBooking === booking._id;

    // Format date with proper locale settings
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    // Format date and time with proper locale settings
    const formatDateTime = (dateString) => {
        return new Date(dateString).toLocaleString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className='w-full bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl'>
            {/* Header with status indicator */}
            <div className={`w-full py-1 px-4 ${booking.isCancelled ? 'bg-red-100' : 'bg-green-100'}`}>
                <div className='flex justify-end'>
                    <span className={`text-sm font-medium rounded-full px-3 py-1 flex items-center ${booking.isCancelled ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'}`}>
                        <FontAwesomeIcon icon={booking.isCancelled ? faTimesCircle : faCheckCircle} className='mr-1' />
                        {booking.isCancelled ? 'Cancelled' : 'Confirmed'}
                    </span>
                </div>
            </div>

            {/* Main booking info */}
            <div className='p-6'>
                <div className='flex flex-col md:flex-row justify-between items-start md:items-center'>
                    <div className='mb-4 md:mb-0'>
                        <div className='text-xs text-gray-500 mb-1'>BOOKING ID</div>
                        <div className='flex items-center text-lg font-semibold'>
                            <FontAwesomeIcon icon={faIdCard} className='mr-2 text-orange-500' />
                            <span className='text-gray-800'>{booking._id}</span>
                        </div>
                    </div>

                    <div className='flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6'>
                        <div>
                            <div className='text-xs text-gray-500 mb-1'>PNR</div>
                            <div className='flex items-center'>
                                <FontAwesomeIcon icon={faTicketAlt} className='mr-2 text-orange-500' />
                                <span className='font-medium'>{booking.pnrNo}</span>
                            </div>
                        </div>

                        <div>
                            <div className='text-xs text-gray-500 mb-1'>DATE OF JOURNEY</div>
                            <div className='flex items-center'>
                                <FontAwesomeIcon icon={faCalendarAlt} className='mr-2 text-orange-500' />
                                <span className='font-medium'>{formatDate(booking.dateOfJourney)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='mt-6 p-4 bg-gray-50 rounded-lg'>
                    <div className='flex flex-col md:flex-row justify-between items-start md:items-center'>
                        <div className='mb-4 md:mb-0'>
                            <div className='flex items-center text-lg font-medium'>
                                <FontAwesomeIcon icon={faTrain} className='mr-2 text-orange-500' />
                                <span>{booking?.trainDetails?.trainNo} - {booking?.trainDetails?.trainName}</span>
                            </div>
                        </div>

                        <div className='flex items-center'>
                            <FontAwesomeIcon icon={faMapMarkerAlt} className='mr-2 text-orange-500' />
                            <div className='flex items-center'>
                                <span className='font-medium'>{booking.source}</span>
                                <span className='mx-2 text-gray-400'>→</span>
                                <span className='font-medium'>{booking.destination}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='mt-6 flex justify-between items-center'>
                    <div className='flex items-center'>
                        <FontAwesomeIcon icon={faMoneyBillWave} className='mr-2 text-orange-500' />
                        <span className='text-lg font-semibold'>₹{booking.totalFare}</span>
                    </div>

                    <button
                        className='flex items-center text-orange-500 hover:text-orange-600 font-medium transition-colors duration-200'
                        onClick={() => onBtnClick(booking._id)}
                    >
                        {isExpanded ? 'Hide Details' : 'View Details'}
                        <FontAwesomeIcon
                            icon={isExpanded ? faAngleUp : faAngleDown}
                            className='ml-2'
                        />
                    </button>
                </div>
            </div>

            {/* Expanded details */}
            {isExpanded && (
                <div className='bg-gray-50 border-t border-gray-200 px-6 py-4 transition-all duration-300'>
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                        {/* Left column */}
                        <div>
                            {/* Booker Information */}
                            <div className='mb-6'>
                                <h3 className='text-lg font-semibold text-gray-800 mb-3 flex items-center'>
                                    <FontAwesomeIcon icon={faUser} className='mr-2 text-orange-500' />
                                    Booking Information
                                </h3>
                                <div className='bg-white p-4 rounded-lg shadow-sm'>
                                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                        <div>
                                            <div className='text-xs text-gray-500 mb-1'>USERNAME</div>
                                            <div className='font-medium'>{booking.userDetails.username}</div>
                                        </div>
                                        <div>
                                            <div className='text-xs text-gray-500 mb-1'>EMAIL</div>
                                            <div className='font-medium'>{booking.userDetails.email}</div>
                                        </div>
                                        <div>
                                            <div className='text-xs text-gray-500 mb-1'>CONTACT</div>
                                            <div className='font-medium'>{booking.userDetails.mobileNo}</div>
                                        </div>
                                        <div>
                                            <div className='text-xs text-gray-500 mb-1'>BOOKING DATE</div>
                                            <div className='font-medium'>{formatDateTime(booking.createdAt)}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Information */}
                            <div>
                                <h3 className='text-lg font-semibold text-gray-800 mb-3 flex items-center'>
                                    <FontAwesomeIcon icon={faCreditCard} className='mr-2 text-orange-500' />
                                    Payment Details
                                </h3>
                                <div className='bg-white p-4 rounded-lg shadow-sm'>
                                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                        <div>
                                            <div className='text-xs text-gray-500 mb-1'>PAYMENT ID</div>
                                            <div className='font-medium'>{booking?.paymentDetails?.paymentId || 'N/A'}</div>
                                        </div>
                                        <div>
                                            <div className='text-xs text-gray-500 mb-1'>METHOD</div>
                                            <div className='font-medium'>{booking?.paymentDetails?.paymentMethod?.toUpperCase() || 'N/A'}</div>
                                        </div>
                                        <div>
                                            <div className='text-xs text-gray-500 mb-1'>STATUS</div>
                                            <div className={`font-medium ${booking?.paymentDetails?.status === 'success' ? 'text-green-600' :
                                                    booking?.paymentDetails?.status === 'failed' ? 'text-red-600' : 'text-yellow-600'
                                                }`}>
                                                {booking?.paymentDetails?.status?.toUpperCase() || 'N/A'}
                                            </div>
                                        </div>
                                        <div>
                                            <div className='text-xs text-gray-500 mb-1'>TOTAL FARE</div>
                                            <div className='font-medium'>₹{booking.totalFare}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right column */}
                        <div>
                            {/* Passenger Information */}
                            <div className='mb-6'>
                                <h3 className='text-lg font-semibold text-gray-800 mb-3 flex items-center'>
                                    <FontAwesomeIcon icon={faSuitcase} className='mr-2 text-orange-500' />
                                    Passenger Details
                                </h3>
                                <div className='bg-white p-4 rounded-lg shadow-sm overflow-x-auto'>
                                    <table className='min-w-full divide-y divide-gray-200'>
                                        <thead>
                                            <tr>
                                                <th className='px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Name</th>
                                                <th className='px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Age</th>
                                                <th className='px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Gender</th>
                                                <th className='px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Status</th>
                                                <th className='px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                                                    <FontAwesomeIcon icon={faChair} className='mr-1' />
                                                    Seat
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className='divide-y divide-gray-200'>
                                            {booking.passengerDetails.passengerDetails.map((passenger, index) => (
                                                <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                                                    <td className='px-3 py-3 text-sm font-medium text-gray-900'>{passenger.name}</td>
                                                    <td className='px-3 py-3 text-sm text-gray-600'>{passenger.age}</td>
                                                    <td className='px-3 py-3 text-sm text-gray-600'>{passenger.gender}</td>
                                                    <td className='px-3 py-3 text-sm text-gray-600'>{passenger.currentStatus}</td>
                                                    <td className='px-3 py-3 text-sm font-medium'>
                                                        {passenger.seatNo ?
                                                            <span className='inline-flex items-center px-2 py-1 rounded-md bg-blue-100 text-blue-800 text-xs font-medium'>
                                                                {passenger.seatNo}
                                                            </span> :
                                                            <span className='text-gray-400'>-</span>
                                                        }
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    <div className='mt-3 flex items-center text-sm text-gray-600'>
                                        <FontAwesomeIcon icon={faChair} className='mr-1 text-orange-500' />
                                        Class: <span className='ml-1 font-medium'>{booking.passengerDetails.className}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Train Route */}
                            <div>
                                <h3 className='text-lg font-semibold text-gray-800 mb-3 flex items-center'>
                                    <FontAwesomeIcon icon={faRoute} className='mr-2 text-orange-500' />
                                    Train Route
                                </h3>
                                <div className='bg-white p-4 rounded-lg shadow-sm'>
                                    <div className='space-y-4'>
                                        {booking.trainDetails?.route?.map((station, index) => {
                                            const isFirst = index === 0;
                                            const isLast = index === booking.trainDetails.route.length - 1;
                                            const isSource = station.stationName === booking.source;
                                            const isDestination = station.stationName === booking.destination;

                                            return (
                                                <div key={index} className='flex'>
                                                    <div className='mr-4 relative flex flex-col items-center'>
                                                        <div className={`w-4 h-4 rounded-full ${isSource || isDestination ? 'bg-orange-500' : 'bg-gray-300'
                                                            }`}></div>
                                                        {!isLast && (
                                                            <div className='w-0.5 h-full bg-gray-300 absolute top-4'></div>
                                                        )}
                                                    </div>
                                                    <div className='flex-1'>
                                                        <div className={`font-medium ${isSource || isDestination ? 'text-orange-600' : 'text-gray-800'
                                                            }`}>
                                                            {station.stationName} {isSource && '(Source)'} {isDestination && '(Destination)'}
                                                        </div>
                                                        <div className='text-sm text-gray-600 flex items-center'>
                                                            <FontAwesomeIcon icon={faClock} className='mr-1 text-xs' />
                                                            {station.arrivalTime} - {station.departureTime}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}