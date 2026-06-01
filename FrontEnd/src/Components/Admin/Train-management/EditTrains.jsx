import React, { useEffect, useState, useCallback } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import DisplayTrain from './DisplayTrain.jsx';
import useDebounce from '../../../customHooks/deBounceHook.jsx';
import EditTrainForm from './EditTrainForm.jsx';
import SearchBar from '../SearchBar.jsx';
import LoaderComponent from '../../LoaderComponent.jsx';

export default function EditTrains() {
    const [trains, setTrains] = useState([]);
    const [trainNumber, setTrainNumber] = useState("");
    const [selectedTrain, setSelectedTrain] = useState(null);
    const [loading, setLoading] = useState(true);

    const notify = useCallback((message, state) => {
        const toastConfig = {
            theme: 'colored',
            autoClose: 2000,
            position: 'top-right'
        };

        return state === 'success'
            ? toast.success(message, toastConfig)
            : toast.error(message, toastConfig);
    }, []);

    const fetchAllTrains = useCallback(async () => {
        try {
            const response = await fetch('/api/v1/trains/get-all-trains');

            if (!response.ok) throw new Error("Network Error!");

            const data = await response.json();

            if (!data.success) {
                notify(data.message, 'error');
                return;
            }

            notify(data.message, 'success');
            setTrains(data.data);
        } catch (error) {
            notify("Server error. Please try again later", 'error');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [notify]);

    const debouncedFetchTrains = useDebounce(fetchAllTrains, 500);

    useEffect(() => {
        debouncedFetchTrains();
    }, [debouncedFetchTrains]);

    const handleSearch = useCallback(() => {
        if (!trainNumber) {
            notify('Please enter train number to search', 'error');
            return;
        }

        const foundTrainIndex = trains.findIndex(train => train.trainNo === Number(trainNumber));

        if (foundTrainIndex !== -1) {
            // Create a new array with the found train at the beginning
            const updatedTrains = [
                trains[foundTrainIndex],
                ...trains.slice(0, foundTrainIndex),
                ...trains.slice(foundTrainIndex + 1)
            ];

            setTrains(updatedTrains);
        } else {
            notify('No train found with that number', 'error');
        }
    }, [trainNumber, trains, notify]);

    const handleUpdateTrainField = useCallback((fieldName, value) => {
        setSelectedTrain(prev => ({ ...prev, [fieldName]: value }));
    }, []);

    const handleUpdateRouteField = useCallback((index, fieldName, value) => {
        setSelectedTrain(prev => ({
            ...prev,
            route: prev.route.map((station, i) =>
                i === index ? { ...station, [fieldName]: value } : station
            )
        }));
    }, []);

    const handleFormSubmit = useCallback(async (e) => {
        e.preventDefault();

        const { trainName, trainNo, route } = selectedTrain;

        if (!trainName || !trainNo || !route?.length) {
            notify("All train details are required", 'error');
            return;
        }

        // Validate all stations in the route
        const invalidStation = route.findIndex((station, i) => {
            const { stationName, stationCode, arrivalTime, departureTime, stopNumber } = station;
            if (!stationName || !stationCode || !arrivalTime || !departureTime || !stopNumber) {
                notify(`Details required for station-${i + 1}`, 'error');
                return true;
            }
            return false;
        });

        if (invalidStation !== -1) return;

        try {
            const response = await fetch(`/api/v1/trains/update-details/c/${selectedTrain._id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ trainName, trainNo, route })
            });

            const result = await response.json();

            if (!result.success) {
                notify(result.message, 'error');
                return;
            }

            setLoading(true);
            await fetchAllTrains();
            notify(result.message, 'success');
            setSelectedTrain(null);
        } catch (error) {
            console.error(error);
            notify('Server error. Please try again later.', 'error');
        }
    }, [selectedTrain, notify, fetchAllTrains]);

    return (
        <div className="min-h-screen bg-orange-50 flex flex-col">
            <ToastContainer />

            <div className="container mx-auto px-4 py-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Train Management System</h1>

                <SearchBar
                    handleChangeValue={(e) => setTrainNumber(e.target.value)}
                    handleSearch={handleSearch}
                    inputValue={trainNumber}
                    placeholder="Enter train number"
                />

                {loading ? (
                    <LoaderComponent label="Loading train details..." />
                ) : (
                    <div className="mt-6 bg-white rounded-lg shadow-md p-6">
                        {selectedTrain ? (
                            <EditTrainForm
                                selectedTrain={selectedTrain}
                                handleForm={handleFormSubmit}
                                handleArrivalTimeChange={(e, index) =>
                                    handleUpdateRouteField(index, 'arrivalTime', e.target.value)
                                }
                                handleDepartureTimeChange={(e, index) =>
                                    handleUpdateRouteField(index, 'departureTime', e.target.value)
                                }
                                handleStationNameChange={(e, index) =>
                                    handleUpdateRouteField(index, 'stationName', e.target.value)
                                }
                                handleTrainNameChange={(e) =>
                                    handleUpdateTrainField('trainName', e.target.value)
                                }
                                handleTrainNoChange={(e) =>
                                    handleUpdateTrainField('trainNo', e.target.value)
                                }
                                handleCancel={() => setSelectedTrain(null)}
                            />
                        ) : trains.length > 0 ? (
                            <div className="grid grid-cols-1 gap-4">
                                {trains.map((train) => (
                                    <DisplayTrain
                                        key={train._id}
                                        train={train}
                                        button
                                        buttonLabel="Edit"
                                        onButtonClick={() => setSelectedTrain(train)}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <div className="text-xl font-semibold text-red-600">
                                    No trains available
                                </div>
                                <p className="mt-2 text-gray-600">
                                    Try refreshing the page or adding a new train.
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}