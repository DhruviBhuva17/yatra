import React, { useState, useCallback } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

export default function AddStation() {
    const [formData, setFormData] = useState({
        stationName: "",
        stationCode: "",
        state: "",
        city: ""
    });
    
    const [isSubmitting, setIsSubmitting] = useState(false);

    const notify = useCallback((message, state) => {
        const toastConfig = {
            theme: 'colored',
            autoClose: 2000,
            position: 'top-right'
        };
        
        return state === 'success' 
            ? toast.success(message, toastConfig)
            : toast.error(message, toastConfig);
    }, []);

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: value
        }));
    };

    const resetForm = () => {
        setFormData({
            stationName: "",
            stationCode: "",
            state: "",
            city: ""
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { stationName, stationCode, state, city } = formData;

        // Validate all fields
        if (!stationName || !stationCode || !state || !city) {
            notify("All fields are required", 'error');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch('/api/v1/stations/add-station', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!result.success) {
                notify(result.message, 'error');
                return;
            }

            notify(result.message, 'success');
            resetForm();
        } catch (error) {
            console.error(error);
            notify('Server error. Please try again later.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">
            <ToastContainer />
            
            <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-orange-500 p-6">
                    <h1 className="text-2xl font-bold text-white">Add New Station</h1>
                    <p className="text-orange-100 mt-1">Enter the station details below</p>
                </div>
                
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="stationName" className="block text-sm font-medium text-gray-700">
                                Station Name*
                            </label>
                            <input
                                id="stationName"
                                value={formData.stationName}
                                onChange={handleInputChange}
                                placeholder="Enter station name"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                            />
                        </div>
                        
                        <div className="space-y-2">
                            <label htmlFor="stationCode" className="block text-sm font-medium text-gray-700">
                                Station Code*
                            </label>
                            <input
                                id="stationCode"
                                value={formData.stationCode}
                                onChange={handleInputChange}
                                placeholder="Enter station code"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                                maxLength={5}
                            />
                            <p className="text-xs text-gray-500">Usually a 2-5 letter code</p>
                        </div>
                        
                        <div className="space-y-2">
                            <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                                City*
                            </label>
                            <input
                                id="city"
                                value={formData.city}
                                onChange={handleInputChange}
                                placeholder="Enter city name"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                            />
                        </div>
                        
                        <div className="space-y-2">
                            <label htmlFor="state" className="block text-sm font-medium text-gray-700">
                                State*
                            </label>
                            <input
                                id="state"
                                value={formData.state}
                                onChange={handleInputChange}
                                placeholder="Enter state name"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                            />
                        </div>
                    </div>
                    
                    <div className="pt-4 flex gap-4">
                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-lg font-medium transition-colors focus:ring-2 focus:ring-orange-300 focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Adding...' : 'Add Station'}
                        </button>
                        <button 
                            type="button" 
                            onClick={resetForm}
                            className="flex-1 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 py-3 px-6 rounded-lg font-medium transition-colors focus:ring-2 focus:ring-gray-300 focus:outline-none"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}