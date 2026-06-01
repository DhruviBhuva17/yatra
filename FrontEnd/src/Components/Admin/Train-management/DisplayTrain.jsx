import React from 'react';

export default function DisplayTrain({ train, button, buttonLabel, onButtonClick }) {
    return (
        <div className='w-full p-6 my-4 bg-white rounded-xl shadow-lg border border-orange-200 hover:shadow-xl transition-shadow duration-300'>
            {/* Header Section */}
            <div className='w-full flex flex-col md:flex-row md:items-center gap-4 mb-4'>
                <div className='md:w-5/12'>
                    <h2 className='text-xl font-bold text-blue-600 flex items-center'>
                        <span className='bg-blue-100 text-blue-700 p-1 rounded-md mr-2'>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10v6h2a2 2 0 002-2V6a2 2 0 00-2-2H4z" />
                                <path d="M14 14a2 2 0 00-2 2v4a2 2 0 002 2h6a2 2 0 002-2v-4a2 2 0 00-2-2h-6z" />
                            </svg>
                        </span>
                        {train.trainName}
                        <span className='ml-2 text-gray-500 text-base font-medium'>#{train.trainNo}</span>
                    </h2>
                </div>

                <div className='flex justify-between md:w-7/12 bg-gray-50 rounded-lg p-3'>
                    <div className='flex flex-col items-start'>
                        <div className='text-sm text-gray-500 mb-1'>Departure</div>
                        <div className='text-lg font-semibold text-orange-600'>{train.route[0].stationName}</div>
                        <div className='flex items-center'>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                            </svg>
                            <span className='font-medium text-gray-700'>{train.route[0].departureTime}</span>
                        </div>
                    </div>

                    <div className='flex items-center justify-center px-4'>
                        <div className='w-16 h-0.5 bg-orange-300 relative'>
                            <div className='absolute -top-1 -left-1 w-2 h-2 rounded-full bg-orange-500'></div>
                            <div className='absolute -top-1 -right-1 w-2 h-2 rounded-full bg-orange-500'></div>
                        </div>
                    </div>

                    <div className='flex flex-col items-end'>
                        <div className='text-sm text-gray-500 mb-1'>Arrival</div>
                        <div className='text-lg font-semibold text-orange-600'>{train.route[train.route.length - 1].stationName}</div>
                        <div className='flex items-center'>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                            </svg>
                            <span className='font-medium text-gray-700'>{train.route[train.route.length - 1].arrivalTime}</span>
                        </div>
                    </div>

                    {button && (
                        <div className='ml-4 flex items-center'>
                            <button
                                type='button'
                                onClick={() => onButtonClick(train)}
                                className='bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200 shadow-sm flex items-center'
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                {buttonLabel}
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Divider */}
            <div className='relative my-6'>
                <hr className='border-orange-200' />
                <div className='absolute left-1/2 -top-3 -translate-x-1/2 bg-white px-4 text-orange-500 text-sm font-medium'>
                    Route Details
                </div>
            </div>

            {/* Route Section */}
            <div className='w-full overflow-x-auto'>
                <div className='min-w-max flex items-center justify-between px-2'>
                    {train.route.map((station, index) => (
                        <React.Fragment key={index}>
                            <div className='flex flex-col items-center text-center mx-2'>
                                <div className='w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold mb-2 border-2 border-orange-300'>
                                    {index + 1}
                                </div>
                                <div className='text-md font-medium text-gray-800'>{station.stationName}</div>
                                <div className='text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded-md mt-1'>
                                    {station.arrivalTime} - {station.departureTime}
                                </div>
                                <div className='text-xs text-gray-500 mt-1'>{station.stationCode}</div>
                            </div>

                            {index < train.route.length - 1 && (
                                <div className='text-orange-400 flex-1 flex items-center mx-1'>
                                    <div className='h-0.5 bg-orange-300 w-full relative'>
                                        <div className='absolute -top-1 left-0 w-2 h-2 rounded-full bg-orange-200'></div>
                                        <div className='absolute -top-1 right-0 w-2 h-2 rounded-full bg-orange-200'></div>
                                    </div>
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
}