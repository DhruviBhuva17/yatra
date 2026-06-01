import React, { useState } from 'react';
import { Button } from '../index.js';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { Train, Activity } from 'lucide-react';

export default function TrainRunningStatus() {
    const [trainNumber, setTrainNumber] = useState("");

    const handleCheck = (e) => {
        e.preventDefault();

        if (trainNumber.trim().length === 0) {
            toast.error("Please enter a train number", {
                theme: 'colored',
                autoClose: 3000
            });
            return;
        }

        toast.success("Checking train status...", {
            theme: 'colored',
            autoClose: 3000
        });

        // Add your navigation or API call here
    };

    return (
        <div className="container mx-auto px-4 mt-16 max-w-3xl pb-8">
            <ToastContainer />

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="flex flex-col lg:flex-row">
                    {/* Left section - Hero */}
                    <div className="bg-gradient-to-r from-orange-500 to-orange-400 p-6 lg:p-8 flex flex-col justify-center items-center lg:w-1/3">
                        <div className="flex items-center mb-4">
                            <div className="rounded-full bg-white/20 p-3 flex items-center justify-center mr-4">
                                <Train className="w-6 h-6 text-white" />
                            </div>
                        </div>
                        <h2 className="text-white font-semibold text-xl mb-2">Live Train Status</h2>
                        <p className="text-orange-50 text-sm">Get real-time updates on your train's location and schedule</p>
                    </div>

                    {/* Right section - Form */}
                    <form onSubmit={handleCheck} className="p-6 lg:p-8 flex-1">
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="trainNumberInput" className="block text-sm font-medium text-gray-700">
                                    Train Number
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Train className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="trainNumberInput"
                                        type="number"
                                        autoFocus
                                        value={trainNumber}
                                        onChange={(e) => setTrainNumber(e.target.value)}
                                        className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 bg-gray-50 focus:bg-white"
                                        placeholder="Enter train number"
                                    />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Enter the train number to check its current running status</p>
                            </div>

                            <Button
                                type="submit"
                                className="w-full py-3 px-4 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 flex items-center justify-center gap-2"
                            >
                                <Activity className="h-5 w-5" />
                                <span>Check Live Status</span>
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}