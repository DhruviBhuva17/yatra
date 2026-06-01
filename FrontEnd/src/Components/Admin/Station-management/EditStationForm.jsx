import React, { useState } from 'react';

export default function EditStationForm({ selectedStation, handleEditStation, handleUpdate, handleCancel }) {
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        if (!selectedStation.stationName?.trim()) newErrors.stationName = "Station name is required";
        if (!selectedStation.stationCode?.trim()) newErrors.stationCode = "Station code is required";
        if (!selectedStation.city?.trim()) newErrors.city = "City is required";
        if (!selectedStation.state?.trim()) newErrors.state = "State is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            handleUpdate();
        }
    };

    return (
        <div className="w-full py-10 px-4 bg-gray-100 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-t-orange-500 max-w-md w-full">
                <h2 className="text-xl font-bold mb-6 text-gray-800">Edit Station Details</h2>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="space-y-4">
                        <div className="form-group">
                            <label htmlFor="name" className="block text-gray-700 font-medium mb-1">
                                Station Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="name"
                                name="stationName"
                                type="text"
                                className={`text-gray-800 border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500 ${errors.stationName ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                value={selectedStation.stationName || ''}
                                onChange={handleEditStation}
                                autoComplete="off"
                            />
                            {errors.stationName && (
                                <p className="text-red-500 text-sm mt-1">{errors.stationName}</p>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="code" className="block text-gray-700 font-medium mb-1">
                                Station Code <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="code"
                                name="stationCode"
                                type="text"
                                className={`text-gray-800 border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500 ${errors.stationCode ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                value={selectedStation.stationCode || ''}
                                onChange={handleEditStation}
                                autoComplete="off"
                            />
                            {errors.stationCode && (
                                <p className="text-red-500 text-sm mt-1">{errors.stationCode}</p>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="city" className="block text-gray-700 font-medium mb-1">
                                City <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="city"
                                name="city"
                                type="text"
                                className={`text-gray-800 border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500 ${errors.city ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                value={selectedStation.city || ''}
                                onChange={handleEditStation}
                                autoComplete="off"
                            />
                            {errors.city && (
                                <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="state" className="block text-gray-700 font-medium mb-1">
                                State <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="state"
                                name="state"
                                type="text"
                                className={`text-gray-800 border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500 ${errors.state ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                value={selectedStation.state || ''}
                                onChange={handleEditStation}
                                autoComplete="off"
                            />
                            {errors.state && (
                                <p className="text-red-500 text-sm mt-1">{errors.state}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-md transition duration-200"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-md transition duration-200"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}