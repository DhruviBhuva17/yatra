import React, { useState, useId, useCallback } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

export default function AddTrain() {
    const [trainName, setTrainName] = useState('');
    const [trainNo, setTrainNo] = useState('');
    const [stations, setStations] = useState([{ stationName: '', stationCode: '', arrivalTime: '', departureTime: '', stopNumber: '' }]);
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

    const handleChangeTrainName = (e) => {
        setTrainName(e.target.value);
    };

    const handleChangeTrainNo = (e) => {
        setTrainNo(e.target.value);
    };

    const handleChangeStation = (index, e) => {
        const { name, value } = e.target;
        const updatedStations = [...stations];
        updatedStations[index][name] = value;
        setStations(updatedStations);
    };

    const handleAddStation = () => {
        setStations([...stations, { stationName: '', stationCode: '', arrivalTime: '', departureTime: '', stopNumber: '' }]);
    };

    const handleRemoveStation = (index) => {
        if (stations.length > 1) {
            const updatedStations = [...stations];
            updatedStations.splice(index, 1);
            setStations(updatedStations);
        } else {
            notify("Train must have at least one station", 'error');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = {
            trainName,
            trainNo,
            route: stations
        };

        if (!formData.trainName || !formData.trainNo || !formData.route) {
            notify("All data is required", 'error');
            return;
        }

        for (let i = 0; i < formData.route.length; i++) {
            const station = formData.route[i];
            if (!station.stationName || !station.stationCode || !station.arrivalTime ||
                !station.departureTime || !station.stopNumber || station.stationCode.length === 0 ||
                station.stationName.length === 0 || station.arrivalTime.length === 0 ||
                station.departureTime.length === 0 || station.stopNumber?.length === 0) {
                notify(`Details required for station-${i + 1}`, 'error');
                return;
            }
        }

        try {
            const response = await fetch('/api/v1/trains/add-train', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();
            if (!result?.success) {
                notify(result.message, 'error');
            } else {
                notify(result.message, 'success');
                setTrainName('');
                setTrainNo('');
                setStations([{ stationName: '', stationCode: '', arrivalTime: '', departureTime: '', stopNumber: '' }]);
            }
        } catch (error) {
            notify(error.message || "Network error occurred", 'error');
        }
    };

    return (
        <div className='min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 flex justify-center items-center py-10 px-4'>
            <ToastContainer />
            <div className='w-full max-w-5xl bg-white rounded-xl shadow-lg overflow-hidden'>
                <div className='bg-orange-500 px-6 py-4'>
                    <h2 className='text-2xl font-bold text-white'>Add New Train</h2>
                    <p className='text-orange-100'>Enter train details and route information</p>
                </div>

                <form className='p-6' onSubmit={handleSubmit}>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-8'>
                        <div className='space-y-2'>
                            <label htmlFor='name' className='block text-sm font-medium text-gray-700'>Train Name</label>
                            <input
                                id='name'
                                name='trainName'
                                value={trainName}
                                onChange={handleChangeTrainName}
                                className='w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200'
                                placeholder='e.g. Rajdhani Express'
                                required
                            />
                        </div>
                        <div className='space-y-2'>
                            <label htmlFor='no' className='block text-sm font-medium text-gray-700'>Train Number</label>
                            <input
                                id='no'
                                name='trainNo'
                                type='text'
                                inputMode='numeric'
                                pattern='[0-9]*'
                                value={trainNo}
                                onChange={handleChangeTrainNo}
                                className='w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200'
                                placeholder='e.g. 12301'
                                required
                            />
                        </div>
                    </div>

                    <div className='mb-6'>
                        <div className='flex justify-between items-center mb-4'>
                            <h3 className='text-lg font-semibold text-gray-800'>Route Stations</h3>
                            <button
                                type='button'
                                className='px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 flex items-center shadow-sm'
                                onClick={handleAddStation}
                            >
                                <span className='mr-1'>+</span> Add Station
                            </button>
                        </div>

                        <div className='space-y-6'>
                            {stations.map((station, index) => (
                                <div key={index} className='p-4 bg-orange-50 rounded-lg border border-orange-200 relative transition-all duration-200 hover:shadow-md'>
                                    <div className='flex justify-between items-center mb-4'>
                                        <h4 className='font-medium text-orange-800'>Station {index + 1}</h4>
                                        {stations.length > 1 && (
                                            <button
                                                type='button'
                                                onClick={() => handleRemoveStation(index)}
                                                className='text-red-500 hover:text-red-700 transition-colors duration-200'
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>

                                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4'>
                                        <div className='space-y-1'>
                                            <label htmlFor={`stationName-${index}`} className='block text-xs font-medium text-gray-600'>Station Name</label>
                                            <input
                                                id={`stationName-${index}`}
                                                name='stationName'
                                                value={station.stationName}
                                                onChange={(e) => handleChangeStation(index, e)}
                                                className='w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200'
                                                placeholder='e.g. New Delhi'
                                                required
                                            />
                                        </div>
                                        <div className='space-y-1'>
                                            <label htmlFor={`stationCode-${index}`} className='block text-xs font-medium text-gray-600'>Station Code</label>
                                            <input
                                                id={`stationCode-${index}`}
                                                name='stationCode'
                                                value={station.stationCode}
                                                onChange={(e) => handleChangeStation(index, e)}
                                                className='w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200'
                                                placeholder='e.g. NDLS'
                                                required
                                            />
                                        </div>
                                        <div className='space-y-1'>
                                            <label htmlFor={`arrivalTime-${index}`} className='block text-xs font-medium text-gray-600'>Arrival Time</label>
                                            <input
                                                id={`arrivalTime-${index}`}
                                                name='arrivalTime'
                                                type='time'
                                                value={station.arrivalTime}
                                                onChange={(e) => handleChangeStation(index, e)}
                                                className='w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200'
                                                required
                                            />
                                        </div>
                                        <div className='space-y-1'>
                                            <label htmlFor={`departureTime-${index}`} className='block text-xs font-medium text-gray-600'>Departure Time</label>
                                            <input
                                                id={`departureTime-${index}`}
                                                name='departureTime'
                                                type='time'
                                                value={station.departureTime}
                                                onChange={(e) => handleChangeStation(index, e)}
                                                className='w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200'
                                                required
                                            />
                                        </div>
                                        <div className='space-y-1'>
                                            <label htmlFor={`stopNumber-${index}`} className='block text-xs font-medium text-gray-600'>Stop Number</label>
                                            <input
                                                id={`stopNumber-${index}`}
                                                name='stopNumber'
                                                type='number'
                                                min='1'
                                                value={station.stopNumber}
                                                onChange={(e) => handleChangeStation(index, e)}
                                                className='w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200'
                                                placeholder='e.g. 1'
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='flex justify-end'>
                        <button
                            type='submit'
                            className='px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-all duration-200 shadow-md transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2'
                        >
                            Save Train Details
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}