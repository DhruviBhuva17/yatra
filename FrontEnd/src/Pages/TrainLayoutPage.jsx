import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import TrainCarriageLayout from '../Components/TrainCarriageLayout.jsx';

export default function TrainLayoutPage() {
    const location = useLocation();
    const navigate = useNavigate();

    // Get the data passed from PNR status page
    const layoutData = location.state;

    console.log(layoutData);
    

    // If no data is passed, redirect to PNR status page
    React.useEffect(() => {
        if (!layoutData) {
            navigate('/pnr-status');
        }
    }, [layoutData, navigate]);

    if (!layoutData) {
        return null; // or a loading spinner
    }

    // Extract seat number from seat string (e.g., "A1-25" -> 25)
    const extractSeatNumber = (seatNo) => {
        if (!seatNo) return 1;
        const match = seatNo.match(/\d+$/);
        return match ? parseInt(match[0]) : 1;
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Back Button */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-400 px-4 py-4 shadow-md">
                <div className="max-w-7xl mx-auto">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center space-x-2 text-white hover:text-orange-100 transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span className="font-medium">Back to PNR Status</span>
                    </button>
                </div>
            </div>

            {/* Train Layout Component */}
            <TrainCarriageLayout
                initialClass={layoutData.ticketClass}
                initialSeat={layoutData.seatNo}
                trainName={layoutData.trainName}
                trainNo={layoutData.trainNo}
                source={layoutData.source}
                destination={layoutData.destination}
                // coachNo={layoutData.coachNo}
            />
        </div>
    );
}