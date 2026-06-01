import React from 'react';
import { Train, Calendar, Tag, MapPin } from 'lucide-react';

export default function DisplaySchedule({ schedule, button, buttonLabel, onButtonClick }) {
    return (
        <div
            key={schedule._id}
            className="w-full max-w-3xl bg-white rounded-xl shadow-md overflow-hidden border-l-4 border-orange-500 p-6 m-4"
        >
            {/* Header with train info and action button */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                    <Train className="text-orange-600" size={24} />
                    <h2 className="text-2xl font-bold text-gray-800">
                        {schedule.trainName} <span className="text-orange-600">#{schedule.trainNo}</span>
                    </h2>
                </div>
                {button && (
                    <button
                        type="button"
                        onClick={() => onButtonClick(schedule)}
                        className="bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg px-4 py-2 transition-colors duration-200 flex items-center gap-1"
                    >
                        {buttonLabel}
                    </button>
                )}
            </div>

            {/* Schedule details */}
            <div className="space-y-4 mb-6">
                {/* Available days */}
                <div className="flex items-start gap-2">
                    <div className="mt-1">
                        <Calendar className="text-orange-600" size={20} />
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700">Available days</h3>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {schedule.days.map((day, index) => (
                                <span
                                    key={index}
                                    className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded"
                                >
                                    {day}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Available Classes */}
                <div className="flex items-start gap-2">
                    <div className="mt-1">
                        <Tag className="text-orange-600" size={20} />
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700">Available Classes</h3>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {schedule.fares[0]?.[0]?.classFares?.map((classFare, index) => (
                                <span
                                    key={index}
                                    className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded"
                                >
                                    {classFare.className}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Route details and fares */}
            <div className="space-y-4">
                {schedule.fares[0]?.map((fare, index) => (
                    <div
                        key={index}
                        className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <MapPin className="text-orange-600" size={20} />
                            <h3 className="font-medium text-gray-800">
                                {fare.sourceStation} → {fare.destinationStation}
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {fare.classFares.map((classFare, idx) => (
                                <div key={idx} className="flex justify-between bg-white p-3 rounded shadow-sm">
                                    <span className="font-medium text-gray-700">{classFare.className}</span>
                                    <span className="font-bold text-orange-600">₹{classFare.fare}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}