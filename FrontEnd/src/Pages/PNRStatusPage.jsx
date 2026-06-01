import React, { useState, useEffect, useId } from 'react';
import { Button } from '../Components/index.js';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import useDebounce from '../customHooks/deBounceHook.jsx';
import { useNavigate } from 'react-router-dom';

export default function PNRStatusPage() {

    const [pnrNo, setPnrNo] = useState("");
    const [pnrData, setPnrData] = useState(null);
    const [loadingData, setLoadingData] = useState(true);
    const navigate = useNavigate()

    const id = useId()

    const notify = (message, type) => {
        if (type === 'success') {
            toast.success(message, {
                theme: 'colored',
                toastId: id
            });
        } else {
            toast.error(message, {
                theme: 'colored',
                toastId: id
            });
        }
    };

    const fetchTravellerData = async (pnr) => {

        if (pnr.trim().length !== 10) {
            notify('Please enter a valid 10-digit PNR number', 'error');
            setLoadingData(false)
            return;
        }
        try {
            const response = await fetch(`/api/v1/book-ticket/booking-details/c/${pnr}`, {
                method: 'GET'
            });
            console.log(response);

            const data = await response.json();
            // console.log(data);

            if (!data.success) {
                setLoadingData(false)
                notify(`Booking details not found for PNR No: ${pnr}`, 'error');
            } else {
                setPnrData(data.data);
                notify('PNR details fetched successfully', 'success');
            }
        } catch (error) {
            console.error('Error fetching PNR details: ', error);
            notify('Server error. Please try again later.', 'error');
        } finally {
            setLoadingData(false);
        }
    };

    const debounceFetchTravellerData = useDebounce(fetchTravellerData, 500)

    function formatDate(inputDate) {
        const date = new Date(inputDate);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear().toString();

        return `${day}-${month}-${year}`;
    }

    const handleForm = async (e) => {
        e.preventDefault();

        debounceFetchTravellerData(pnrNo);
    };

    // Check if any passenger has confirmed status
    const hasConfirmedBooking = () => {
        if (!pnrData || !pnrData.passengerDetails || !pnrData.passengerDetails[0]) {
            return false;
        }
        return pnrData.passengerDetails[0].some(
            passenger => passenger.currentStatus === "Confirm"
        );
    };

    // Navigate to train layout with booking details
    // const handleViewLayout = () => {
    //     // Get the first confirmed passenger's seat
    //     const confirmedPassenger = pnrData.passengerDetails[0].find(
    //         passenger => passenger.currentStatus === "Confirm" && passenger.seatNo
    //     );

    //     const layoutData = {
    //         ticketClass: pnrData.className[0],
    //         seatNo: confirmedPassenger?.seatNo || null,
    //         trainName: pnrData.trainName[0],
    //         trainNo: pnrData.trainNo[0],
    //         source: pnrData.source,
    //         destination: pnrData.destination,
    //         pnrNo: pnrNo
    //     };

    //     // Navigate with state
    //     navigate('/train-layout', { state: layoutData });
    // };

    const handleViewLayout = () => {
        // Get all seat numbers from confirmed passengers
        const confirmedSeatNumbers = pnrData.passengerDetails[0]
            .filter(passenger => passenger.currentStatus === "Confirm" && passenger.seatNo)
            .map(passenger => passenger.seatNo);

        const layoutData = {
            ticketClass: pnrData.className[0],
            seatNo: confirmedSeatNumbers, // Array of all confirmed seat numbers
            trainName: pnrData.trainName[0],
            trainNo: pnrData.trainNo[0],
            source: pnrData.source,
            destination: pnrData.destination,
            pnrNo: pnrNo
        };

        // Navigate with state
        navigate('/train-layout', { state: layoutData });
    };

    useEffect(() => {
        const storedPnrData = JSON.parse(localStorage.getItem('pnrFormData'));
        if (storedPnrData) {
            setPnrNo(storedPnrData);
            debounceFetchTravellerData(storedPnrData);
        }
    }, []);


    return (
        <div className="relative w-full min-h-screen bg-gradient-to-b from-orange-50 to-white">
            <ToastContainer />
            <div className="w-full bg-gradient-to-r from-orange-500 to-orange-400 p-8 rounded-b-3xl shadow-lg">
                {/* PNR Status Form */}
                <div className="max-w-3xl mx-auto">
                    <form onSubmit={handleForm} className="p-8 bg-white shadow-xl rounded-2xl transform -translate-y-4 flex flex-col items-center">
                        <h1 className="text-3xl font-bold mb-6 text-orange-600">Check PNR Status</h1>
                        <div className="w-full flex items-center justify-center mb-2">
                            <input
                                id="pnr"
                                onChange={(e) => setPnrNo(e.target.value)}
                                className="w-full md:w-80 px-5 py-4 text-lg font-medium border border-gray-200 rounded-l-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                                type="text"
                                value={pnrNo}
                                placeholder="Enter 10-digit PNR number"
                            />
                            <Button
                                type="submit"
                                className="px-6 py-4 text-lg font-medium rounded-r-lg bg-orange-500 text-white hover:bg-orange-600 transition-all duration-300 ease-in-out"
                            >
                                Check Status
                            </Button>
                        </div>
                        <p className="text-sm text-gray-500 mt-2">Enter your 10-digit PNR number to check your booking status</p>
                    </form>
                </div>

                {/* Navigation Cards */}
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    {/* Search Train Card */}
                    <div
                        onClick={() => navigate('/search-train')}
                        className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                    >
                        <div className="p-6 flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">Search Trains</h3>
                                <p className="text-gray-600">Find trains between stations with real-time availability</p>
                            </div>
                            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center group-hover:bg-orange-500 transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-500 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Book Ticket Card */}
                    <div
                        onClick={() => navigate('/book-ticket')}
                        className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                    >
                        <div className="p-6 flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">Book Tickets</h3>
                                <p className="text-gray-600">Reserve your seats quickly with easy checkout</p>
                            </div>
                            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center group-hover:bg-orange-500 transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-500 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Results Section */}
            <div className="container mx-auto px-4 py-8">
                {loadingData ? (
                    <div className="flex justify-center items-center mt-20">
                        <div className="p-8 bg-white rounded-2xl shadow-md flex flex-col items-center">
                            <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                            <div className="text-xl font-medium text-gray-700">Fetching PNR Data...</div>
                        </div>
                    </div>
                ) : (
                    pnrData ? (
                        <div className="max-w-4xl mx-auto mt-8">
                            {/* Trip Card */}
                            <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
                                <div className="bg-gradient-to-r from-orange-500 to-orange-400 px-6 py-4 text-white">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-2xl font-bold">Trip Overview</h2>
                                        <div className="text-sm flex items-center space-x-2">
                                            <span className="px-3 py-1 bg-white text-orange-600 rounded-full font-medium">
                                                {pnrData?.trainName[0] || ""}-{pnrData?.trainNo[0] || ""}
                                            </span>
                                            <span>{pnrData?.className[0]}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex flex-col md:flex-row items-center justify-between mb-6">
                                        {/* Departure */}
                                        <div className="text-center mb-4 md:mb-0">
                                            <div className="text-sm text-gray-500 mb-1">FROM</div>
                                            <div className="text-3xl font-bold text-gray-800">{pnrData?.source || "N.A."}</div>
                                            <div className="text-lg font-medium text-orange-500">{pnrData?.departureTime || "N.A."}</div>
                                        </div>

                                        {/* Journey Details */}
                                        <div className="flex flex-col items-center px-4">
                                            <div className="relative w-full md:w-64 flex items-center justify-center">
                                                <div className="border-t-2 border-dashed border-gray-300 w-full"></div>
                                                <div className="absolute bg-orange-100 text-orange-600 rounded-full px-4 py-2 font-medium text-sm">
                                                    {`${pnrData?.duration.hours || '00'}h ${pnrData?.duration.minutes || '00'}m`}
                                                </div>
                                            </div>
                                            <div className="mt-6 text-center">
                                                <div className="text-sm text-gray-500">Date of Journey</div>
                                                <div className="text-lg font-medium">{formatDate(pnrData.dateOfJourney)}</div>
                                            </div>
                                        </div>

                                        {/* Arrival */}
                                        <div className="text-center">
                                            <div className="text-sm text-gray-500 mb-1">TO</div>
                                            <div className="text-3xl font-bold text-gray-800">{pnrData?.destination || "N.A."}</div>
                                            <div className="text-lg font-medium text-orange-500">{pnrData?.arrivalTime || "N.A."}</div>
                                        </div>
                                    </div>

                                    {/* View Seat Layout Button - Only show if booking is confirmed */}
                                    {hasConfirmedBooking() && (
                                        <div className="mt-6 flex justify-center">
                                            <button
                                                onClick={handleViewLayout}
                                                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-orange-500 to-orange-400 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
                                            >
                                                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-orange-600 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                                <span className="relative flex items-center space-x-2">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                                                    </svg>
                                                    <span>View Seat Layout</span>
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Passenger Details */}
                            {pnrData?.passengerDetails[0].length > 0 && (
                                <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
                                    <div className="bg-gradient-to-r from-orange-500 to-orange-400 px-6 py-4 text-white">
                                        <h2 className="text-2xl font-bold">Passenger Details</h2>
                                    </div>

                                    <div className="p-6">
                                        <div className="overflow-x-auto">
                                            <table className="min-w-full divide-y divide-gray-200">
                                                <thead>
                                                    <tr className="text-left text-gray-500">
                                                        <th className="py-3 px-4 font-medium">Name</th>
                                                        <th className="py-3 px-4 font-medium">Age</th>
                                                        <th className="py-3 px-4 font-medium">Gender</th>
                                                        <th className="py-3 px-4 font-medium">Type</th>
                                                        <th className="py-3 px-4 font-medium">Booking Status</th>
                                                        <th className="py-3 px-4 font-medium">Current Status</th>
                                                        <th className="py-3 px-4 font-medium">Seat</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-200">
                                                    {pnrData?.passengerDetails[0].map((passenger, idx) => (
                                                        <tr key={idx} className="hover:bg-gray-50">
                                                            <td className="py-4 px-4 font-medium">{passenger.name}</td>
                                                            <td className="py-4 px-4">{passenger.age}</td>
                                                            <td className="py-4 px-4">{passenger.gender}</td>
                                                            <td className="py-4 px-4">{passenger.passengerType}</td>
                                                            <td className="py-4 px-4">{passenger.bookingStatus}</td>
                                                            <td className="py-4 px-4">
                                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${passenger.currentStatus === "Confirm"
                                                                    ? 'bg-green-100 text-green-800'
                                                                    : 'bg-red-100 text-red-800'
                                                                    }`}>
                                                                    {passenger.currentStatus}
                                                                </span>
                                                            </td>
                                                            <td className="py-4 px-4">{passenger?.seatNo ? passenger.seatNo : '-'}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Fare Details */}
                            <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
                                <div className="bg-gradient-to-r from-orange-500 to-orange-400 px-6 py-4 text-white">
                                    <h2 className="text-2xl font-bold">Fare Details</h2>
                                </div>

                                <div className="p-6 text-center">
                                    <div className="text-4xl font-bold text-gray-800 mb-2">₹{pnrData?.totalFare || "0"}</div>
                                    <div className="text-lg text-gray-600 mb-4">Total Fare</div>

                                    <div className="mt-6 text-sm text-gray-600 max-w-lg mx-auto border-t pt-4">
                                        <p>For cancellation and refund policy, please visit</p>
                                        <a href="https://www.irctc.co.in/nget/train-cancel" className="text-orange-500 font-medium hover:underline">
                                            IRCTC Cancellation & Refund Policy
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center mt-20">
                            <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <h1 className="text-2xl font-bold text-gray-700 mb-2">No PNR Data Found</h1>
                            <p className="text-gray-600 text-center max-w-md">
                                Please enter a valid 10-digit PNR number to check your booking status.
                            </p>
                        </div>
                    )
                )}
            </div>
        </div>
    );
}