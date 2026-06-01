import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { loginAdmin } from '../../store/authSlice.js';
import { LogIn, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

export default function AdminLogin() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [isLoading, setIsLoading] = useState(false);

    const loginToAccount = async (data) => {
        try {
            setIsLoading(true);
            const response = await fetch('/api/v1/admin/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) throw new Error('Network Error');

            const result = await response.json();
            if (!result?.success) throw new Error('Something went wrong');

            localStorage.setItem('accessToken', result.data.accessToken);
            dispatch(loginAdmin(result.data));
            toast.success('Login successful! Redirecting...');
            setTimeout(() => navigate('/admin-dashboard/admin-panel'), 1000);
        } catch (error) {
            console.error(error);
            toast.error('Login failed. Please check your credentials.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-gray-50">
            <ToastContainer />

            <section
                className="relative w-full min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2000')",
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 pointer-events-none" aria-hidden="true"></div>

                <div className="relative z-10 container mx-auto px-4 py-12 flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="w-full max-w-5xl"
                    >
                        <div className="flex flex-col md:flex-row bg-white rounded-3xl shadow-2xl overflow-hidden">
                            <div className="md:w-1/2 bg-gradient-to-br from-orange-500 to-orange-400 p-12 flex flex-col items-center justify-center text-white">
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    className="text-center"
                                >
                                    <Shield className="w-24 h-24 mx-auto mb-6 animate-pulse" />
                                    <h1 className="text-4xl font-bold mb-4">
                                        Admin Portal
                                    </h1>
                                    <p className="text-orange-100 text-lg mb-8">
                                        Secure access for administrators
                                    </p>
                                    
                                    <div className="space-y-4 text-left">
                                        {[
                                            { icon: "🎫", text: "Manage Bookings" },
                                            { icon: "🚂", text: "Train Management" },
                                            { icon: "👥", text: "User Administration" },
                                        ].map((feature, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                                                className="flex items-center gap-3"
                                            >
                                                <span className="text-2xl">{feature.icon}</span>
                                                <span className="text-orange-50">{feature.text}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>

                            <div className="w-full md:w-1/2 p-8 sm:p-12 flex flex-col justify-center bg-white">
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, delay: 0.3 }}
                                >
                                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
                                        Admin Login
                                    </h2>
                                    <p className="text-lg text-gray-600 mb-8">
                                        Enter your admin credentials
                                    </p>

                                    <form onSubmit={handleSubmit(loginToAccount)} className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Username
                                            </label>
                                            <input
                                                type="text"
                                                {...register("username", { required: "Username is required" })}
                                                autoFocus
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 ${
                                                    errors.username ? "border-red-500" : "border-gray-300"
                                                }`}
                                                placeholder="Enter admin username"
                                            />
                                            {errors.username && (
                                                <p className="text-red-600 text-sm mt-1">{errors.username.message}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Password
                                            </label>
                                            <input
                                                type="password"
                                                {...register("password", { required: "Password is required" })}
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 ${
                                                    errors.password ? "border-red-500" : "border-gray-300"
                                                }`}
                                                placeholder="Enter admin password"
                                            />
                                            {errors.password && (
                                                <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>
                                            )}
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className={`w-full py-3 px-8 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-medium text-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105 ${
                                                isLoading ? "opacity-70 cursor-not-allowed" : ""
                                            }`}
                                        >
                                            {isLoading ? (
                                                <span className="inline-flex items-center justify-center">
                                                    <svg
                                                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <circle
                                                            className="opacity-25"
                                                            cx="12"
                                                            cy="12"
                                                            r="10"
                                                            stroke="currentColor"
                                                            strokeWidth="4"
                                                        ></circle>
                                                        <path
                                                            className="opacity-75"
                                                            fill="currentColor"
                                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                        ></path>
                                                    </svg>
                                                    Logging in...
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center justify-center">
                                                    Login <LogIn className="ml-2 w-5 h-5" />
                                                </span>
                                            )}
                                        </button>
                                    </form>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}