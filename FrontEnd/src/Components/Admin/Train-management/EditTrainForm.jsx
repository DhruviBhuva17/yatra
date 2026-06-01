import React from 'react';

export default function EditTrainForm({
  selectedTrain,
  handleForm,
  handleTrainNameChange,
  handleTrainNoChange,
  handleArrivalTimeChange,
  handleDepartureTimeChange,
  handleCancel,
  handleStationNameChange
}) {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <form
        onSubmit={(e) => handleForm(e)}
        className="w-full p-8 mt-6 bg-white rounded-xl shadow-lg flex flex-col gap-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 border-b pb-4 mb-2">Edit Train Details</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label htmlFor="trainName" className="text-lg font-medium text-gray-700 mb-2">
              Train Name
            </label>
            <input
              id="trainName"
              value={selectedTrain.trainName}
              onChange={handleTrainNameChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
              placeholder="Enter train name"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="trainNo" className="text-lg font-medium text-gray-700 mb-2">
              Train Number
            </label>
            <input
              id="trainNo"
              value={selectedTrain.trainNo}
              onChange={handleTrainNoChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
              placeholder="Enter train number"
            />
          </div>
        </div>

        <div className="mt-4">
          <h3 className="text-xl font-medium text-gray-700 mb-4">Route Information</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedTrain?.route?.map((station, index) => (
              <div
                key={index}
                className="bg-orange-50 border border-orange-200 rounded-lg p-4 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-medium text-orange-600">
                    Station {index + 1}
                  </h4>
                  <span className="text-xs font-medium px-2 py-1 bg-orange-100 text-orange-700 rounded-full">
                    Stop {station.stopNumber}
                  </span>
                </div>

                <div className="mb-3">
                  <label htmlFor={`station-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                    Station Name
                  </label>
                  <input
                    id={`station-${index}`}
                    value={station.stationName}
                    onChange={(e) => handleStationNameChange(e, index)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Enter station name"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={`arrivalTime-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Arrival
                    </label>
                    <input
                      id={`arrivalTime-${index}`}
                      value={station.arrivalTime}
                      onChange={(e) => handleArrivalTimeChange(e, index)}
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
                      placeholder="HH:MM"
                    />
                  </div>

                  <div>
                    <label htmlFor={`departureTime-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Departure
                    </label>
                    <input
                      id={`departureTime-${index}`}
                      value={station.departureTime}
                      onChange={(e) => handleDepartureTimeChange(e, index)}
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
                      placeholder="HH:MM"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <button
            type="submit"
            className="flex-1 p-3 text-white bg-orange-500 hover:bg-orange-600 rounded-lg font-medium transition-colors focus:ring-2 focus:ring-orange-300 focus:outline-none"
          >
            Update Train Details
          </button>

          <button
            onClick={handleCancel}
            type="button"
            className="flex-1 p-3 text-orange-600 bg-white border border-orange-300 hover:bg-orange-50 rounded-lg font-medium transition-colors focus:ring-2 focus:ring-orange-200 focus:outline-none"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}