import React, { useState } from 'react';
import { User, History, Edit, Key, Home, ChevronLeft, ChevronRight, Menu, X, Outdent } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, Outlet, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Profile() {
    const username = useSelector((state) => state.auth?.userData?.user?.username)
    // const username = "JohnDoe";

    const location = useLocation();
    // const location = { pathname: '/profile/profile-overview' };

    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const options = [
        {
            name: "Profile Overview",
            slug: '/profile/profile-overview',
            icon: User
        },
        {
            name: "Booking History",
            slug: '/profile/booking-history',
            icon: History
        },
        {
            name: "Edit Profile",
            slug: '/profile/edit-profile',
            icon: Edit
        },
        {
            name: "Change Password",
            slug: '/profile/change-password',
            icon: Key
        },
        {
            name: "Home",
            slug: '/',
            icon: Home
        }
    ];

    return (
        <div className="flex w-full min-h-screen overflow-x-hidden bg-gray-50">
            {/* Mobile Menu Button */}
            <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="fixed top-4 left-4 z-50 lg:hidden flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                aria-label="Toggle menu"
            >
                {mobileOpen ? (
                    <X className="text-gray-700 w-6 h-6" />
                ) : (
                    <Menu className="text-gray-700 w-6 h-6" />
                )}
            </button>

            {/* Mobile Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                        onClick={() => setMobileOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar - Desktop */}
            <motion.aside
                initial={false}
                animate={{ width: collapsed ? '5rem' : '16rem' }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="hidden lg:flex flex-col fixed left-0 top-0 h-screen bg-white shadow-xl z-20 border-r border-gray-100"
            >
                {/* Header with User Info */}
                <div className="p-4 border-b border-gray-100 bg-gradient-to-br from-orange-50 to-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 overflow-hidden">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 shadow-lg flex-shrink-0"
                            >
                                <User className="text-white w-6 h-6" />
                            </motion.div>
                            <AnimatePresence>
                                {!collapsed && (
                                    <motion.div
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: 'auto' }}
                                        exit={{ opacity: 0, width: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="font-semibold text-gray-800 text-sm whitespace-nowrap">Welcome back,</p>
                                        <p className="font-bold text-orange-600 whitespace-nowrap">{username || 'Guest'}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setCollapsed(prev => !prev)}
                            className="flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-orange-50 border-2 border-orange-200 transition-colors duration-200 shadow-sm flex-shrink-0"
                            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                        >
                            {collapsed ? (
                                <ChevronRight className="text-orange-500 w-5 h-5" />
                            ) : (
                                <ChevronLeft className="text-orange-500 w-5 h-5" />
                            )}
                        </motion.button>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 overflow-y-auto">
                    <ul className="space-y-2">
                        {options.map((option, index) => {
                            const isActive = location.pathname === option.slug;
                            const Icon = option.icon;
                            return (
                                <motion.li
                                    key={option.slug}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                >
                                    {/* Replace <a> with <Link to={option.slug}> in your actual code */}
                                    <a
                                        href={option.slug}
                                        className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                            ? 'bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-lg'
                                            : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
                                            } ${collapsed ? 'justify-center' : ''}`}
                                    >
                                        <Icon
                                            className={`flex-shrink-0 ${collapsed ? 'w-6 h-6' : 'w-5 h-5 mr-3'
                                                } ${isActive ? 'text-white' : 'group-hover:scale-110 transition-transform duration-200'}`}
                                        />
                                        <AnimatePresence>
                                            {!collapsed && (
                                                <motion.span
                                                    initial={{ opacity: 0, width: 0 }}
                                                    animate={{ opacity: 1, width: 'auto' }}
                                                    exit={{ opacity: 0, width: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="whitespace-nowrap font-medium overflow-hidden"
                                                >
                                                    {option.name}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </a>
                                </motion.li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Footer Info */}
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.2 }}
                            className="p-4 border-t border-gray-100 bg-gradient-to-br from-orange-50 to-white"
                        >
                            <p className="text-xs text-gray-500 text-center">
                                © 2025 Train Booking System
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.aside>

            {/* Sidebar - Mobile */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.aside
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="fixed left-0 top-0 h-screen w-64 bg-white shadow-2xl z-40 lg:hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 bg-gradient-to-br from-orange-50 to-white">
                            <div className="flex items-center space-x-3">
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 shadow-lg">
                                    <User className="text-white w-6 h-6" />
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-800 text-sm">Welcome back,</p>
                                    <p className="font-bold text-orange-600">{username || 'Guest'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Navigation */}
                        <nav className="flex-1 p-4 overflow-y-auto">
                            <ul className="space-y-2">
                                {options.map((option, index) => {
                                    const isActive = location.pathname === option.slug;
                                    const Icon = option.icon;
                                    return (
                                        <motion.li
                                            key={option.slug}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3, delay: index * 0.05 }}
                                        >
                                            {/* Replace <a> with <Link to={option.slug}> in your actual code */}
                                            <Link
                                                to={option.slug}
                                                onClick={() => setMobileOpen(false)}
                                                className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                                    ? 'bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-lg'
                                                    : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
                                                    }`}
                                            >
                                                <Icon className="w-5 h-5 mr-3" />
                                                <span className="font-medium">{option.name}</span>
                                            </Link>
                                        </motion.li>
                                    );
                                })}
                            </ul>
                        </nav>

                        {/* Footer */}
                        <div className="p-4 border-t border-gray-100 bg-gradient-to-br from-orange-50 to-white">
                            <p className="text-xs text-gray-500 text-center">
                                © 2025 Train Booking System
                            </p>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content - Where Outlet renders */}
            <motion.main
                initial={false}
                animate={{ marginLeft: collapsed ? '5rem' : '16rem' }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="flex-1 min-h-screen w-full lg:ml-64 p-4 lg:p-8 pt-20 lg:pt-8"
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-7xl mx-auto"
                >
                    {/* Page Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
                            {options.find(opt => opt.slug === location.pathname)?.name || 'Profile'}
                        </h1>
                        <p className="text-lg text-gray-600">
                            Manage your account settings and preferences
                        </p>
                    </div>

                    {/* Outlet Content Container */}
                    <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
                        {/* Your <Outlet /> component will render here */}
                        {/* Replace this div with <Outlet /> in your actual code */}
                        <Outlet />
                        {/* <div className="min-h-[400px]"> */}
                        {/* Outlet renders child routes here */}
                        {/* <p className="text-gray-600">Content from child routes will appear here via Outlet component.</p> */}
                        {/* </div> */}
                    </div>
                </motion.div>
            </motion.main>
        </div>
    );
}