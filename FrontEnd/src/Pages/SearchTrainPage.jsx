import React, { useState, useEffect, useCallback, useId } from 'react'
import { Button } from '../Components/index.js';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import useDebounce from '../customHooks/deBounceHook.jsx';
import HighlightedText from '../Components/HighlightedText.jsx';
import { useNavigate } from 'react-router-dom';

export default function SearchTrainPage() {
    const [field, setField] = useState("");
    const [trainSuggestions, setTrainSuggestions] = useState([]);
    const [trainData, setTrainData] = useState(null)
    const [activeDays, setActiveDays] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const days = {
        "Sunday": "S",
        'Monday': 'M',
        "Tuesday": 'T',
        "Wednesday": 'W',
        "Thursday": 'T',
        "Friday": 'F',
        "Saturday": 'S'
    }

    const id = useId()

    const notify = useCallback((message, state) => {
        if (state === 'success')
            toast.success(message, {
                theme: 'colored',
                autoClose: 2000,
                toastId: id
            });
        else
            toast.error(message, {
                theme: 'colored',
                autoClose: 2000,
                toastId: id
            });
    }, []);

    const fetchTrainData = useCallback(async (value) => {
        try {
            let response;
            if (!isNaN(value)) {
                response = await fetch(`/api/v1/trains/search-train-by-no/c/${value}`, {
                    method: 'GET'
                });
            } else {
                response = await fetch(`/api/v1/trains/search-train-by-name/c/${value}`, {
                    method: 'GET'
                });
            }
            const data = await response.json();
            // console.log(data);

            if (!data?.success) {
                setTrainData(null)
                notify(data.message, 'error')
            }
            else {
                notify(data.message, 'success');
                setTrainData(data.data);
                setAllData(data.data);
            }
        } catch (error) {
            notify(error, 'error')
        } finally {
            setLoading(false)
        }
    }, [notify]);

    const debounceFetchTrainData = useDebounce(fetchTrainData, 500)

    const setAllData = useCallback((data) => {
        setActiveDays(data?.activeDays || []);
    }, []);

    useEffect(() => {
        const query = JSON.parse(localStorage.getItem('searchTrainQuery'))
        setField(query)
        debounceFetchTrainData(query)
    }, [])

    const handleField = useCallback(async (e) => {
        const value = e?.target?.value;
        setField(value);

        if (!isNaN(value)) {
            setTrainSuggestions([]);
        } else {
            debouncegetTrainSuggestion(value);
        }
    }, []);

    const getTrainSuggestions = useCallback(async (query) => {
        try {
            const response = await fetch(`/api/v1/trains/train-suggestions?query=${query}`);
            const result = await response.json();
            setTrainSuggestions(result.data);
        } catch (error) {
            console.error("Error while getting suggestions: ", error);
        }
    }, []);

    const debouncegetTrainSuggestion = useDebounce(getTrainSuggestions, 500)

    const handleSuggestionClick = useCallback((suggestion) => {
        setField(suggestion.trainName);
        setTrainSuggestions([]);
    }, []);

    const handleForm = useCallback(async (e) => {
        e.preventDefault()

        if (field.trim().length === 0) {
            notify("Train no or name is required", 'error')
            return;
        }

        debounceFetchTrainData(field);

    }, [field, fetchTrainData]);


    return (
        <div
            className="w-full min-h-screen bg-gradient-to-b from-orange-50 to-white pb-16"
        >
            <ToastContainer style={{ width: "360px" }} />

            {/* Header Section with Search */}
            <div className="w-full bg-gradient-to-r from-orange-600 to-orange-400 pt-8 pb-16 rounded-b-3xl shadow-lg">
                <div className="max-w-5xl mx-auto px-4">
                    <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-8">
                        Find Your Train
                    </h1>

                    {/* Search Form */}
                    <form onSubmit={handleForm} className="w-full bg-white rounded-2xl shadow-xl p-6 transform -translate-y-0">
                        <div className="flex flex-col md:flex-row items-center gap-4">
                            <div className="w-full relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>

                                <input
                                    id="ser"
                                    value={field}
                                    onChange={handleField}
                                    className="pl-10 w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm text-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                                    type="text"
                                    placeholder="Enter Train Name or Number"
                                />

                                {/* Suggestions Dropdown */}
                                {trainSuggestions?.length > 0 && (
                                    <ul className="absolute left-0 right-0 max-h-64 overflow-y-auto mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                                        {trainSuggestions.map((suggestion, index) => (
                                            <li
                                                key={index}
                                                onClick={() => handleSuggestionClick(suggestion)}
                                                className="px-4 py-3 cursor-pointer hover:bg-orange-50 text-gray-700 border-b border-gray-100 last:border-0"
                                            >
                                                <HighlightedText text={suggestion.trainName} highlight={field} />
                                                <div className="text-xs text-gray-500 mt-1">Train #{suggestion.trainNo}</div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            <Button
                                type="submit"
                                className="w-full md:w-auto px-6 py-3 text-lg font-medium rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                <span>Search</span>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="max-w-5xl mx-auto px-4 mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* PNR Status Card */}
                    <div
                        onClick={() => navigate('/pnr-status')}
                        className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 group"
                    >
                        <div className="p-6 flex items-center justify-center gap-y-4 gap-x-12">
                            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center group-hover:bg-orange-500 transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-500 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-orange-600 transition-all">Check PNR Status</h3>
                                <p className="text-gray-600">Track your booking status</p>
                            </div>
                        </div>
                    </div>

                    {/* Book Ticket Card */}
                    <div
                        onClick={() => navigate('/book-ticket')}
                        className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 group"
                    >
                        <div className="p-6 flex items-center justify-center gap-y-4 gap-x-12">
                            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center group-hover:bg-orange-500 transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-500 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-orange-600 transition-all">Book Ticket</h3>
                                <p className="text-gray-600">Reserve your seats now</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Results Section */}
            <div className="max-w-5xl mx-auto px-4 mt-8">
                {loading ? (
                    <div className="flex justify-center items-center mt-16">
                        <div className="bg-white rounded-xl p-8 shadow-md flex flex-col items-center">
                            <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                            <div className="text-xl font-medium text-gray-700">Fetching Train Information...</div>
                        </div>
                    </div>
                ) : (
                    trainData ? (
                        <div className="space-y-8">
                            {/* Train Overview Card */}
                            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                                <div className="bg-gradient-to-r from-orange-600 to-orange-400 px-6 py-4">
                                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                                        <h2 className="text-2xl font-bold text-white">{trainData?.trainName} - {trainData?.trainNo}</h2>

                                        <div className="flex flex-wrap gap-1">
                                            {Object.keys(days).map(day => (
                                                <span
                                                    key={day}
                                                    className={`px-2 py-1 rounded-md text-sm font-medium ${activeDays.includes(day)
                                                        ? 'bg-white text-orange-600'
                                                        : 'bg-orange-200 bg-opacity-30 text-white'
                                                        }`}
                                                >
                                                    {days[day]}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex flex-col md:flex-row justify-between items-center bg-orange-50 rounded-xl p-6">
                                        {/* Origin */}
                                        <div className="text-center mb-4 md:mb-0">
                                            <div className="text-sm text-gray-500 uppercase tracking-wide">Departure</div>
                                            <div className="text-xl font-bold text-gray-800 mt-1">{trainData?.route[0]?.stationName}</div>
                                            <div className="text-lg font-medium text-orange-600">{trainData?.departureTime}</div>
                                        </div>

                                        {/* Journey */}
                                        <div className="flex flex-col items-center px-6 mb-4 md:mb-0">
                                            <div className="relative w-full md:w-48 flex items-center">
                                                <div className="h-1 bg-orange-300 rounded-full w-full"></div>
                                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border-2 border-orange-500 rounded-full p-1">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                            </div>
                                            <div className="mt-4 bg-orange-100 px-4 py-2 rounded-full text-sm font-medium text-orange-700">
                                                {`${trainData?.duration?.hours}h ${trainData?.duration?.minutes}m`}
                                            </div>
                                        </div>

                                        {/* Destination */}
                                        <div className="text-center">
                                            <div className="text-sm text-gray-500 uppercase tracking-wide">Arrival</div>
                                            <div className="text-xl font-bold text-gray-800 mt-1">{trainData?.route[trainData?.route.length - 1]?.stationName}</div>
                                            <div className="text-lg font-medium text-orange-600">{trainData?.arrivalTime}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Train Route */}
                            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                                <div className="bg-gradient-to-r from-orange-600 to-orange-400 px-6 py-4">
                                    <h2 className="text-2xl font-bold text-white">Train Route</h2>
                                </div>

                                <div className="p-6">
                                    <div className="overflow-x-auto">
                                        <div className="inline-block min-w-full">
                                            <div className="py-2 flex items-start">
                                                {trainData?.route.map((station, index) => (
                                                    <div key={index} className="flex flex-col items-center">
                                                        {/* Station Circle */}
                                                        <div className="relative">
                                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${index === 0 || index === trainData.route.length - 1
                                                                ? 'bg-orange-500 text-white'
                                                                : 'bg-orange-100 text-orange-600'
                                                                }`}>
                                                                {index + 1}
                                                            </div>

                                                            {/* Connector Line */}
                                                            {index < trainData.route.length - 1 && (
                                                                <div className="absolute top-1/2 h-0.5 bg-orange-300 w-16 left-12"></div>
                                                            )}
                                                        </div>

                                                        {/* Station Info */}
                                                        <div className="mt-3 w-32 text-center px-2">
                                                            <div className={`font-medium ${index === 0 || index === trainData.route.length - 1
                                                                ? 'text-orange-600'
                                                                : 'text-gray-700'
                                                                }`}>
                                                                {station.stationName}
                                                            </div>
                                                            <div className="text-sm text-gray-500 mt-1">{station.arrivalTime}</div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Comments Section */}
                            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                                <div className="bg-gradient-to-r from-orange-600 to-orange-400 px-6 py-4">
                                    <h2 className="text-2xl font-bold text-white">Passenger Reviews</h2>
                                </div>

                                <div className="p-6">
                                    {trainData?.comments?.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {trainData?.comments?.map((comment, index) => (
                                                <div key={index} className="p-4 border border-gray-100 rounded-lg bg-gray-50 hover:bg-orange-50 transition-all">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                                                            <span className="text-orange-600 font-medium">{(comment?.username?.[0] || 'U').toUpperCase()}</span>
                                                        </div>
                                                        <div>
                                                            <div className="font-medium text-gray-900">{comment?.username || 'Anonymous'}</div>
                                                            <div className="text-xs text-gray-500">Traveler</div>
                                                        </div>
                                                    </div>
                                                    <p className="text-gray-700 mt-2">{comment?.content}</p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-8 text-center">
                                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                                </svg>
                                            </div>
                                            <p className="text-gray-600">No reviews available for this train yet</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex justify-center items-center mt-16">
                            <div className="bg-white rounded-xl p-8 shadow-md flex flex-col items-center text-center max-w-md">
                                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">No Trains Found</h3>
                                <p className="text-gray-600">
                                    We couldn't find any trains matching your search criteria. Try a different train name or number.
                                </p>
                            </div>
                        </div>
                    )
                )}
            </div>
        </div >
    );
}
