import React from 'react';

export default function DisplayStation({ station, button, buttonLabel, onButtonClick }) {
    return (
        <div className="p-3 md:p-4">
            <div className="bg-white hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden border border-gray-200 h-full flex flex-col">
                {/* Station Header with Code Badge */}
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 relative">
                    <span className="absolute top-3 right-3 bg-white text-orange-600 text-sm font-bold px-2 py-1 rounded-md shadow-sm">
                        {station.stationCode}
                    </span>
                    <h3 className="text-white font-bold text-xl truncate pr-16">
                        {station.stationName}
                    </h3>
                </div>

                {/* Station Content */}
                <div className="p-5 flex-grow">
                    <div className="flex flex-row justify-around">
                        <div className="flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <div className="ml-3">
                                <p className="text-sm text-gray-500">City</p>
                                <p className="font-medium text-gray-800 text-xl">{station.city}</p>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                            </svg>
                            <div className="ml-3">
                                <p className="text-sm text-gray-500">State</p>
                                <p className="font-medium text-gray-800 text-xl">{station.state}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Button */}
                {button && (
                    <div className="px-5 pb-5 mt-2">
                        <button
                            type="button"
                            onClick={() => onButtonClick(station)}
                            className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                        >
                            <span>{buttonLabel}</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}