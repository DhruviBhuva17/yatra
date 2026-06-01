import React, { useState, useId, useCallback } from 'react';
import { Button } from '../index.js';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import useDebounce from '../../customHooks/deBounceHook.jsx';
import HighlightedText from "../HighlightedText.jsx";
import { Search, Train } from 'lucide-react';

export default function SearchTrain() {
    const [field, setField] = useState("");
    const [trainSuggestions, setTrainSuggestions] = useState([]);
    const [isFocused, setIsFocused] = useState(false);

    const navigate = useNavigate();
    const id = useId();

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

    const handleField = (e) => {
        const value = e.target.value;
        setField(value);

        if (value.length === 0) {
            setTrainSuggestions([]);
            return;
        }

        if (!isNaN(field)) {
            setTrainSuggestions([]);
        } else {
            debounceFetchTrainSuggestions(value);
        }
    };

    const getTrainSuggestions = async (query) => {
        if (!query || query.trim().length === 0) return;

        try {
            const response = await fetch(`/api/v1/trains/train-suggestions?query=${encodeURIComponent(query)}`);
            const result = await response.json();

            if (result?.success) setTrainSuggestions(result.data);
        } catch (error) {
            console.error("Error while getting suggestions: ", error);
        }
    };


    const debounceFetchTrainSuggestions = useDebounce(getTrainSuggestions, 500);

    const handleSuggestionClick = (suggestion) => {
        setField(suggestion.trainName);
        setTrainSuggestions([]);
    };

    const handleForm = async (e) => {
        e.preventDefault();

        if (field.trim().length === 0) {
            notify("Train No or name is required", 'error');
            return;
        }

        localStorage.setItem('searchTrainQuery', JSON.stringify(field));
        navigate('/search-train');
    };

    return (
        <div className="container mx-auto px-4 mt-8 sm:mt-12 lg:mt-16 max-w-4xl pb-8">
            <ToastContainer />
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="flex flex-col lg:flex-row">
                    {/* Left section - Hero */}
                    <div className="bg-gradient-to-br from-orange-500 to-orange-400 p-6 sm:p-8 lg:p-10 flex flex-col items-center justify-center lg:w-2/5 text-center lg:text-left">
                        <div className="rounded-full bg-white/20 p-4 w-16 h-16 flex items-center justify-center mb-4">
                            <Train className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-white font-semibold text-xl sm:text-2xl mb-2">Search Trains</h2>
                        <p className="text-orange-50 text-sm sm:text-base">Find trains by name or number</p>
                    </div>

                    {/* Right section - Form */}
                    <form onSubmit={handleForm} className="p-6 sm:p-8 lg:p-10 flex-1">
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="trainSearch" className="block text-sm font-medium text-gray-700">
                                    Train Name or Number
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Search className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="trainSearch"
                                        type="text"
                                        autoFocus
                                        value={field}
                                        onChange={handleField}
                                        onFocus={() => setIsFocused(true)}
                                        onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                                        className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 bg-gray-50 focus:bg-white text-sm sm:text-base"
                                        placeholder="Enter train name or number"
                                    />

                                    {trainSuggestions?.length > 0 && isFocused && (
                                        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden max-h-64 overflow-y-auto">
                                            <ul>
                                                {trainSuggestions?.map((suggestion, index) => (
                                                    <li
                                                        key={index}
                                                        onClick={() => handleSuggestionClick(suggestion)}
                                                        className="px-4 py-3 hover:bg-orange-50 cursor-pointer transition-colors duration-150 border-b border-gray-100 last:border-0"
                                                    >
                                                        <HighlightedText text={suggestion.trainName} highlight={field} />
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Search by train name or number to get details</p>
                            </div>

                            <Button
                                type="submit"
                                className="w-full py-3 px-4 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 flex items-center justify-center gap-2 text-sm sm:text-base"
                            >
                                <Search className="h-5 w-5" />
                                <span>Search Train</span>
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}