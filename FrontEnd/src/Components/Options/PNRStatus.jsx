import React, { useState, useCallback, useId } from 'react';
import { Button } from '../index.js';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { Ticket, Search, CheckCircle, Clock } from 'lucide-react';

export default function PNRStatus() {
    const [pnrNo, setPnrNo] = useState("");
    const navigate = useNavigate();
    const id = useId();

    const notify = useCallback((message, type) => {
        if (type === 'success') {
            toast.success(message, {
                theme: 'colored',
                autoClose: 3000,
                toastId: id
            });
        } else {
            toast.error(message, {
                theme: 'colored',
                autoClose: 3000,
                toastId: id
            });
        }
    }, [id]);

    const handleForm = async (e) => {
        e.preventDefault();

        if (pnrNo.trim().length === 0 || pnrNo.trim().length !== 10) {
            notify("Enter 10 digit PNR number", 'error');
            return;
        }

        localStorage.setItem('pnrFormData', JSON.stringify(pnrNo));
        notify("Checking PNR status...", 'success');
        navigate('/pnr-status');
    };

    return (
        <div className="container mx-auto px-4 pb-8 mt-8 sm:mt-12 lg:mt-16 max-w-4xl">
            <ToastContainer />

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="flex flex-col lg:flex-row">
                    {/* Left section - Hero */}
                    <div className="bg-gradient-to-br from-orange-500 to-orange-400 p-6 sm:p-8 lg:p-10 flex flex-col justify-center items-center lg:w-2/5 text-center">
                        <div className="rounded-full bg-white/20 p-4 w-16 h-16 flex items-center justify-center mb-4">
                            <Ticket className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-white font-semibold text-xl sm:text-2xl mb-2">Check PNR Status</h2>
                        <p className="text-orange-50 text-sm sm:text-base mb-6">Track your booking status instantly</p>
                        
                        {/* Info Cards */}
                        <div className="w-full max-w-xs space-y-3">
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                                <span className="text-white text-xs sm:text-sm text-left">Real-time status updates</span>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 flex items-center gap-3">
                                <Clock className="w-5 h-5 text-white flex-shrink-0" />
                                <span className="text-white text-xs sm:text-sm text-left">Instant verification</span>
                            </div>
                        </div>
                    </div>

                    {/* Right section - Form */}
                    <form onSubmit={handleForm} className="p-6 sm:p-8 lg:p-10 flex-1">
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="pnrInput" className="block text-sm font-medium text-gray-700">
                                    PNR Number
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Ticket className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="pnrInput"
                                        type="number"
                                        autoFocus
                                        value={pnrNo}
                                        onChange={(e) => setPnrNo(e.target.value)}
                                        maxLength={10}
                                        className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 bg-gray-50 focus:bg-white text-sm sm:text-base"
                                        placeholder="Enter 10 digit PNR"
                                    />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Enter your 10-digit PNR number to check booking status</p>
                            </div>

                            {/* Sample PNR Info Box */}
                            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                                <h4 className="text-sm font-medium text-orange-900 mb-2">Where to find PNR?</h4>
                                <p className="text-xs text-orange-700">
                                    Your PNR number is a 10-digit unique number printed on your ticket. It's located at the top-left corner of your e-ticket or SMS.
                                </p>
                            </div>

                            <Button
                                type="submit"
                                className="w-full py-3 px-4 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 flex items-center justify-center gap-2 text-sm sm:text-base"
                            >
                                <Search className="h-5 w-5" />
                                <span>Check Status</span>
                            </Button>

                            {/* Additional Features */}
                            <div className="pt-4 border-t border-gray-200">
                                <p className="text-xs text-gray-500 text-center mb-3">You can also check:</p>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        className="text-xs sm:text-sm text-orange-600 hover:text-orange-700 font-medium py-2 px-3 rounded-lg hover:bg-orange-50 transition-colors"
                                    >
                                        Train Schedule
                                    </button>
                                    <button
                                        type="button"
                                        className="text-xs sm:text-sm text-orange-600 hover:text-orange-700 font-medium py-2 px-3 rounded-lg hover:bg-orange-50 transition-colors"
                                    >
                                        Seat Availability
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}