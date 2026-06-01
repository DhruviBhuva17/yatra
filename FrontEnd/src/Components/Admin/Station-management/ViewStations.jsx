import React, { useEffect, useState, useCallback, useId } from 'react'
import DisplayStation from './DisplayStation.jsx'
import useDebounce from "../../../customHooks/deBounceHook.jsx"
import SearchBar from '../SearchBar.jsx'
import LoaderComponent from '../../LoaderComponent.jsx'
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

export default function ViewStations() {
    const [stations, setStations] = useState([])
    const [stationCode, setStationCode] = useState("")
    const [loading, setLoading] = useState(true)
    const id = useId()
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
    }, []);

    const fetchStations = async () => {
        try {
            const response = await fetch('/api/v1/stations/get-station', {
                method: 'GET'
            })
            if (!response.ok)
                throw new Error(400, "Network Error !!!")

            const result = await response.json()
            // console.log(result);
            if (!result.success) {
                notify(result.message, 'error')
            }
            notify(result.message, 'success')
            setStations(result.data)
        } catch (error) {
            notify("Serever error. Please try again later", 'error')
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    const debounceFetchStations = useDebounce(fetchStations, 500)

    useEffect(() => {
        debounceFetchStations()
    }, [])

    const handleChangeCode = (e) => {
        setStationCode(e.target.value)
    }

    const handleSearch = () => {
        if (!stationCode) {
            alert('Enter satation code to search')
            return
        }

        const idx = stations.findIndex((station) => station.stationCode === stationCode.toUpperCase())
        if (idx !== -1) {
            const updatedStations = [...stations]
            const foundStation = updatedStations.splice(idx, 1)[0]

            updatedStations.unshift(foundStation)
            setStations(updatedStations)
        } else
            alert('No station found')
    }

    return (
        <div className="w-full min-h-screen flex flex-col bg-white">
            <ToastContainer position="top-right" autoClose={3000} />
            <div className="container mx-auto py-4 px-4">
                <h1 className="text-2xl font-bold mb-4">Station Finder</h1>
                <SearchBar
                    handleChangeValue={handleChangeCode}
                    handleSearch={handleSearch}
                    inputValue={stationCode}
                    placeholder="Enter station code"
                />

                {loading ? (
                    <div className="w-full flex justify-center py-8">
                        <LoaderComponent label="Loading station details..." />
                    </div>
                ) : stations.length > 0 ? (
                    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                        {stations.map((station) => (
                            <DisplayStation key={station._id} station={station} />
                        ))}
                    </div>
                ) : stationCode ? (
                    <div className="w-full text-center py-8">
                        <p className="text-gray-600">No stations found matching "{stationCode}"</p>
                    </div>
                ) : null}
            </div>
        </div>
    );
}
