import React, { useState, useId } from 'react';
import { Button } from '../index.js';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import useDebounce from '../../customHooks/deBounceHook.jsx';
import HighlightedText from '../HighlightedText.jsx';
import { Search, Calendar, MapPin, ArrowLeftRight } from 'lucide-react';

export default function BookTicket() {
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [fromSuggestions, setFromSuggestions] = useState([]);
    const [toSuggestions, setToSuggestions] = useState([]);
    const [date, setDate] = useState(new Date().toISOString().substring(0, 10));
    const [isOptForFreeCancellation, setIsOptForFreeCancellation] = useState(false);
    const [isFromFocused, setIsFromFocused] = useState(false);
    const [isToFocused, setIsToFocused] = useState(false);

    const today = new Date();
    const maxDate = new Date(today.setDate(today.getDate() + 6)).toISOString().substring(0, 10);

    const navigate = useNavigate();
    const id = useId();

    const notify = (message, type) => {
        toast[type](message, {
            theme: 'colored',
            autoClose: 3000,
            toastId: id,
        });
    };

    // ✅ Debounced fetch function
    const fetchStationSuggestions = async (query, setter) => {
        if (!query || query.trim().length === 0) return;
        try {
            const response = await fetch(`/api/v1/stations/station-suggestions?query=${encodeURIComponent(query)}`);
            const result = await response.json();
            setter(result?.data || []);
        } catch (error) {
            console.log("Error fetching station suggestions:", error);
        }
    };

    const debounceFetchStationSuggestions = useDebounce(fetchStationSuggestions, 500);

    // ✅ Handlers
    const handleFrom = (e) => {
        const inputValue = e.target.value;
        setFrom(inputValue);
        inputValue ? debounceFetchStationSuggestions(inputValue, setFromSuggestions) : setFromSuggestions([]);
    };

    const handleTo = (e) => {
        const inputValue = e.target.value;
        setTo(inputValue);
        inputValue ? debounceFetchStationSuggestions(inputValue, setToSuggestions) : setToSuggestions([]);
    };

    const changeInput = () => {
        setFrom(to);
        setTo(from);
    };

    const handleForm = (e) => {
        e.preventDefault();
        if (!from || !to || !date) {
            notify("All fields are required", 'error');
            return;
        }
        const formData = {
            source: from,
            destination: to,
            dateOfJourney: date,
            optForFreeCancellation: isOptForFreeCancellation,
        };
        localStorage.setItem('Info', JSON.stringify(formData));
        notify("Searching for trains...", 'success');
        navigate('/book-ticket');
    };

    // ✅ Helper for suggestion list
    const SuggestionList = ({ suggestions, onClick, highlight }) => (
        <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
            <ul>
                {suggestions.map((s, i) => (
                    <li
                        key={i}
                        onMouseDown={() => onClick(s)}   // ✅ Important: use onMouseDown
                        className="px-4 py-3 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-orange-50 transition-colors"
                    >
                        <HighlightedText text={s.stationName} highlight={highlight} />
                    </li>
                ))}
            </ul>
        </div>
    );

    return (
        <div className="container mx-auto px-4 mt-12 max-w-4xl pb-8">
            <ToastContainer />

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-orange-500 to-orange-400 p-8 text-center sm:text-left">
                    <h2 className="text-white font-semibold text-2xl mb-1">Book Your Journey</h2>
                    <p className="text-orange-50 text-sm">Enter your travel details to find available trains</p>
                </div>

                {/* Form */}
                <form onSubmit={handleForm} className="p-6 sm:p-8 space-y-6">
                    {/* From–To Row */}
                    <div className="flex flex-col md:flex-row items-stretch gap-6 relative">
                        {/* FROM */}
                        <div className="flex-1 relative">
                            <label htmlFor="source" className="block text-sm font-medium text-gray-700 mb-1">
                                From
                            </label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                                <input
                                    id="source"
                                    autoFocus
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-gray-50 focus:bg-white text-sm sm:text-base"
                                    value={from}
                                    onChange={handleFrom}
                                    onFocus={() => setIsFromFocused(true)}
                                    onBlur={() => setTimeout(() => setIsFromFocused(false), 200)}
                                    placeholder="Departure station"
                                />
                                {fromSuggestions.length > 0 && isFromFocused && (
                                    <SuggestionList
                                        suggestions={fromSuggestions}
                                        onClick={(s) => {
                                            console.log(s);
                                            setFrom(s.stationName);
                                            setFromSuggestions([]);
                                        }}
                                        highlight={from}
                                    />
                                )}
                            </div>
                        </div>

                        {/* SWAP BUTTON */}
                        <div className="flex justify-center items-center md:w-auto md:mt-7">
                            <button
                                type="button"
                                onClick={changeInput}
                                className="bg-white border-2 border-orange-300 rounded-full p-3 shadow-md hover:bg-orange-50 hover:border-orange-500 transition-all duration-200 transform hover:scale-110 focus:ring-2 focus:ring-orange-500"
                                aria-label="Swap stations"
                            >
                                <ArrowLeftRight className="h-5 w-5 text-orange-500" />
                            </button>
                        </div>

                        {/* TO */}
                        <div className="flex-1 relative">
                            <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-1">
                                To
                            </label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                                <input
                                    id="destination"
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-gray-50 focus:bg-white text-sm sm:text-base"
                                    value={to}
                                    onChange={handleTo}
                                    onFocus={() => setIsToFocused(true)}
                                    onBlur={() => setTimeout(() => setIsToFocused(false), 200)}
                                    placeholder="Arrival station"
                                />
                                {toSuggestions.length > 0 && isToFocused && (
                                    <SuggestionList
                                        suggestions={toSuggestions}
                                        onClick={(s) => {
                                            console.log(s);
                                            setTo(s.stationName);
                                            setToSuggestions([]);
                                        }}
                                        highlight={to}
                                    />
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Date Picker */}
                    <div className="space-y-2">
                        <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                            Journey Date
                        </label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                            <input
                                id="date"
                                type="date"
                                value={date}
                                min={new Date().toISOString().substring(0, 10)}
                                max={maxDate}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-gray-50 focus:bg-white text-sm sm:text-base"
                            />
                        </div>
                        <p className="text-xs text-gray-500">You can book tickets up to 6 days in advance</p>
                    </div>

                    {/* Free Cancellation */}
                    <div className="flex items-center space-x-2">
                        <input
                            id="freeCancellation"
                            type="checkbox"
                            checked={isOptForFreeCancellation}
                            onChange={() => setIsOptForFreeCancellation(!isOptForFreeCancellation)}
                            className="h-4 w-4 text-orange-500 focus:ring-orange-400 border-gray-300 rounded"
                        />
                        <label htmlFor="freeCancellation" className="text-sm text-gray-700">
                            Opt for free cancellation
                        </label>
                    </div>

                    {/* Submit */}
                    <Button
                        type="submit"
                        className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                        <Search className="h-5 w-5" />
                        <span>Search Trains</span>
                    </Button>
                </form>
            </div>
        </div>
    );
}
