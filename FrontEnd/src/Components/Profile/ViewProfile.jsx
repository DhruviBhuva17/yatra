import React, { useEffect, useState, useCallback, useId } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import useDebounce from '../../customHooks/deBounceHook';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faUser,
    faEnvelope,
    faPhone,
    faIdCard,
    faShield,
    faCircleUser
} from '@fortawesome/free-solid-svg-icons';
import LoaderComponent from '../LoaderComponent';

export default function ViewProfile() {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [mobileNo, setMobileNo] = useState("");
    const [loading, setLoading] = useState(true);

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

    const fetchUserDetails = async () => {
        try {
            const response = await fetch('/api/v1/users/get-user', {
                method: 'GET'
            });

            const userData = await response.json();

            if (!userData?.success)
                notify(userData.message, 'error');
            else {
                notify("User data fetched successfully", 'success');
                setName(userData?.data?.name);
                setUsername(userData?.data?.username);
                setEmail(userData?.data?.email);
                setMobileNo(userData?.data?.mobileNo);
            }
        } catch (error) {
            notify("Server error. Please try again later", 'error');
        } finally {
            setLoading(false);
        }
    };

    const debouncedFetchuserDetails = useDebounce(fetchUserDetails, 500);

    useEffect(() => {
        debouncedFetchuserDetails();
    }, []);

    // Get initials for avatar
    const getInitials = (nameStr) => {
        if (!nameStr) return "U";
        return nameStr
            .split(' ')
            .map(part => part[0]?.toUpperCase())
            .join('')
            .substring(0, 2);
    };

    // Format mobile number with spaces for readability
    const formatMobileNumber = (number) => {
        if (!number) return "";
        return number.replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3");
    };

    const ProfileField = ({ icon, label, value }) => (
        <div className="group relative overflow-hidden transition-all duration-300 rounded-lg hover:shadow-md bg-white p-4 border border-gray-100">
            <div className="absolute top-0 left-0 w-1 h-full bg-orange-500 group-hover:w-2 transition-all duration-300"></div>
            <div className="flex flex-row items-center">
                <div className="p-3 bg-orange-50 rounded-full mr-4 text-orange-500">
                    <FontAwesomeIcon icon={icon} className="text-lg" />
                </div>
                <div className="flex-1">
                    <div className="text-sm text-gray-500">{label}</div>
                    <div className="font-medium text-gray-800">{value || "Not available"}</div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col items-center w-full max-w-6xl mx-auto px-4 py-8">
            <ToastContainer />

            {loading ? (
                <LoaderComponent label="Loading profile data..." />
            ) : (
                <div className="w-full rounded-xl overflow-hidden shadow-xl bg-white">
                    {/* Header with gradient */}
                    <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-8 text-white">
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                            {/* Avatar */}
                            <div className="bg-white text-orange-600 h-24 w-24 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg border-4 border-white">
                                {getInitials(name)}
                            </div>

                            {/* User info */}
                            <div className="flex-1 text-center md:text-left">
                                <h1 className="text-3xl font-bold mb-1">{name}</h1>
                                <div className="text-amber-100 mb-2">@{username}</div>
                                <div className="inline-flex items-center bg-white/20 px-3 py-1 rounded-full text-sm">
                                    <FontAwesomeIcon icon={faShield} className="mr-2" />
                                    Verified Account
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Profile details */}
                    <div className="p-6 bg-gray-50">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                            <FontAwesomeIcon icon={faCircleUser} className="text-orange-500 mr-2" />
                            Profile Information
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <ProfileField
                                icon={faUser}
                                label="Full Name"
                                value={name}
                            />

                            <ProfileField
                                icon={faIdCard}
                                label="Username"
                                value={username}
                            />

                            <ProfileField
                                icon={faEnvelope}
                                label="Email Address"
                                value={email}
                            />

                            <ProfileField
                                icon={faPhone}
                                label="Mobile Number"
                                value={formatMobileNumber(mobileNo)}
                            />
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 bg-gray-100 border-t border-gray-200 flex justify-between items-center">
                        <span className="text-sm text-gray-500">Profile last updated: Today</span>
                        <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors duration-300 shadow-md">
                            Edit Profile
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}