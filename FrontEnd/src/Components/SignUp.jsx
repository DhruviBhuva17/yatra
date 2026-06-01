import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { register as registerUser } from '../store/authSlice.js';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { UserPlus, ChevronRight, Check, Train } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SignUp() {
    const dispatch = useDispatch();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const location = useLocation();
    const [isLoading, setIsLoading] = useState(false);

    const notify = (message, state) => {
        if (state === true)
            toast.success(message, {
                autoClose: 3000,
                theme: 'colored',
                icon: <Check className="w-6 h-6" />
            });
        else
            toast.error(message, {
                autoClose: 3000,
                theme: 'colored'
            });
    };

    const selectErrorType = (message) => {
        if (message === "User already exist with same username or Mobile No or email")
            notify(message, false);
        else
            notify("Sign Up failed due to a server error. Please try again later.", false);
    };

    const createAccount = async (data) => {
        try {
            setIsLoading(true);
            const response = await fetch('/api/v1/users/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (!result.success)
                selectErrorType(result.message);
            else {
                dispatch(registerUser(result.data));

                notify(result.message || "Login successful! Redirecting...", true);
                const redirectTo = location.state?.from || "/";
                setTimeout(() => navigate(redirectTo, { replace: true }), 1000);

            }
        } catch (error) {
            console.error('Error:', error);
            notify("Sign Up failed due to a server error. Please try again later.", false);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-gray-50">
            <ToastContainer />

            {/* Hero Section with Background */}
            <section
                className="relative w-full min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2000')",
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 pointer-events-none" aria-hidden="true"></div>

                {/* SignUp Container */}
                <div className="relative z-10 container mx-auto px-4 py-12 flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="w-full max-w-6xl"
                    >
                        <div className="flex flex-col md:flex-row bg-white rounded-3xl shadow-2xl overflow-hidden">
                            {/* Left Side - Branding */}
                            <div className="md:w-5/12 bg-gradient-to-br from-orange-500 to-orange-400 p-12 flex flex-col items-center justify-center text-white">
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    className="text-center"
                                >
                                    <Train className="w-20 h-20 mx-auto mb-6 animate-pulse" />
                                    <h1 className="text-4xl font-bold mb-4">
                                        Join Us Today!
                                    </h1>
                                    <p className="text-orange-100 text-lg mb-8">
                                        Start your journey with seamless train bookings
                                    </p>

                                    <div className="space-y-4 text-left">
                                        {[
                                            { icon: "🎫", text: "Instant Ticket Booking" },
                                            { icon: "💳", text: "Secure Payment Options" },
                                            { icon: "🔍", text: "Live Train Tracking" },
                                            { icon: "🎯", text: "24/7 Customer Support" },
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

                            {/* Right Side - Form */}
                            <div className="w-full md:w-7/12 p-8 sm:p-12 flex flex-col justify-center bg-white">
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, delay: 0.3 }}
                                >
                                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
                                        Create Your Account
                                    </h2>
                                    <p className="text-lg text-gray-600 mb-8">
                                        Fill in your details to get started
                                    </p>

                                    <form onSubmit={handleSubmit(createAccount)} className="space-y-5">
                                        {/* Name and Username */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Full Name
                                                </label>
                                                <input
                                                    type="text"
                                                    {...register("name", { required: "Full name is required" })}
                                                    autoFocus
                                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 ${errors.name ? "border-red-500" : "border-gray-300"
                                                        }`}
                                                    placeholder="Enter your full name"
                                                />
                                                {errors.name && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Username
                                                </label>
                                                <input
                                                    type="text"
                                                    {...register("username", { required: "Username is required" })}
                                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 ${errors.username ? "border-red-500" : "border-gray-300"
                                                        }`}
                                                    placeholder="Choose a username"
                                                />
                                                {errors.username && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.username.message}</p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                {...register("email", {
                                                    required: "Email is required",
                                                    validate: {
                                                        matchPattern: (value) =>
                                                            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                                            "Email address must be in valid format",
                                                    }
                                                })}
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 ${errors.email ? "border-red-500" : "border-gray-300"
                                                    }`}
                                                placeholder="Enter your email"
                                            />
                                            {errors.email && (
                                                <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                                            )}
                                        </div>

                                        {/* Password and Mobile */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Password
                                                </label>
                                                <input
                                                    type="password"
                                                    {...register("password", {
                                                        required: "Password is required",
                                                        minLength: { value: 6, message: "Password should contain at least 6 characters" }
                                                    })}
                                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 ${errors.password ? "border-red-500" : "border-gray-300"
                                                        }`}
                                                    placeholder="Create a password"
                                                />
                                                {errors.password && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Mobile Number
                                                </label>
                                                <input
                                                    type="tel"
                                                    {...register("mobileNo", {
                                                        required: "Mobile number is required",
                                                        minLength: { value: 10, message: "Mobile no must be 10 digits" },
                                                        maxLength: { value: 10, message: "Mobile no must be 10 digits" }
                                                    })}
                                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 ${errors.mobileNo ? "border-red-500" : "border-gray-300"
                                                        }`}
                                                    placeholder="Enter mobile number"
                                                />
                                                {errors.mobileNo && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.mobileNo.message}</p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Submit Button */}
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className={`w-full py-3 px-8 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-medium text-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105 ${isLoading ? "opacity-70 cursor-not-allowed" : ""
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
                                                    Creating Account...
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center justify-center">
                                                    Create Account <UserPlus className="ml-2 w-5 h-5" />
                                                </span>
                                            )}
                                        </button>

                                        {/* Links */}
                                        <div className="flex flex-col items-center gap-3 mt-6 text-gray-600">
                                            <p className="text-center">
                                                Already have an account?{" "}
                                                <Link
                                                    to="/login"
                                                    className="text-orange-500 font-medium hover:text-orange-600 hover:underline inline-flex items-center"
                                                >
                                                    Sign In <ChevronRight size={14} className="ml-1" />
                                                </Link>
                                            </p>
                                        </div>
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