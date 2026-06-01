import React, { useState, useEffect } from 'react';
// import { BookTicket, PNRStatus, RunningStatus, SearchTrain } from './index.js';
import BookTicket from './Options/BookTicket.jsx';
import PNRStatus from './Options/PNRStatus.jsx';
import RunningStatus from './Options/RunningStatus.jsx';
import SearchTrain from './Options/SearchTrain.jsx';

import { Ticket, Search, Train, Activity } from 'lucide-react';

export default function Optionbar() {
    const options = [
        { name: 'Book Ticket', icon: Ticket },
        { name: 'Check PNR Status', icon: Search },
        { name: 'Running Status', icon: Activity },
        { name: 'Search Train', icon: Train }
    ];

    const [activeOption, setActiveOption] = useState(localStorage.getItem('activeOption') || 'Book Ticket');
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        handleResize();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const handleClick = (selectedOption) => {
        setActiveOption(selectedOption);
        localStorage.setItem('activeOption', selectedOption);
    };

    return (
        <div className="w-full relative z-20">
            {/* Navigation Tabs */}
            <div className="bg-white bg-opacity-95 rounded-t-2xl shadow-lg overflow-hidden">
                <div className="relative">
                    <ul className={`flex ${isMobile ? 'flex-col' : 'flex-row'} ${isMobile ? 'gap-0' : 'justify-around'}`}>
                        {options.map((option, index) => {
                            const IconComponent = option.icon;
                            return (
                                <li 
                                    key={option.name} 
                                    className={`${isMobile ? 'w-full' : 'flex-1'} ${isMobile && index !== options.length - 1 ? 'border-b border-gray-200' : ''}`}
                                >
                                    <button
                                        onClick={() => handleClick(option.name)}
                                        className={`
                                            w-full flex items-center justify-center gap-2
                                            px-4 py-4 sm:py-5 font-medium text-sm sm:text-base transition-all duration-200
                                            ${activeOption === option.name
                                                ? 'bg-orange-500 text-white shadow-md'
                                                : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                                            }
                                            ${!isMobile && index !== 0 ? 'border-l border-gray-200' : ''}
                                            focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-400
                                        `}
                                    >
                                        <IconComponent className="h-5 w-5" />
                                        <span className="hidden sm:inline">{option.name}</span>
                                        <span className="sm:hidden">{option.name.split(' ')[0]}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>

            {/* Content Section */}
            <div className="w-full">
                {activeOption === 'Book Ticket' && <BookTicket />}
                {activeOption === 'Check PNR Status' && <PNRStatus />}
                {activeOption === 'Running Status' && <RunningStatus />}
                {activeOption === 'Search Train' && <SearchTrain />}
            </div>
        </div>
    );
}