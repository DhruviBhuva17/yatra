import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminOptionBar = () => {
    const navigate = useNavigate();
    const [activeMenu, setActiveMenu] = useState(null);

    const options = [
        { name: 'Train Management', subOptions: ['Add Train', 'Edit Train', 'Remove Train', 'View Trains'] },
        { name: 'Schedule Management', subOptions: ['Add Schedule', 'Edit Schedule', 'Remove Schedule', 'View Schedules'] },
        { name: 'Station Management', subOptions: ['Add Station', 'Edit Station', 'Remove Station', 'View Stations'] },
        { name: 'Booking Management', subOptions: ['View Bookings', 'Cancel Booking'] },
        { name: 'Admin Management', subOptions: ['View Admins', 'Add Admin', 'Delete Admin'] },
    ];

    const handleSubOptionClick = (option, subOption) => {
        const optionPath = option.toLowerCase().replace(/ /g, '-');
        const subOptionPath = subOption.toLowerCase().replace(/ /g, '-');
        const fullPath = `/admin-dashboard/${optionPath}/${subOptionPath}`;
        navigate(fullPath);
    };

    const handleMenuToggle = (index) => {
        setActiveMenu(activeMenu === index ? null : index);
    };

    return (
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-2 shadow-lg">
            <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center">
                {options.map((option, index) => (
                    <div key={index} className="relative group">
                        <button
                            className={`px-4 py-3 text-sm md:text-base font-medium rounded-md transition-all duration-300 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-300 ${activeMenu === index ? 'bg-orange-600' : ''}`}
                            onClick={() => handleMenuToggle(index)}
                            onMouseEnter={() => setActiveMenu(index)}
                            onMouseLeave={() => setActiveMenu(null)}
                        >
                            {option.name}
                        </button>

                        <div
                            className={`absolute left-0 z-10 mt-1 transform transition-all duration-300 origin-top-left shadow-xl rounded-lg w-56
                                        ${activeMenu === index ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}
                            onMouseEnter={() => setActiveMenu(index)}
                            onMouseLeave={() => setActiveMenu(null)}
                        >
                            <ul className="bg-white rounded-lg py-1 overflow-hidden">
                                {option.subOptions.map((subOption, subIndex) => (
                                    <li key={subIndex}>
                                        <button
                                            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors duration-200"
                                            onClick={() => handleSubOptionClick(option.name, subOption)}
                                        >
                                            {subOption}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminOptionBar;