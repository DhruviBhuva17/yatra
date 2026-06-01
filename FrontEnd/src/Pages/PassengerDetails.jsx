import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PassengerDetails() {
    const bookingData = JSON.parse(localStorage.getItem('bookingData'));
    console.log(bookingData);
    const navigate = useNavigate()

    const [passengers, setPassengers] = useState([{ name: '', age: '', gender: '', type: '' }]);

    const addPassenger = useCallback(() => {
        if (passengers.length < 4)
            setPassengers([...passengers, { name: '', age: '', gender: '', type: '' }]);
        else
            window.alert("You can only book ticket for 4 passengers at a time.")
    }, [passengers]);

    const handleChangePassenger = useCallback((idx, e) => {
        const { name, value } = e.target;
        const updatedPassengers = [...passengers];
        updatedPassengers[idx][name] = value;
        setPassengers(updatedPassengers);
    }, [passengers]);

    const handlePassengerData = useCallback((e) => {
        e.preventDefault()
        bookingData.passengers = passengers
        // console.log(bookingData);
        localStorage.setItem('journeyData', JSON.stringify(bookingData))
        navigate('/payment', { replace: true })
    }, [bookingData, passengers, navigate])

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header with Train Info - Fixed at top */}
            <div className="bg-white shadow-lg fixed top-0 left-0 right-0 z-50">
                <div className="container mx-auto py-4 px-4">
                    <div className="flex flex-col items-center">
                        <h1 className="text-2xl font-bold text-orange-600 mb-4">
                            {bookingData.train.trainName} - {bookingData.train.trainNo}
                        </h1>

                        <div className="w-full bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-6 shadow-sm">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="flex flex-col items-center">
                                    <span className="text-sm uppercase tracking-wider text-gray-500">Date of Journey</span>
                                    <span className="text-lg font-semibold text-orange-700">{bookingData.date}</span>
                                </div>

                                <div className="flex items-center justify-center gap-3">
                                    <div className="text-right">
                                        <div className="text-lg font-bold text-orange-800">{bookingData.source}</div>
                                        <div className="text-xs text-gray-500">Departure</div>
                                    </div>

                                    <div className="flex flex-col items-center px-2 mt-5">
                                        <div className="w-24 h-0.5 bg-gradient-to-r from-orange-400 to-orange-600"></div>
                                        <div className="mt-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </div>
                                    </div>

                                    <div className="text-left">
                                        <div className="text-lg font-bold text-orange-800">{bookingData.destination}</div>
                                        <div className="text-xs text-gray-500">Arrival</div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center">
                                    <span className="text-sm uppercase tracking-wider text-gray-500">Class</span>
                                    <span className="text-lg font-semibold text-orange-700">{bookingData.type}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Container - Fixed position with set heights */}
            <div className="fixed top-0 left-0 right-0 bottom-0 pt-64 pb-20 px-4 flex flex-col items-center">
                <div className="container mx-auto h-full">
                    {/* Passenger Form Container - Scrollable */}
                    <div className="bg-white rounded-xl shadow-md h-full overflow-y-auto">
                        <div className="p-6">
                            <h2 className="text-xl font-semibold text-gray-800 mb-6">Passenger Details</h2>

                            <form onSubmit={handlePassengerData}>
                                {passengers.length > 0 && passengers.map((passenger, idx) => (
                                    <div key={idx} className="mb-8 pb-6 border-b border-gray-100 last:border-0">
                                        <div className="flex items-center mb-4">
                                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-medium mr-3">
                                                {idx + 1}
                                            </div>
                                            <h3 className="text-lg font-medium text-gray-700">Passenger {idx + 1}</h3>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-4">
                                                <div>
                                                    <label htmlFor={`name-${idx}`} className="block text-sm font-medium text-gray-700 mb-1">
                                                        Full Name
                                                    </label>
                                                    <input
                                                        id={`name-${idx}`}
                                                        name="name"
                                                        type="text"
                                                        required
                                                        value={passenger.name}
                                                        onChange={(e) => handleChangePassenger(idx, e)}
                                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                                                        placeholder="Enter passenger's full name"
                                                    />
                                                </div>

                                                <div>
                                                    <label htmlFor={`age-${idx}`} className="block text-sm font-medium text-gray-700 mb-1">
                                                        Age
                                                    </label>
                                                    <input
                                                        id={`age-${idx}`}
                                                        name="age"
                                                        type="number"
                                                        required
                                                        value={passenger.age}
                                                        onChange={(e) => handleChangePassenger(idx, e)}
                                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                                                        placeholder="Enter age"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <div>
                                                    <label htmlFor={`gender-${idx}`} className="block text-sm font-medium text-gray-700 mb-1">
                                                        Gender
                                                    </label>
                                                    <select
                                                        id={`gender-${idx}`}
                                                        name="gender"
                                                        value={passenger.gender}
                                                        required
                                                        onChange={(e) => handleChangePassenger(idx, e)}
                                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                                                    >
                                                        <option value="" hidden>Select Gender</option>
                                                        <option value="Male">Male</option>
                                                        <option value="Female">Female</option>
                                                        <option value="Other">Other</option>
                                                    </select>
                                                </div>

                                                <div>
                                                    <label htmlFor={`type-${idx}`} className="block text-sm font-medium text-gray-700 mb-1">
                                                        Passenger Type
                                                    </label>
                                                    <select
                                                        id={`type-${idx}`}
                                                        name="type"
                                                        value={passenger.type}
                                                        required
                                                        onChange={(e) => handleChangePassenger(idx, e)}
                                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                                                    >
                                                        <option value="" hidden>Select Type</option>
                                                        <option value="Normal">Normal</option>
                                                        <option value="Person with disability">Person with disability</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <button
                                    type="button"
                                    onClick={() => addPassenger()}
                                    className="flex items-center gap-2 bg-orange-50 text-orange-600 font-medium px-4 py-2 rounded-lg hover:bg-orange-100 transition-colors duration-200"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                                    </svg>
                                    Add Another Passenger
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer with Payment Button - Fixed at bottom */}
            <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-100 py-4 px-6 z-40">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="text-gray-500">
                        {passengers.length} {passengers.length === 1 ? 'passenger' : 'passengers'} added
                    </div>
                    <button
                        type="submit"
                        onClick={handlePassengerData}
                        className="bg-orange-600 hover:bg-orange-700 text-white font-medium px-6 py-3 rounded-lg shadow-md transition-all duration-200 flex items-center gap-2"
                    >
                        Proceed to Payment
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
