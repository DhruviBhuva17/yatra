import React from 'react';
import { Header, Optionbar } from '../Components/index.js';
import AboutUs from '../Components/AboutUs.jsx';
import { motion } from 'framer-motion';

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen w-full overflow-x-hidden bg-gray-50">
            {/* Fixed Header */}
            <Header />

            {/* HERO SECTION */}
            <section
                className="relative w-full min-h-screen flex flex-col justify-center bg-cover bg-center bg-no-repeat"
                style={{
                    paddingTop: 'var(--header-height, 4rem)',
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2000')",
                }}
            >
                {/* Overlay (visual only, doesn't block interactions) */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 pointer-events-none" aria-hidden="true"></div>

                {/* HERO CONTENT */}
                <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24 lg:py-32 flex flex-col items-center text-center lg:text-left">
                    {/* Hero Text */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl mx-auto w-full"
                    >
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight px-2">
                            Travel with <span className="text-orange-500">Confidence</span>
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 mb-6 sm:mb-8 px-2">
                            Book your train tickets easily and enjoy a seamless journey experience
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-2">
                            <button className="bg-orange-500 hover:bg-orange-600 text-white py-2.5 sm:py-3 md:py-3.5 px-6 sm:px-8 md:px-10 rounded-full font-medium text-base sm:text-lg md:text-xl transition-all duration-300 hover:shadow-lg transform hover:scale-105 w-full sm:w-auto">
                                Book Now
                            </button>
                            <button className="border-2 border-white hover:border-orange-500 hover:bg-orange-500 text-white py-2.5 sm:py-3 md:py-3.5 px-6 sm:px-8 md:px-10 rounded-full font-medium text-base sm:text-lg md:text-xl transition-all duration-300 hover:shadow-lg transform hover:scale-105 w-full sm:w-auto">
                                Learn More
                            </button>
                        </div>
                    </motion.div>

                    {/* Optionbar */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mt-12 sm:mt-14 md:mt-16 w-full max-w-5xl px-2"
                    >
                        <Optionbar />
                    </motion.div>

                    {/* Scroll Indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="mt-8 sm:mt-10 md:mt-12 animate-bounce"
                    >
                        <svg
                            className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            ></path>
                        </svg>
                    </motion.div>
                </div>
            </section>

            {/* WHY CHOOSE US SECTION */}
            <section className="bg-white py-12 sm:py-16 md:py-20 lg:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="mb-10 sm:mb-12 md:mb-16"
                    >
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-3 sm:mb-4 px-2">
                            Why Choose Us?
                        </h2>
                        <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                            Experience the best train booking service with our comprehensive features
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
                        {[
                            {
                                icon: "🎫",
                                title: "Easy Booking",
                                description:
                                    "Book tickets in just a few clicks with our intuitive interface",
                            },
                            {
                                icon: "🔍",
                                title: "Live Tracking",
                                description:
                                    "Track your train and PNR status in real-time with accurate updates",
                            },
                            {
                                icon: "💳",
                                title: "Secure Payments",
                                description:
                                    "Safe and encrypted payment options for your peace of mind",
                            },
                            {
                                icon: "🎯",
                                title: "24/7 Support",
                                description:
                                    "Round-the-clock assistance for all your booking queries",
                            },
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-gradient-to-br from-orange-50 to-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4">{feature.icon}</div>
                                <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-2 sm:mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-sm sm:text-base md:text-lg text-gray-600">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* STATS SECTION */}
            <section className="bg-gradient-to-r from-orange-500 to-orange-400 py-12 sm:py-14 md:py-16 lg:py-20 text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 text-center">
                        {[
                            { number: "10M+", label: "Happy Travelers" },
                            { number: "50K+", label: "Daily Bookings" },
                            { number: "5000+", label: "Train Routes" },
                            { number: "99.9%", label: "Uptime" },
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="px-2"
                            >
                                <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-1 sm:mb-2">{stat.number}</div>
                                <p className="text-orange-100 text-sm sm:text-base md:text-lg lg:text-xl">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ABOUT US SECTION */}
            <section className="bg-gray-50">
                <AboutUs />
            </section>

            {/* FOOTER */}
            <footer className="bg-gray-900 text-white py-10 sm:py-12 md:py-14 lg:py-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
                        {[
                            {
                                title: "Quick Links",
                                links: ["Home", "Book Ticket", "PNR Status", "About Us"],
                            },
                            {
                                title: "Services",
                                links: [
                                    "Train Booking",
                                    "Live Status",
                                    "Search Trains",
                                    "Cancellation",
                                ],
                            },
                            {
                                title: "Support",
                                links: [
                                    "Help Center",
                                    "Contact Us",
                                    "FAQs",
                                    "Terms & Conditions",
                                ],
                            },
                        ].map((section, i) => (
                            <div key={i} className="text-center sm:text-left">
                                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4 text-orange-500">
                                    {section.title}
                                </h3>
                                <ul className="space-y-2 text-gray-300 text-sm sm:text-base">
                                    {section.links.map((link, j) => (
                                        <li key={j}>
                                            <a
                                                href="#"
                                                className="hover:text-orange-400 transition-colors"
                                            >
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        {/* Socials */}
                        <div className="text-center sm:text-left">
                            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4 text-orange-500">
                                Connect
                            </h3>
                            <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">
                                Follow us on social media
                            </p>
                            <div className="flex gap-3 sm:gap-4 text-xl sm:text-2xl md:text-3xl justify-center sm:justify-start">
                                <a
                                    href="#"
                                    className="hover:text-orange-400 transition-colors"
                                >
                                    📘
                                </a>
                                <a
                                    href="#"
                                    className="hover:text-orange-400 transition-colors"
                                >
                                    🐦
                                </a>
                                <a
                                    href="#"
                                    className="hover:text-orange-400 transition-colors"
                                >
                                    📷
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-10 sm:mt-12 pt-6 sm:pt-8 text-center text-gray-400 text-xs sm:text-sm md:text-base">
                        <p>&copy; 2025 Train Booking System. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
