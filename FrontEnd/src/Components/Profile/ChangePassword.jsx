import React, { useState, useId, useCallback } from 'react';
import useDebounce from "../../customHooks/deBounceHook.jsx";
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLock, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

export default function ChangePassword() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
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

    const updatePassword = async () => {
        setIsSubmitting(true);
        try {
            const response = await fetch('/api/v1/users/change-password', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ password })
            });

            const data = await response.json();
            if (data?.success) {
                notify(data.message || "Password changed successfully", 'success');
                setPassword("");
                setConfirmPassword("");
            } else {
                notify(data.message || "Failed to change password", 'error');
            }
        } catch (error) {
            notify("Server error. Please try again later", 'error');
            console.error("Error while updating password:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const debouncedUpdatePassword = useDebounce(updatePassword, 500);

    const validatePassword = () => {
        if (!password || password.length === 0) {
            notify("Enter new password", 'error');
            return false;
        }

        if (password.length < 6) {
            notify("Password should contain at least 6 characters", 'error');
            return false;
        }

        if (password !== confirmPassword) {
            notify("Passwords don't match", 'error');
            return false;
        }

        return true;
    };

    const handlePasswordBtn = async () => {
        if (validatePassword()) {
            debouncedUpdatePassword();
        }
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4">
            <ToastContainer />
            <div className="w-full max-w-4xl">
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-t-2xl shadow-lg p-6">
                    <div className="flex items-center">
                        <div className="bg-white rounded-full h-12 w-12 flex items-center justify-center shadow-md">
                            <FontAwesomeIcon icon={faLock} className="text-orange-500 text-xl" />
                        </div>
                        <div className="ml-4">
                            <h1 className="text-white text-2xl font-bold">Security Settings</h1>
                            <p className="text-orange-100">Update your password to keep your account secure</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-b-2xl shadow-lg p-8 space-y-6">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="password" className="text-gray-700 font-medium flex items-center space-x-2">
                                <FontAwesomeIcon icon={faLock} className="text-orange-500" />
                                <span>New Password</span>
                            </label>
                            <div className="relative">
                                <input
                                    autoFocus
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full p-3 pr-10 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition duration-200 ease-in-out"
                                    placeholder="Enter your new password"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600 transition-colors"
                                    onClick={togglePasswordVisibility}
                                >
                                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                                </button>
                            </div>
                            <div className="text-xs text-gray-500 pl-2">Password must be at least 6 characters</div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="confirmPassword" className="text-gray-700 font-medium flex items-center space-x-2">
                                <FontAwesomeIcon icon={faLock} className="text-orange-500" />
                                <span>Confirm Password</span>
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="confirmPassword"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full p-3 pr-10 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition duration-200 ease-in-out"
                                    placeholder="Confirm your new password"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600 transition-colors"
                                    onClick={togglePasswordVisibility}
                                >
                                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="button"
                            onClick={handlePasswordBtn}
                            disabled={isSubmitting}
                            className={`w-full py-3 rounded-lg shadow-lg font-semibold text-white transition duration-300 ease-in-out flex items-center justify-center
                            ${isSubmitting
                                    ? 'bg-orange-400 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transform hover:-translate-y-1'}`}
                        >
                            {isSubmitting ? 'Updating...' : 'Change Password'}
                        </button>
                    </div>

                    <div className="text-center pt-4">
                        <p className="text-gray-500 text-sm">
                            Make sure to use a strong password that you don't use elsewhere
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}