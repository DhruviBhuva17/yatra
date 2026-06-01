import React, { useEffect, useState, useCallback, useId } from 'react';
import DisplayAdmin from './DisplayAdmin';
import LoaderComponent from '../../LoaderComponent.jsx';
import useDebounce from '../../../customHooks/deBounceHook.jsx';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserShield, faSearch, faSyncAlt, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';

export default function ViewAdmin() {
    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [refreshing, setRefreshing] = useState(false);
    const id = useId();

    const notify = useCallback((message, state) => {
        if (state === 'success')
            toast.success(message, {
                theme: 'colored',
                autoClose: 2000,
                toastId: id
            });
        else
            toast.error(message, {
                theme: 'colored',
                autoClose: 2000,
                toastId: id
            });
    }, [id]);

    const fetchAdmin = async () => {
        try {
            setRefreshing(true);
            const response = await fetch('/api/v1/admin/get-admin', {
                method: 'GET'
            });

            const result = await response.json();

            if (!result.success) {
                notify(result.message, 'error');
                return;
            }

            setAdmins(result.data);
            if (!loading) {
                notify('Admin data refreshed successfully', 'success');
            }
        } catch (error) {
            notify("Server error. Please try again later", 'error');
            console.error(error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const debounceFetchAdmin = useDebounce(fetchAdmin, 500);

    useEffect(() => {
        debounceFetchAdmin();
    }, []);

    const parseDate = (date) => {
        const d = new Date(date);
        return d.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    const filteredAdmins = admins.filter(admin =>
        admin.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        admin.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        admin.username?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="w-full min-h-screen bg-gray-50 p-4 md:p-6">
            <ToastContainer />

            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                    <div className="mb-4 md:mb-0">
                        <h1 className="text-2xl font-bold text-gray-800 flex items-center">
                            <FontAwesomeIcon icon={faUserShield} className="mr-3 text-orange-500" />
                            Admin Management
                        </h1>
                        <p className="text-gray-600 mt-1">View and manage system administrators</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search admins..."
                                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent w-full"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <FontAwesomeIcon
                                icon={faSearch}
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            />
                        </div>

                        <button
                            onClick={() => fetchAdmin()}
                            disabled={refreshing}
                            className="flex items-center justify-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors duration-200 disabled:bg-orange-300"
                        >
                            <FontAwesomeIcon
                                icon={faSyncAlt}
                                className={`mr-2 ${refreshing ? 'animate-spin' : ''}`}
                            />
                            Refresh
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-16">
                        <LoaderComponent label="Loading admin details..." />
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex justify-between items-center">
                                <h2 className="text-lg font-medium text-gray-800">Admin List</h2>
                                <span className="px-3 py-1 text-sm bg-orange-100 text-orange-800 rounded-full">
                                    {filteredAdmins.length} {filteredAdmins.length === 1 ? 'Admin' : 'Admins'}
                                </span>
                            </div>
                        </div>

                        {filteredAdmins.length > 0 ? (
                            <div className="divide-y divide-gray-200">
                                {filteredAdmins.map((admin) => (
                                    <DisplayAdmin
                                        key={admin._id}
                                        admin={admin}
                                        parseDate={parseDate}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="py-16 text-center">
                                <FontAwesomeIcon
                                    icon={faExclamationTriangle}
                                    className="text-gray-400 text-4xl mb-3"
                                />
                                <p className="text-gray-500 text-lg">
                                    {searchTerm ? 'No admins match your search criteria.' : 'No admins available.'}
                                </p>
                                {searchTerm && (
                                    <button
                                        onClick={() => setSearchTerm('')}
                                        className="mt-3 text-orange-500 hover:text-orange-600"
                                    >
                                        Clear search
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}