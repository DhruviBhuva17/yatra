import React, { useEffect, useState } from 'react';
import useDebounce from '../../customHooks/deBounceHook';
import {
    ChevronUp,
    Users,
    Train,
    Calendar,
    DollarSign,
    TrendingUp,
    UserPlus,
    Loader
} from 'lucide-react';

export default function AdminInfo() {
    const [details, setDetails] = useState({});
    const [isLoading, setIsLoading] = useState(true);

    const fetchDetails = async () => {
        try {
            const response = await fetch('/api/v1/admin/admin-panel-details', {
                method: 'GET'
            });

            const result = await response.json();

            if (!result.success)
                throw new Error("Error in fetching details: " + result.message);

            setDetails(result.data);
            setIsLoading(false);
        } catch (error) {
            console.error("Failed to fetch admin data:", error);
            setIsLoading(false);
        }
    };

    function formatCurrency(amount) {
        if (amount)
            return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
        return '-';
    }

    const deBouncingfetchDetails = useDebounce(fetchDetails, 500);

    useEffect(() => {
        deBouncingfetchDetails();
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex justify-center items-center">
                <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center">
                    <Loader className="h-12 w-12 text-orange-500 animate-spin mb-4" />
                    <h2 className="text-xl font-medium text-gray-700">Loading Dashboard</h2>
                    <p className="text-gray-500 mt-2">Fetching your admin data...</p>
                </div>
            </div>
        );
    }

    // Calculate percentage changes (placeholder values - you can replace with actual calculations)
    const getChange = (value) => {
        return Math.floor(Math.random() * 20) - 5; // Random value between -5 and 15
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 mb-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
                            <p className="text-orange-100">Welcome back! Here's what's happening today</p>
                        </div>
                        <div className="mt-4 md:mt-0">
                            <div className="bg-white/20 rounded-lg px-4 py-2 backdrop-blur-sm">
                                <p className="text-white text-sm">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {/* Total Trains */}
                    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">Total Trains</p>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">{details?.noOfTrains?.trains || 0}</h2>
                                <div className="flex items-center mt-2">
                                    <span className="text-green-500 flex items-center text-sm font-medium">
                                        <ChevronUp className="h-4 w-4 mr-1" />
                                        {getChange(details?.noOfTrains?.trains)}%
                                    </span>
                                    <span className="text-gray-400 text-sm ml-2">vs last month</span>
                                </div>
                            </div>
                            <div className="bg-orange-100 p-3 rounded-lg">
                                <Train className="h-6 w-6 text-orange-600" />
                            </div>
                        </div>
                    </div>

                    {/* Today's Bookings */}
                    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">Today's Bookings</p>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">{details?.noOfBookings[0]?.bookings || 0}</h2>
                                <div className="flex items-center mt-2">
                                    <span className="text-green-500 flex items-center text-sm font-medium">
                                        <ChevronUp className="h-4 w-4 mr-1" />
                                        {getChange(details?.noOfBookings[0]?.bookings)}%
                                    </span>
                                    <span className="text-gray-400 text-sm ml-2">vs yesterday</span>
                                </div>
                            </div>
                            <div className="bg-blue-100 p-3 rounded-lg">
                                <Calendar className="h-6 w-6 text-blue-600" />
                            </div>
                        </div>
                    </div>

                    {/* Active Users */}
                    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">Active Users</p>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">{details?.activeUser[0]?.activeUsers || 0}</h2>
                                <div className="flex items-center mt-2">
                                    <span className="text-green-500 flex items-center text-sm font-medium">
                                        <ChevronUp className="h-4 w-4 mr-1" />
                                        {getChange(details?.activeUser[0]?.activeUsers)}%
                                    </span>
                                    <span className="text-gray-400 text-sm ml-2">vs last week</span>
                                </div>
                            </div>
                            <div className="bg-green-100 p-3 rounded-lg">
                                <Users className="h-6 w-6 text-green-600" />
                            </div>
                        </div>
                    </div>

                    {/* Daily Revenue */}
                    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">Daily Revenue</p>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">{formatCurrency(details?.dailyRevenue[0]?.dailyRevenue)}</h2>
                                <div className="flex items-center mt-2">
                                    <span className="text-green-500 flex items-center text-sm font-medium">
                                        <ChevronUp className="h-4 w-4 mr-1" />
                                        {getChange(details?.dailyRevenue[0]?.dailyRevenue)}%
                                    </span>
                                    <span className="text-gray-400 text-sm ml-2">vs yesterday</span>
                                </div>
                            </div>
                            <div className="bg-purple-100 p-3 rounded-lg">
                                <DollarSign className="h-6 w-6 text-purple-600" />
                            </div>
                        </div>
                    </div>

                    {/* Monthly Revenue */}
                    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">Monthly Revenue</p>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">{formatCurrency(details?.monthlyRevenue[0]?.monthlyRevenue)}</h2>
                                <div className="flex items-center mt-2">
                                    <span className="text-green-500 flex items-center text-sm font-medium">
                                        <ChevronUp className="h-4 w-4 mr-1" />
                                        {getChange(details?.monthlyRevenue[0]?.monthlyRevenue)}%
                                    </span>
                                    <span className="text-gray-400 text-sm ml-2">vs last month</span>
                                </div>
                            </div>
                            <div className="bg-indigo-100 p-3 rounded-lg">
                                <TrendingUp className="h-6 w-6 text-indigo-600" />
                            </div>
                        </div>
                    </div>

                    {/* Yearly Revenue */}
                    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">Yearly Revenue</p>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">{formatCurrency(details?.yeralyRevenue[0]?.annualRevenue)}</h2>
                                <div className="flex items-center mt-2">
                                    <span className="text-green-500 flex items-center text-sm font-medium">
                                        <ChevronUp className="h-4 w-4 mr-1" />
                                        {getChange(details?.yeralyRevenue[0]?.annualRevenue)}%
                                    </span>
                                    <span className="text-gray-400 text-sm ml-2">vs last year</span>
                                </div>
                            </div>
                            <div className="bg-pink-100 p-3 rounded-lg">
                                <TrendingUp className="h-6 w-6 text-pink-600" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* New Users Table */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
                        <div className="flex items-center">
                            <UserPlus className="h-5 w-5 text-orange-500 mr-2" />
                            <h3 className="text-lg font-semibold text-gray-800">New Users in Last 30 Days</h3>
                        </div>
                        <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-1 rounded-full">
                            {details?.newUsers?.length || 0} Users
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Username
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Email
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Joined Date
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {details?.newUsers?.length > 0 ? (
                                    details.newUsers.map((user) => (
                                        <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-8 w-8 bg-orange-100 rounded-full flex items-center justify-center">
                                                        <span className="text-sm font-medium text-orange-600">
                                                            {user.username?.charAt(0).toUpperCase() || "U"}
                                                        </span>
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">{user.username || "-"}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{user.email || "-"}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-500">
                                                    {new Date(user.createdAt).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric'
                                                    }) || "-"}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="3" className="px-6 py-4 text-center text-sm text-gray-500">
                                            No new users in the last 30 days
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}