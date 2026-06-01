import React, { useEffect, useState, useCallback, useId } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import useDebounce from '../../customHooks/deBounceHook';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faPhone, faPen } from '@fortawesome/free-solid-svg-icons';
import LoaderComponent from '../LoaderComponent';

export default function EditProfile() {
    const [formData, setFormData] = useState({
        name: "",
        username: "",
        email: "",
        mobileNo: ""
    });
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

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
        setLoading(true);
        try {
            const response = await fetch('/api/v1/users/get-user', {
                method: 'GET'
            });

            const userData = await response.json();

            if (!userData?.success) {
                notify(userData.message || "Failed to fetch user data", 'error');
            } else {
                const { name, username, email, mobileNo } = userData.data;
                setFormData({ name, username, email, mobileNo });
            }
        } catch (error) {
            notify("Server error. Please try again later", 'error');
            console.error("Error fetching user details:", error);
        } finally {
            setLoading(false);
        }
    };

    const debouncedFetchUserDetails = useDebounce(fetchUserDetails, 500);

    useEffect(() => {
        debouncedFetchUserDetails();
    }, []);

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [id === 'mNo' ? 'mobileNo' : id]: value
        }));
    };

    const validateForm = () => {
        const { name, username, email, mobileNo } = formData;
        if (!name || !username || !email || !mobileNo) {
            notify("All fields are required", 'error');
            return false;
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            notify("Please enter a valid email address", 'error');
            return false;
        }

        return true;
    };

    const updateUserData = async () => {
        if (!validateForm()) return;

        setIsSubmitting(true);
        try {
            const { name, username, email, mobileNo } = formData;
            const data = { name, username, email, mobileNo };

            const response = await fetch('/api/v1/users/update-details', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const updatedData = await response.json();

            if (!updatedData?.success) {
                notify(updatedData.message || "Failed to update profile", 'error');
            } else {
                notify(updatedData.message || "Profile updated successfully", 'success');
                setFormData({
                    name: updatedData?.data?.name,
                    username: updatedData?.data?.username,
                    email: updatedData?.data?.email,
                    mobileNo: updatedData?.data?.mobileNo
                });
            }
        } catch (error) {
            notify("Server error. Please try again later", 'error');
            console.error("Error while updating details: ", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const debouncedUpdateData = useDebounce(updateUserData, 1000);

    const handleForm = async (e) => {
        e.preventDefault();
        debouncedUpdateData();
    };

    const { name, username, email, mobileNo } = formData;

    return (
        <div className="flex flex-col items-center min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4">
            <ToastContainer />

            {loading ? (
                <div className="flex items-center justify-center w-full h-full">
                    <LoaderComponent label="Loading profile data..." />
                </div>
            ) : (
                <div className="w-full max-w-4xl">
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-t-2xl shadow-lg p-8">
                        <div className="flex flex-col items-center md:flex-row md:items-center md:justify-between">
                            <div className="flex items-center mb-4 md:mb-0">
                                <div className="bg-white rounded-full h-16 w-16 flex items-center justify-center shadow-md">
                                    <FontAwesomeIcon icon={faUser} className="text-orange-500 text-2xl" />
                                </div>
                                <div className="ml-4">
                                    <h1 className="text-white text-2xl font-bold">{username}</h1>
                                    <p className="text-orange-100">{email}</p>
                                </div>
                            </div>
                            <div className="bg-white bg-opacity-20 backdrop-filter backdrop-blur-sm rounded-lg px-4 py-2">
                                <span className="text-white font-semibold">Edit Profile</span>
                            </div>
                        </div>
                    </div>

                    <form
                        onSubmit={handleForm}
                        className="bg-white rounded-b-2xl shadow-lg p-8 space-y-8"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-gray-700 font-medium flex items-center space-x-2">
                                    <FontAwesomeIcon icon={faUser} className="text-orange-500" />
                                    <span>Full Name</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        id="name"
                                        value={name}
                                        onChange={handleInputChange}
                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition duration-200 ease-in-out"
                                        required
                                    />
                                    <FontAwesomeIcon icon={faPen} className="absolute right-3 top-3.5 text-gray-400" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="username" className="text-gray-700 font-medium flex items-center space-x-2">
                                    <FontAwesomeIcon icon={faUser} className="text-orange-500" />
                                    <span>Username</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        id="username"
                                        value={username}
                                        onChange={handleInputChange}
                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition duration-200 ease-in-out"
                                        required
                                    />
                                    <FontAwesomeIcon icon={faPen} className="absolute right-3 top-3.5 text-gray-400" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-gray-700 font-medium flex items-center space-x-2">
                                    <FontAwesomeIcon icon={faEnvelope} className="text-orange-500" />
                                    <span>Email Address</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        id="email"
                                        value={email}
                                        onChange={handleInputChange}
                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition duration-200 ease-in-out"
                                        required
                                    />
                                    <FontAwesomeIcon icon={faPen} className="absolute right-3 top-3.5 text-gray-400" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="mNo" className="text-gray-700 font-medium flex items-center space-x-2">
                                    <FontAwesomeIcon icon={faPhone} className="text-orange-500" />
                                    <span>Mobile Number</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="tel"
                                        id="mNo"
                                        value={mobileNo}
                                        onChange={handleInputChange}
                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition duration-200 ease-in-out"
                                        required
                                    />
                                    <FontAwesomeIcon icon={faPen} className="absolute right-3 top-3.5 text-gray-400" />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                id="updateBtn"
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full py-3 rounded-lg shadow-lg font-semibold text-white transition duration-300 ease-in-out flex items-center justify-center
                                ${isSubmitting
                                        ? 'bg-orange-400 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transform hover:-translate-y-1'}`}
                            >
                                {isSubmitting ? 'Updating...' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}