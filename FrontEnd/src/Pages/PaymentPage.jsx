import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import useDebounce from '../customHooks/deBounceHook';

import { CreditCard, Smartphone, Banknote, ArrowRight, Shield, Clock } from 'lucide-react';

export default function PaymentPage() {
    const [journeyData, setJourneyData] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [savePaymentInfo, setSavePaymentInfo] = useState(false);
    const [recentMethods, setRecentMethods] = useState([]);

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    useEffect(() => {
        const storedJourneyData = localStorage.getItem('journeyData');
        if (storedJourneyData) {
            setJourneyData(JSON.parse(storedJourneyData));
        } else {
            toast.error("Journey data not found. Please start your booking again.", { theme: 'colored' });
            setTimeout(() => navigate('/', { replace: true }), 2000);
        }

        const storedMethods = localStorage.getItem('recentPaymentMethods');
        if (storedMethods) {
            setRecentMethods(JSON.parse(storedMethods));
        }
    }, [navigate]);

    const notify = (message, state) => {
        if (state === 'success')
            toast.success(message, { theme: 'colored' })
        else
            toast.error(message, { theme: 'colored' })
    }

    const generateUniquePNR = async () => {
        try {
            const res = await fetch('/api/v1/book-ticket/get-pnr', {
                method: 'GET'
            });

            if (!res.ok) {
                throw new Error('Failed to fetch PNR data');
            }

            const pnrList = await res.json();
            const existingPNRs = pnrList.data;

            let pnr;
            do {
                const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
                const now = Date.now().toString().slice(-4);
                pnr = `${random}${now}`;
            } while (existingPNRs.includes(pnr));

            return pnr;
        } catch (error) {
            console.error('Error generating PNR:', error);
            notify('Error generating booking reference', 'error');
            throw error;
        }
    }

    const handlePaymentSuccess = async (response) => {
        try {
            setIsLoading(true);

            if (savePaymentInfo && !recentMethods.includes(paymentMethod)) {
                const updatedMethods = [paymentMethod, ...recentMethods.slice(0, 2)];
                localStorage.setItem('recentPaymentMethods', JSON.stringify(updatedMethods));
            }

            const pnrNo = await generateUniquePNR();
            localStorage.setItem('pnrNo', JSON.stringify(pnrNo));

            const formData = {
                trainId: journeyData.train._id,
                dateOfJourney: journeyData.date,
                pnrNo,
                source: journeyData.source,
                destination: journeyData.destination,
                departureTime: journeyData.departureTime,
                arrivalTime: journeyData.arrivalTime,
                className: journeyData.type,
                passengers: journeyData.passengers,
                totalFare: journeyData.prices[journeyData.type] * journeyData.passengers.length,
                paymentMethod,
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
                currency: 'INR'
            };

            const bookingResponse = await fetch('/api/v1/book-ticket/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const result = await bookingResponse.json();

            if (!result.success) {
                notify("An unexpected error occurred. Please try again later.", 'error');
                setTimeout(() => {
                    navigate('/', { replace: true });
                }, 2000);
            } else {
                notify(result.message, 'success');
                setTimeout(() => {
                    navigate('/print-ticket', { replace: true });
                }, 2000);
            }
        } catch (error) {
            console.error('Booking error:', error);
            notify('Failed to complete booking. Please try again.', 'error');
        } finally {
            setIsLoading(false);
        }
    }

    const createOrder = async () => {
        try {
            setIsLoading(true);

            if (!journeyData) {
                throw new Error('Journey data is missing');
            }

            const bookingData = {
                amount: journeyData.prices[journeyData.type] * journeyData.passengers.length,
                currency: 'INR'
            }

            const response = await fetch('/api/v1/payments/create-booking', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(bookingData),
            });

            if (!response.ok) {
                throw new Error('Failed to create payment order');
            }

            const orderData = await response.json();

            if (!orderData.success) {
                notify(orderData.message, 'error');
                throw new Error(orderData.message);
            }

            return orderData.data;
        } catch (error) {
            console.error('Order creation error:', error);
            notify('Payment initialization failed. Please try again.', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const handlePayment = async () => {
        if (!paymentMethod) {
            notify('Please select a payment method', 'error');
            return;
        }

        try {
            const order = await createOrder();

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: order.amount / 100,
                currency: order.currency,
                name: 'Train Booking',
                description: 'Booking Payment',
                order_id: order.id,
                handler: handlePaymentSuccess,
                prefill: {
                    name: userData?.name || '',
                    email: userData?.email || '',
                    contact: userData?.mobileNo || '',
                },
                notes: {
                    address: 'Razorpay Corporate Office',
                },
                theme: {
                    color: '#f97316',
                },
                method: {
                    upi: paymentMethod === 'upi',
                    card: paymentMethod === 'card',
                    netbanking: paymentMethod === 'netbanking',
                    wallet: paymentMethod === 'wallet'
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (error) {
            console.error('Payment error:', error);
            notify('Payment process failed. Please try again later.', 'error');
        }
    };

    const debounceHandlePayment = useDebounce(handlePayment, 500);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    };

    if (!journeyData) {
        return (
            <div className="min-h-screen flex justify-center items-center bg-gray-50">
                <div className="animate-pulse w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    const totalFare = journeyData.prices[journeyData.type] * journeyData.passengers.length;

    return (
        <div className="relative top-1/3 min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <ToastContainer position="top-right" autoClose={3000} />

            <div className="max-w-4xl mx-auto">
                {/* Journey Summary Card */}
                <div className="mb-8 bg-white rounded-xl shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-orange-600 to-orange-400 px-6 py-4">
                        <h3 className="text-xl font-semibold text-white">Journey Summary</h3>
                    </div>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <div className="flex items-center mb-4">
                                <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                                <p className="text-lg font-medium">{journeyData.source}</p>
                            </div>
                            <div className="flex items-center">
                                <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                                <p className="text-lg font-medium">{journeyData.destination}</p>
                            </div>
                        </div>
                        <div>
                            <div className="mb-2">
                                <span className="text-gray-500">Date:</span> <span className="font-medium">{new Date(journeyData.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                            </div>
                            <div className="mb-2">
                                <span className="text-gray-500">Class:</span> <span className="font-medium capitalize">{journeyData.type}</span>
                            </div>
                            <div>
                                <span className="text-gray-500">Passengers:</span> <span className="font-medium">{journeyData.passengers.length}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Payment Section */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-orange-600 to-orange-400 px-6 py-4">
                        <h2 className="text-2xl font-bold text-white">Choose Payment Method</h2>
                    </div>

                    <div className="p-6">
                        {/* Recent methods if available */}
                        {recentMethods.length > 0 && (
                            <div className="mb-6">
                                <h4 className="text-sm font-medium text-gray-500 mb-3">RECENT METHODS</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {recentMethods.map((method) => (
                                        <div
                                            key={`recent-${method}`}
                                            onClick={() => setPaymentMethod(method)}
                                            className={`p-3 border rounded-lg cursor-pointer flex items-center ${paymentMethod === method
                                                ? 'border-orange-500 bg-orange-50'
                                                : 'border-gray-200 hover:bg-gray-50'
                                                }`}
                                        >
                                            {method === 'upi' && <Smartphone className="w-5 h-5 text-orange-500 mr-2" />}
                                            {method === 'card' && <CreditCard className="w-5 h-5 text-orange-500 mr-2" />}
                                            {method === 'netbanking' && <Banknote className="w-5 h-5 text-orange-500 mr-2" />}
                                            {method === 'wallet' && <Shield className="w-5 h-5 text-orange-500 mr-2" />}
                                            <span className="text-sm font-medium capitalize">
                                                {method === 'upi' ? 'UPI' :
                                                    method === 'card' ? 'Credit/Debit Card' :
                                                        method === 'netbanking' ? 'Net Banking' : 'Wallet'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-4 border-b border-gray-200"></div>
                            </div>
                        )}

                        {/* All payment methods */}
                        <h4 className="text-sm font-medium text-gray-500 mb-3">ALL PAYMENT OPTIONS</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {[
                                { id: 'upi', name: 'UPI', icon: <Smartphone className="w-5 h-5" /> },
                                { id: 'card', name: 'Credit/Debit Card', icon: <CreditCard className="w-5 h-5" /> },
                                { id: 'netbanking', name: 'Net Banking', icon: <Banknote className="w-5 h-5" /> },
                                { id: 'wallet', name: 'Wallet', icon: <Shield className="w-5 h-5" /> }
                            ].map((method) => (
                                <div key={method.id} className="relative">
                                    <input
                                        type="radio"
                                        id={method.id}
                                        name="paymentMethod"
                                        value={method.id}
                                        checked={paymentMethod === method.id}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="hidden peer"
                                    />
                                    <label
                                        htmlFor={method.id}
                                        className="flex items-center p-4 border rounded-lg cursor-pointer transition-all peer-checked:border-orange-500 peer-checked:bg-orange-50 hover:bg-gray-50"
                                    >
                                        <div className={`flex items-center justify-center w-6 h-6 mr-3 rounded-full border ${paymentMethod === method.id
                                            ? 'border-orange-500 bg-orange-500'
                                            : 'border-gray-300'
                                            }`}>
                                            {paymentMethod === method.id && (
                                                <div className="w-2 h-2 rounded-full bg-white"></div>
                                            )}
                                        </div>
                                        <div className="flex items-center">
                                            <span className={`mr-2 ${paymentMethod === method.id ? 'text-orange-500' : 'text-gray-400'}`}>
                                                {method.icon}
                                            </span>
                                            <span className="font-medium">
                                                {method.name}
                                            </span>
                                        </div>
                                    </label>
                                </div>
                            ))}
                        </div>

                        {/* Save payment info option */}
                        <div className="mt-6">
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={savePaymentInfo}
                                    onChange={() => setSavePaymentInfo(!savePaymentInfo)}
                                    className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                                />
                                <span className="ml-2 text-sm text-gray-600">
                                    Save this payment method for future bookings
                                </span>
                            </label>
                        </div>

                        {/* Order summary */}
                        <div className="mt-8 border-t border-gray-200 pt-6">
                            <h4 className="text-lg font-semibold mb-4">Order Summary</h4>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Fare ({journeyData.passengers.length} passenger{journeyData.passengers.length > 1 ? 's' : ''})</span>
                                    <span>{formatCurrency(totalFare)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Convenience Fee</span>
                                    <span>Free</span>
                                </div>
                                <div className="border-t border-gray-200 pt-2 mt-2">
                                    <div className="flex justify-between font-semibold">
                                        <span>Total Amount</span>
                                        <span className="text-orange-600">{formatCurrency(totalFare)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Secure payment note */}
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-100 flex items-start">
                            <Shield className="w-5 h-5 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                            <p className="text-sm text-gray-600">
                                Your payment information is secure. We use industry-standard encryption to protect your personal data.
                            </p>
                        </div>

                        {/* Payment button */}
                        <button
                            onClick={debounceHandlePayment}
                            disabled={isLoading || !paymentMethod}
                            className={`mt-6 w-full flex items-center justify-center text-white py-4 px-6 rounded-lg text-lg font-semibold transition-all ${isLoading || !paymentMethod
                                ? 'bg-gray-300 cursor-not-allowed'
                                : 'bg-gradient-to-r from-orange-600 to-orange-400 hover:shadow-lg transform hover:-translate-y-0.5'
                                }`}
                        >
                            {isLoading ? (
                                <>
                                    <Clock className="animate-spin w-5 h-5 mr-2" />
                                    Processing...
                                </>
                            ) : (
                                <>
                                    Pay {formatCurrency(totalFare)}
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Cancel link */}
                <div className="mt-4 text-center">
                    <button
                        onClick={() => navigate(-1)}
                        className="text-gray-600 hover:text-orange-600 text-sm font-medium"
                    >
                        Return to previous step
                    </button>
                </div>
            </div>
        </div>
    );
}