import React from 'react';
import { Train, Calendar, Tag, MapPin, Save, X, PenTool } from 'lucide-react';

export default function EditScheduleForm({ selectedSchedule, handleFareChange, handleSave, handleCancel, farePrices }) {
    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm overflow-y-auto p-4'>
            <div className='w-full max-w-4xl bg-white rounded-xl shadow-xl my-4 mx-auto max-h-[90vh] overflow-y-auto'>
                <div className='sticky top-0 p-6 border-b border-gray-200 bg-white z-10'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-2'>
                            <PenTool className="text-orange-600" size={24} />
                            <h2 className='text-2xl font-bold text-gray-800'>Edit Schedule Pricing</h2>
                        </div>
                        <button
                            onClick={handleCancel}
                            className="text-gray-500 hover:text-gray-700 transition-colors"
                            aria-label="Close"
                        >
                            <X size={24} />
                        </button>
                    </div>
                </div>

                <form className='p-6'>
                    <div className='bg-white border border-gray-200 rounded-lg shadow-sm mb-6'>
                        {/* Train information header */}
                        <div className='p-4 bg-orange-50 border-l-4 border-orange-500 rounded-t-lg'>
                            <div className='flex items-center gap-2 mb-4'>
                                <Train className="text-orange-600" size={20} />
                                <h3 className='text-xl font-bold text-gray-800'>
                                    {selectedSchedule.trainName} <span className="text-orange-600">#{selectedSchedule.trainNo}</span>
                                </h3>
                            </div>

                            {/* Available days */}
                            <div className='flex items-start gap-2 mb-3'>
                                <Calendar className="text-orange-600 mt-1" size={18} />
                                <div>
                                    <h4 className='text-sm font-medium text-gray-700'>Available days</h4>
                                    <div className='flex flex-wrap gap-2 mt-1'>
                                        {selectedSchedule.days.map((day, index) => (
                                            <span key={index} className='bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded'>
                                                {day}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Available classes */}
                            <div className='flex items-start gap-2'>
                                <Tag className="text-orange-600 mt-1" size={18} />
                                <div>
                                    <h4 className='text-sm font-medium text-gray-700'>Available classes</h4>
                                    <div className='flex flex-wrap gap-2 mt-1'>
                                        {selectedSchedule.fares[0]?.[0]?.classFares?.map((classFare, index) => (
                                            <span key={index} className='bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded'>
                                                {classFare.className}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Fare editing section */}
                        <div className='p-4'>
                            <h3 className='text-lg font-semibold text-gray-800 mb-4'>Edit Fare Prices</h3>

                            <div className='space-y-6'>
                                {selectedSchedule.fares[0]?.map((fare, fareIndex) => (
                                    <div key={fareIndex} className='bg-gray-50 rounded-lg p-4 border border-gray-200'>
                                        <div className='flex items-center gap-2 mb-3'>
                                            <MapPin className="text-orange-600" size={18} />
                                            <h4 className='font-medium text-gray-800'>
                                                {fare.sourceStation} → {fare.destinationStation}
                                            </h4>
                                        </div>

                                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
                                            {fare.classFares.map((classFare, classFareIndex) => (
                                                <div key={classFareIndex} className='bg-white p-3 rounded shadow-sm border border-gray-200'>
                                                    <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                        {classFare.className}
                                                    </label>
                                                    <div className='relative'>
                                                        <span className='absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500'>₹</span>
                                                        <input
                                                            type='number'
                                                            className='pl-8 w-full border-gray-300 focus:ring-orange-500 focus:border-orange-500 rounded-md shadow-sm py-2'
                                                            value={farePrices[`${fareIndex}-${classFareIndex}`] || ''}
                                                            onChange={(e) => handleFareChange(fareIndex, classFareIndex, e.target.value)}
                                                            min="0"
                                                            step="1"
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className='sticky bottom-0 bg-white pt-4 pb-2 flex justify-end gap-3 border-t border-gray-200 mt-4'>
                        <button
                            type='button'
                            className='bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors duration-200'
                            onClick={handleCancel}
                        >
                            <X size={18} />
                            Cancel
                        </button>
                        <button
                            type='button'
                            className='bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors duration-200'
                            onClick={handleSave}
                        >
                            <Save size={18} />
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}