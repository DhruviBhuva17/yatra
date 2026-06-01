import React, { useState, useEffect, useRef, useCallback, useId } from 'react';
import { Button } from '../Components/index.js';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import useDebounce from '../customHooks/deBounceHook.jsx';
import HighlightedText from '../Components/HighlightedText.jsx';
import { CalendarDays, MapPin, ArrowRightLeft, Search, TrendingUp, ArrowRight, Clock, Train } from 'lucide-react';

import { useSelector } from 'react-redux';

export default function BookTicketPage() {
    const formInfo = JSON.parse(localStorage.getItem('Info')) || { source: '', destination: '', dateOfJourney: '' };
    const navigate = useNavigate();
    const id = useId();
    const location = useLocation();

    const isAuthenticated = useSelector((state) => state.auth.status);
    console.log(isAuthenticated);


    // Get today and max date (7 days from today)
    const today = new Date();
    const maxDate = new Date(today.setDate(today.getDate() + 6)).toISOString().substring(0, 10);

    // Toast notification function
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
    }, [id]);

    // References
    const fromRef = useRef(formInfo.source);
    const toRef = useRef(formInfo.destination);
    const dateRef = useRef(formInfo.dateOfJourney);
    const searchInputRef = useRef(null);

    // State variables
    const [trainData, setTrainData] = useState([]);
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [fromSuggestions, setFromSuggestions] = useState([]);
    const [toSuggestions, setToSuggestions] = useState([]);
    const [date, setDate] = useState("");
    const [trainFound, setTrainFound] = useState(false);
    const [source, setSource] = useState("");
    const [destination, setDestination] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [sortBy, setSortBy] = useState("departureTime");
    const [filterClass, setFilterClass] = useState("all");

    // Initialize form values
    useEffect(() => {
        setFrom(fromRef.current);
        setTo(toRef.current);
        setDate(dateRef.current);
    }, []);

    // Set source and destination when train data changes
    useEffect(() => {
        setSource(from || "");
        setDestination(to || "");
    }, [trainFound, trainData, from, to]);

    // Initial data fetch
    useEffect(() => {
        if (formInfo.source && formInfo.destination && formInfo.dateOfJourney) {
            debounceFetchTrainData(formInfo);
        }
    }, []);

    // Fetch train data
    const fetchTrainData = useCallback(async (formData) => {
        try {
            setIsLoading(true);
            const urlParams = new URLSearchParams(formData).toString();
            const response = await fetch(`/api/v1/trains/search-train-by-journey?${urlParams}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const data = await response.json();

            if (!data?.success) {
                setTrainFound(false);
                setTrainData([]);
                notify(data.message, 'error');
            } else {
                setTrainFound(true);
                setTrainData(data.data);
                console.log(data.data);
            }
        } catch (error) {
            notify("Server error. Please try again later", 'error');
        } finally {
            setIsLoading(false);
        }
    }, [notify]);

    const debounceFetchTrainData = useDebounce(fetchTrainData, 500);

    // Update train details
    const updateTrainDetails = useCallback((train) => {
        if (!train || !trainFound)
            return {};

        let departureTime = '';
        let arrivalTime = '';
        train.route.forEach((station) => {
            if (station.stationName === from) {
                departureTime = station.departureTime;
            } else if (station.stationName === to) {
                arrivalTime = station.arrivalTime;
            }
        });

        const duration = departureTime && arrivalTime ? getTimeDifference(departureTime, arrivalTime) : { hours: 0, minutes: 0 };

        const newSeats = {};
        const newWaiting = {};
        if (train?.availableDays?.seats.length > 0) {
            const seats = train?.availableDays?.seats;
            seats.forEach((seat) => {
                newSeats[seat.className] = seat.seatsAvailable;
                newWaiting[seat.className] = seat.waitingList;
            });
        }

        const newPrices = {};
        if (train?.availableDays?.fares?.length > 0) {
            const fares = train.availableDays.fares;

            const startIdx = fares.findIndex(fare => fare.sourceStation === source);
            const endIdx = fares.findIndex(fare => fare.destinationStation === destination);

            if (startIdx !== -1 && endIdx !== -1) {
                for (let i = 0; i < fares[0].classFares.length; i++) {
                    let totalFare = 0;
                    for (let j = startIdx; j <= endIdx; j++) {
                        if (fares[j] && fares[j].classFares[i]) {
                            totalFare += fares[j].classFares[i].fare;
                        }
                    }
                    newPrices[fares[0].classFares[i].className] = totalFare;
                }
            }
        }

        const trainName = (train?.trainName || '');
        const trainNumber = (train?.trainNo || '');

        return {
            arrivalTime,
            departureTime,
            duration,
            prices: newPrices,
            seats: newSeats,
            waiting: newWaiting,
            trainName,
            trainNumber
        };
    }, [trainFound, from, to, source, destination]);

    // Time utilities
    function parseTime(time) {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes; // Convert time to total minutes
    }

    function getTimeDifference(time1, time2) {
        const minutes1 = parseTime(time1);
        const minutes2 = parseTime(time2);

        const diffInMinutes = Math.abs(minutes2 - minutes1);
        const hours = Math.floor(diffInMinutes / 60);
        const minutes = diffInMinutes % 60;

        return { hours, minutes };
    }

    // Format time for display
    const formatTime = (timeString) => {
        const [hours, minutes] = timeString.split(':');
        return `${hours}:${minutes}`;
    };

    // Format duration for display
    const formatDuration = (duration) => {
        return `${duration.hours}h ${duration.minutes}m`;
    };

    // Station suggestions
    const fetchStationSuggestions = useCallback(async (query, setSuggestions) => {
        try {
            const response = await fetch(`/api/v1/stations/station-suggestions?query=${query}`);
            const result = await response.json();

            setSuggestions(result.data);
        } catch (error) {
            console.log("Error fetching station suggestions: ", error);
        }
    }, []);

    const debounceFetchStationSuggestion = useDebounce(fetchStationSuggestions, 500);

    const handleFrom = useCallback(async (e) => {
        const inputValue = e.target.value;
        setFrom(inputValue);

        if (inputValue.length >= 1) {
            debounceFetchStationSuggestion(inputValue, setFromSuggestions);
        } else {
            setFromSuggestions([]);
        }
    }, [debounceFetchStationSuggestion]);

    const handleTo = useCallback(async (e) => {
        const inputValue = e.target.value;
        setTo(inputValue);
        if (inputValue.length >= 1) {
            debounceFetchStationSuggestion(inputValue, setToSuggestions);
        } else {
            setToSuggestions([]);
        }
    }, [debounceFetchStationSuggestion]);

    const handleFromSuggestionClick = useCallback((suggestion) => {
        setFrom(suggestion.stationName);
        setFromSuggestions([]);
        searchInputRef.current?.focus();
    }, []);

    const handleToSuggestionClick = useCallback((suggestion) => {
        setTo(suggestion.stationName);
        setToSuggestions([]);
        searchInputRef.current?.focus();
    }, []);

    const changeInput = useCallback(() => {
        const tempFrom = from;
        setFrom(to);
        setTo(tempFrom);
    }, [from, to]);

    const handleForm = useCallback(async (e) => {
        e.preventDefault();

        if (from.length === 0 || to.length === 0 || date.length === 0) {
            notify('All fields are required', 'error');
            return;
        }

        if (from === to) {
            notify('Source and destination cannot be the same', 'error');
            return;
        }

        const formData = {
            source: from,
            destination: to,
            dateOfJourney: date
        };

        localStorage.setItem('Info', JSON.stringify(formData));

        debounceFetchTrainData(formData);
    }, [from, to, date, debounceFetchTrainData, notify]);

    const collectData = useCallback(
        (train, type, prices, seats, waiting, departureTime, arrivalTime) => {
            if (!isAuthenticated) {
                // 🔒 Not logged in → redirect to login with state
                notify("Please login to continue booking", "error");
                navigate("/login", {
                    state: { from: location.pathname }, 
                    replace: true,
                });
                return;
            }

            const data = {
                train,
                type,
                prices,
                seats,
                waiting,
                source,
                destination,
                date,
                departureTime,
                arrivalTime,
            };
            localStorage.setItem("bookingData", JSON.stringify(data));
            navigate("/add-passenger-details", { replace: true });
        },
        [navigate, source, destination, date, isAuthenticated, notify, location.pathname]
    );


    const isBookingClosed = useCallback((departureTime) => {
        const todayDate = new Date();
        const journeyDate = new Date(date);

        if (todayDate.toDateString() === journeyDate.toDateString()) {
            const hours = todayDate.getHours();
            const minutes = todayDate.getMinutes();

            const departureHours = parseInt(departureTime.substring(0, 2));
            const departureMinutes = parseInt(departureTime.substring(3, 5));

            let hourDifference = departureHours - hours;
            let minuteDifference = departureMinutes - minutes;

            if (minuteDifference < 0) {
                hourDifference -= 1;
                minuteDifference += 60;
            }

            return hourDifference < 4 || (hourDifference === 4 && minuteDifference < 0);
        }
        return false;
    }, [date]);

    const sortAndFilterTrains = useCallback(() => {
        if (!trainData || !trainData.length) return [];

        let processedTrains = [...trainData];

        if (filterClass !== "all") {
            processedTrains = processedTrains.filter(train => {
                const details = updateTrainDetails(train);
                return details?.prices && filterClass in details.prices;
            });
        }

        processedTrains.sort((a, b) => {
            const detailsA = updateTrainDetails(a);
            const detailsB = updateTrainDetails(b);

            if (sortBy === "departureTime") {
                return parseTime(detailsA.departureTime) - parseTime(detailsB.departureTime);
            } else if (sortBy === "duration") {
                const durationA = detailsA.duration.hours * 60 + detailsA.duration.minutes;
                const durationB = detailsB.duration.hours * 60 + detailsB.duration.minutes;
                return durationA - durationB;
            } else if (sortBy === "price") {
                const pricesA = Object.values(detailsA.prices);
                const pricesB = Object.values(detailsB.prices);
                const minPriceA = pricesA.length ? Math.min(...pricesA) : Infinity;
                const minPriceB = pricesB.length ? Math.min(...pricesB) : Infinity;
                return minPriceA - minPriceB;
            }
            return 0;
        });

        return processedTrains;
    }, [trainData, filterClass, sortBy, updateTrainDetails]);

    const getAllAvailableClasses = useCallback(() => {
        const classes = new Set();

        trainData.forEach(train => {
            const details = updateTrainDetails(train);
            if (details?.prices) {
                Object.keys(details.prices).forEach(classType => classes.add(classType));
            }
        });

        return Array.from(classes);
    }, [trainData, updateTrainDetails]);

    const sortedAndFilteredTrains = sortAndFilterTrains();
    const availableClasses = getAllAvailableClasses();

    return (
        <div className=" relative w-full min-h-screen bg-gray-50 flex flex-col items-center pb-10">
            <ToastContainer style={{ width: '480px' }} />

            {/* Train search form */}
            <div className="w-11/12 md:w-10/12 bg-white shadow-lg rounded-xl p-6 mt-8 border border-gray-100">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Book Train Tickets</h1>

                <form onSubmit={handleForm} className="flex flex-col space-y-6">
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                        {/* From field */}
                        <div className="flex flex-col w-full md:w-1/3 relative">
                            <label htmlFor="source" className="mb-2 text-gray-700 font-medium flex items-center">
                                <MapPin className="w-4 h-4 mr-1 text-orange-500" />
                                From
                            </label>
                            <input
                                id="source"
                                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                                value={from}
                                onChange={handleFrom}
                                type="text"
                                placeholder="Leaving from"
                            />
                            {fromSuggestions?.length > 0 && (
                                <ul className="absolute top-20 z-10 w-full max-h-48 overflow-y-auto my-2 bg-white border border-gray-300 rounded-lg shadow-md">
                                    {fromSuggestions.map((suggestion, index) => (
                                        <li
                                            key={index}
                                            onClick={() => handleFromSuggestionClick(suggestion)}
                                            className="p-3 cursor-pointer hover:bg-orange-50 transition-colors duration-150"
                                        >
                                            <HighlightedText text={suggestion.stationName} highlight={from} />
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {/* Exchange button */}
                        <div className="self-center hidden md:block">
                            <button
                                type="button"
                                onClick={changeInput}
                                className="p-2 mt-8 rounded-full bg-orange-100 hover:bg-orange-200 transition-colors duration-200"
                                aria-label="Exchange stations"
                            >
                                <ArrowRightLeft className="w-5 h-5 text-orange-600" />
                            </button>
                        </div>

                        {/* To field */}
                        <div className="flex flex-col w-full md:w-1/3 relative">
                            <label htmlFor="destination" className="mb-2 text-gray-700 font-medium flex items-center">
                                <MapPin className="w-4 h-4 mr-1 text-orange-500" />
                                To
                            </label>
                            <input
                                id="destination"
                                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                                value={to}
                                onChange={handleTo}
                                type="text"
                                placeholder="Going to"
                            />
                            {toSuggestions?.length > 0 && (
                                <ul className="absolute top-20 z-10 w-full max-h-48 overflow-y-auto my-2 bg-white border border-gray-300 rounded-lg shadow-md">
                                    {toSuggestions.map((suggestion, index) => (
                                        <li
                                            key={index}
                                            onClick={() => handleToSuggestionClick(suggestion)}
                                            className="p-3 cursor-pointer hover:bg-orange-50 transition-colors duration-150"
                                        >
                                            <HighlightedText text={suggestion.stationName} highlight={to} />
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {/* Exchange button for mobile */}
                        <div className="self-center flex md:hidden justify-center">
                            <button
                                type="button"
                                onClick={changeInput}
                                className="p-2 rounded-full bg-orange-100 hover:bg-orange-200 transition-colors duration-200"
                                aria-label="Exchange stations"
                            >
                                <ArrowRightLeft className="w-5 h-5 text-orange-600" />
                            </button>
                        </div>

                        {/* Date field */}
                        <div className="flex flex-col w-full md:w-1/3">
                            <label htmlFor="date" className="mb-2 text-gray-700 font-medium flex items-center">
                                <CalendarDays className="w-4 h-4 mr-1 text-orange-500" />
                                Journey Date
                            </label>
                            <input
                                id="date"
                                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                                type="date"
                                onChange={(e) => setDate(e.target.value)}
                                value={date}
                                min={new Date().toISOString().substring(0, 10)}
                                max={maxDate}
                                ref={searchInputRef}
                            />
                        </div>
                    </div>

                    {/* Search button */}
                    <Button
                        type="submit"
                        className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors duration-200 flex items-center justify-center gap-2 shadow-md"
                    >
                        <Search className="w-5 h-5" />
                        Search Trains
                    </Button>
                </form>

                {/* Quick links */}
                <div className="mt-8 border-t border-gray-200 pt-6">
                    <h3 className="font-medium text-gray-700 mb-4">Quick Actions</h3>
                    <div className="flex flex-col md:flex-row items-center justify-around gap-4">
                        <button
                            onClick={() => navigate('/search-train')}
                            className="w-full md:w-1/2 bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white px-6 py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-3"
                        >
                            <Train className="w-5 h-5" />
                            <span>Search Train Schedule</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => navigate('/pnr-status')}
                            className="w-full md:w-1/2 bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white px-6 py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-3"
                        >
                            <TrendingUp className="w-5 h-5" />
                            <span>Check PNR Status</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Train results section */}
            <div className="w-11/12 md:w-10/12 mt-8">
                {isLoading ? (
                    <div className="w-full flex justify-center items-center py-16">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
                    </div>
                ) : trainFound && sortedAndFilteredTrains.length > 0 ? (
                    <>
                        {/* Filter and sort controls */}
                        <div className="bg-white p-4 rounded-lg shadow-md mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <h2 className="text-lg font-bold text-gray-800">
                                {sortedAndFilteredTrains.length} Trains Found
                            </h2>

                            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                                {/* Filter by class */}
                                <div className="flex items-center gap-2">
                                    <label htmlFor="filter-class" className="text-sm text-gray-600">Filter by class:</label>
                                    <select
                                        id="filter-class"
                                        value={filterClass}
                                        onChange={(e) => setFilterClass(e.target.value)}
                                        className="border border-gray-300 rounded-md px-3 py-2 focus:ring-orange-500 focus:border-orange-500"
                                    >
                                        <option value="all">All Classes</option>
                                        {availableClasses.map(cls => (
                                            <option key={cls} value={cls}>{cls}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Sort by */}
                                <div className="flex items-center gap-2">
                                    <label htmlFor="sort-by" className="text-sm text-gray-600">Sort by:</label>
                                    <select
                                        id="sort-by"
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="border border-gray-300 rounded-md px-3 py-2 focus:ring-orange-500 focus:border-orange-500"
                                    >
                                        <option value="departureTime">Departure Time</option>
                                        <option value="duration">Duration</option>
                                        <option value="price">Price (Low to High)</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Train cards */}
                        {sortedAndFilteredTrains.map((train, index) => {
                            const { arrivalTime, departureTime, duration, prices, seats, waiting, trainName, trainNumber } = updateTrainDetails(train);
                            const bookingClosed = isBookingClosed(departureTime);

                            return (
                                <div key={index} className="bg-white shadow-md rounded-lg mb-6 overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-200">
                                    {/* Train header */}
                                    <div className="p-5 border-b border-gray-200 bg-gray-50">
                                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <Train className="text-orange-500 w-5 h-5" />
                                                    <h2 className="text-lg font-bold text-gray-800">{trainName}</h2>
                                                </div>
                                                <p className="text-gray-500 text-sm">Train #{trainNumber}</p>
                                            </div>

                                            <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-8">
                                                <div className="flex flex-col items-center">
                                                    <span className="text-2xl font-bold text-gray-800">{formatTime(departureTime)}</span>
                                                    <span className="text-sm text-gray-500">{source}</span>
                                                </div>

                                                <div className="flex flex-col items-center">
                                                    <div className="flex items-center">
                                                        <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                                                        <div className="w-16 md:w-24 h-0.5 bg-gray-300"></div>
                                                        <Clock className="w-4 h-4 text-gray-500 mx-1" />
                                                        <div className="w-16 md:w-24 h-0.5 bg-gray-300"></div>
                                                        <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                                                    </div>
                                                    <span className="text-sm font-medium text-gray-600 mt-1">{formatDuration(duration)}</span>
                                                </div>

                                                <div className="flex flex-col items-center">
                                                    <span className="text-2xl font-bold text-gray-800">{formatTime(arrivalTime)}</span>
                                                    <span className="text-sm text-gray-500">{destination}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Train class and booking options */}
                                    <div className="p-5">
                                        {bookingClosed ? (
                                            <div className="flex justify-center items-center py-4">
                                                <div className="bg-red-50 text-red-600 font-semibold text-center p-4 rounded-lg w-full border border-red-100">
                                                    Booking is now closed for this train. Please choose another train.
                                                </div>
                                            </div>
                                        ) : (
                                            <div>
                                                <h3 className="text-gray-700 font-medium mb-3">Available Classes</h3>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                                    {Object.keys(prices).map((type, i) => {
                                                        const isAvailable = seats[type] > 0;
                                                        return (
                                                            <div
                                                                key={i}
                                                                onClick={() => collectData(train, type, prices, seats, waiting, departureTime, arrivalTime)}
                                                                className={`p-4 rounded-lg flex flex-col items-center cursor-pointer transition-all duration-200 border ${isAvailable
                                                                    ? 'bg-green-50 border-green-200 hover:bg-green-100'
                                                                    : 'bg-yellow-50 border-yellow-200 hover:bg-yellow-100'
                                                                    }`}
                                                            >
                                                                <div className="font-bold text-gray-800">{type}</div>
                                                                <div className="text-lg font-medium text-orange-600">₹ {prices[type]}</div>
                                                                <div className={`mt-2 px-3 py-1 rounded-full text-sm ${isAvailable
                                                                    ? 'bg-green-200 text-green-800'
                                                                    : 'bg-yellow-200 text-yellow-800'
                                                                    }`}>
                                                                    {isAvailable
                                                                        ? `${seats[type]} Available`
                                                                        : `WL: ${waiting[type]}`
                                                                    }
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </>
                ) : trainFound && sortedAndFilteredTrains.length === 0 ? (
                    <div className="bg-white p-6 shadow-md rounded-lg text-center">
                        <h2 className="text-lg font-bold text-gray-800 mb-2">No trains match your filter criteria</h2>
                        <p className="text-gray-600">Try changing your filter or sort options</p>
                    </div>
                ) : (
                    <div className="bg-white p-8 shadow-md rounded-lg text-center">
                        <div className="text-red-500 mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <h2 className="text-xl font-bold text-gray-800 mb-2">No Trains Found</h2>
                            <p className="text-gray-600 mb-4">We couldn't find any trains matching your search criteria.</p>
                            <div className="flex flex-col space-y-3">
                                <p className="text-gray-600">Please try:</p>
                                <ul className="text-left list-disc pl-8 text-gray-600 mx-auto inline-block">
                                    <li>Checking if the station names are correct</li>
                                    <li>Selecting a different date</li>
                                    <li>Searching for nearby stations</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Travel tips section */}
            <div className="w-11/12 md:w-10/12 bg-white shadow-md rounded-lg mt-8 p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Travel Tips</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                        <h3 className="font-medium text-orange-800 mb-2">Book in Advance</h3>
                        <p className="text-orange-700 text-sm">Reserve your tickets at least 1-2 weeks in advance for better seat availability, especially during peak travel seasons and holidays.</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                        <h3 className="font-medium text-blue-800 mb-2">Check PNR Status Regularly</h3>
                        <p className="text-blue-700 text-sm">Monitor your PNR status for any changes to your booking, including confirmation of waitlisted tickets and platform updates.</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                        <h3 className="font-medium text-green-800 mb-2">Travel Light</h3>
                        <p className="text-green-700 text-sm">Pack efficiently and keep valuable items secure. Remember that there are weight limits for luggage on trains.</p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                        <h3 className="font-medium text-purple-800 mb-2">Arrive Early</h3>
                        <p className="text-purple-700 text-sm">Reach the station at least 30 minutes before departure to avoid last-minute rush and find your coach easily.</p>
                    </div>
                </div>
            </div>

            {/* FAQ section */}
            {/* <div className="w-11/12 md:w-10/12 bg-white shadow-md rounded-lg mt-8 p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    <div className="border-b border-gray-200 pb-4">
                        <h3 className="font-medium text-gray-800 mb-2">How many days in advance can I book tickets?</h3>
                        <p className="text-gray-600 text-sm">You can book tickets up to 120 days before your journey date, subject to the railway's advance reservation period.</p>
                    </div>
                    <div className="border-b border-gray-200 pb-4">
                        <h3 className="font-medium text-gray-800 mb-2">Can I cancel my ticket after booking?</h3>
                        <p className="text-gray-600 text-sm">Yes, you can cancel tickets up to 4 hours before departure. Cancellation charges will apply according to the railway's refund rules.</p>
                    </div>
                    <div className="border-b border-gray-200 pb-4">
                        <h3 className="font-medium text-gray-800 mb-2">How do I check PNR status?</h3>
                        <p className="text-gray-600 text-sm">You can check your PNR status in the "Check PNR Status" section of our website by entering your 10-digit PNR number.</p>
                    </div>
                    <div>
                        <h3 className="font-medium text-gray-800 mb-2">What identification is required during the journey?</h3>
                        <p className="text-gray-600 text-sm">Any valid government-issued photo ID such as Aadhar Card, Voter ID, Driving License, or Passport must be carried during the journey.</p>
                    </div>
                </div>
            </div> */}
        </div>
    );
}