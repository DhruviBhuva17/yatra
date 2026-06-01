import React from 'react';

export default function LoaderComponent({ label }) {
    return (
        <div role="status" className="flex flex-col justify-center items-center mt-40 space-y-6">
            <div className="relative">
                {/* Outer pulsing circle */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-orange-500 via-orange-400 to-white blur-md opacity-70 animate-pulse"></div>

                {/* Spinner */}
                <div className="relative">
                    <svg className="w-20 h-20" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        <circle
                            className="opacity-25"
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="none"
                        />
                        <path
                            className="opacity-75"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeLinecap="round"
                            strokeWidth="8"
                            d="M 50,10
                 A 40,40 0 0 1 90,50"
                        >
                            <animateTransform
                                attributeName="transform"
                                type="rotate"
                                from="0 50 50"
                                to="360 50 50"
                                dur="1s"
                                repeatCount="indefinite" />
                        </path>

                        {/* Define gradient */}
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#FFA500" />
                                <stop offset="50%" stopColor="#FF8C00" />
                                <stop offset="100%" stopColor="#FFFFFF" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
            </div>

            {/* Label with animation */}
            <div className="text-center">
                <span className="text-gray-800 text-xl font-medium tracking-wide">{label}</span>
                <div className="flex justify-center mt-2 space-x-1">
                    <div className="w-2 h-2 rounded-full bg-orange-600 animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                </div>
            </div>
        </div>
    );
}
