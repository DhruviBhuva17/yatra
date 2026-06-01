import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Seat component
const Seat = ({ number, status, isUserSeat, orientation = 'vertical' }) => {
  const statusColors = {
    available: 'bg-green-100 border-green-400 text-green-700',
    booked: 'bg-red-100 border-red-400 text-red-700',
    user: 'bg-orange-500 border-orange-600 text-white'
  };

  const seatStatus = isUserSeat ? 'user' : status;

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`
        ${statusColors[seatStatus]}
        border-2 rounded-lg flex items-center justify-center font-semibold
        ${orientation === 'vertical' ? 'w-12 h-14 sm:w-14 sm:h-16 md:w-16 md:h-20' : 'w-14 h-12 sm:w-16 sm:h-14 md:w-20 md:h-16'}
        text-xs sm:text-sm transition-all cursor-pointer shadow-sm
      `}
      title={isUserSeat ? 'Your Seat' : status === 'available' ? 'Available' : 'Booked'}
    >
      {number}
    </motion.div>
  );
};

// Berth component for sleeper classes
const Berth = ({ number, type, status, isUserSeat }) => {
  const statusColors = {
    available: 'bg-green-100 border-green-400 text-green-700',
    booked: 'bg-red-100 border-red-400 text-red-700',
    user: 'bg-orange-500 border-orange-600 text-white'
  };

  const berthStatus = isUserSeat ? 'user' : status;
  const berthLabels = {
    lower: 'L',
    middle: 'M',
    upper: 'U',
    side_lower: 'SL',
    side_upper: 'SU'
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`
        ${statusColors[berthStatus]}
        border-2 rounded-lg p-2 font-semibold text-xs sm:text-sm
        transition-all cursor-pointer shadow-sm
        flex flex-col items-center justify-center
      `}
      title={isUserSeat ? 'Your Berth' : status === 'available' ? 'Available' : 'Booked'}
    >
      <div>{number}</div>
      <div className="text-[10px] opacity-75">{berthLabels[type]}</div>
    </motion.div>
  );
};

// AC First Class (1A) - 4 berths per cabin
const FirstACLayout = ({ userSeat }) => {
  const cabins = [
    { cabin: 'A', berths: [1, 2, 3, 4] },
    { cabin: 'B', berths: [5, 6, 7, 8] },
    { cabin: 'C', berths: [9, 10, 11, 12] },
    { cabin: 'D', berths: [13, 14, 15, 16] }
  ];

  const getBerthType = (index) => {
    const types = ['lower', 'middle', 'upper', 'upper'];
    return types[index % 4];
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center gap-2 text-orange-600 mb-4">
        <span className="text-2xl">🚪</span>
        <span className="text-sm sm:text-base font-medium">Entry</span>
      </div>

      {cabins.map((cabin, cabinIdx) => (
        <motion.div
          key={cabin.cabin}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: cabinIdx * 0.1 }}
          className="bg-white border-2 border-gray-300 rounded-xl p-3 sm:p-4 shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold text-gray-700 text-sm sm:text-base">Cabin {cabin.cabin}</h4>
            <span className="text-xs text-gray-500">4 Berths</span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {cabin.berths.map((berth, idx) => (
              <Berth
                key={berth}
                number={berth}
                type={getBerthType(idx)}
                status={Math.random() > 0.5 ? 'available' : 'booked'}
                isUserSeat={userSeat === berth}
              />
            ))}
          </div>
        </motion.div>
      ))}

      <div className="flex items-center gap-2 text-gray-500 pt-2">
        <span className="text-2xl">🚽</span>
        <span className="text-sm sm:text-base font-medium">Washroom</span>
      </div>
    </div>
  );
};

// AC 2-Tier (2A) - 6 berths per bay
const SecondACLayout = ({ userSeat }) => {
  const bays = Array.from({ length: 6 }, (_, i) => ({
    bay: i + 1,
    berths: Array.from({ length: 6 }, (_, j) => i * 6 + j + 1)
  }));

  const getBerthType = (index) => {
    const types = ['lower', 'middle', 'upper', 'side_lower', 'side_upper'];
    return index < 3 ? types[index] : types[index - 3 + 3];
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex items-center gap-2 text-orange-600 mb-4">
        <span className="text-2xl">🚪</span>
        <span className="text-sm sm:text-base font-medium">Entry</span>
      </div>

      <div className="text-center text-xs sm:text-sm text-gray-600 mb-2">← Aisle →</div>

      {bays.map((bay, bayIdx) => (
        <motion.div
          key={bay.bay}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: bayIdx * 0.08 }}
          className="bg-white border-2 border-gray-300 rounded-xl p-2 sm:p-3 shadow-md"
        >
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {/* Main section - 3 berths */}
            <div className="space-y-1.5 sm:space-y-2">
              {bay.berths.slice(0, 3).map((berth, idx) => (
                <Berth
                  key={berth}
                  number={berth}
                  type={getBerthType(idx)}
                  status={Math.random() > 0.5 ? 'available' : 'booked'}
                  isUserSeat={userSeat === berth}
                />
              ))}
            </div>
            {/* Side section - 2 berths */}
            <div className="space-y-1.5 sm:space-y-2">
              {bay.berths.slice(3).map((berth, idx) => (
                <Berth
                  key={berth}
                  number={berth}
                  type={getBerthType(idx + 3)}
                  status={Math.random() > 0.5 ? 'available' : 'booked'}
                  isUserSeat={userSeat === berth}
                />
              ))}
            </div>
          </div>
        </motion.div>
      ))}

      <div className="flex items-center gap-2 text-gray-500 pt-2">
        <span className="text-2xl">🚽</span>
        <span className="text-sm sm:text-base font-medium">Washroom</span>
      </div>
    </div>
  );
};

// AC 3-Tier (3A) - 8 berths per bay
const ThirdACLayout = ({ userSeat }) => {
  const bays = Array.from({ length: 8 }, (_, i) => ({
    bay: i + 1,
    berths: Array.from({ length: 8 }, (_, j) => i * 8 + j + 1)
  }));

  const getBerthType = (index) => {
    const types = ['lower', 'middle', 'upper', 'side_lower', 'side_upper'];
    return index < 3 ? types[index] : types[index - 3 + 3];
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex items-center gap-2 text-orange-600 mb-4">
        <span className="text-2xl">🚪</span>
        <span className="text-sm sm:text-base font-medium">Entry</span>
      </div>

      <div className="text-center text-xs sm:text-sm text-gray-600 mb-2">← Aisle →</div>

      {bays.map((bay, bayIdx) => (
        <motion.div
          key={bay.bay}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: bayIdx * 0.06 }}
          className="bg-white border-2 border-gray-300 rounded-xl p-2 sm:p-3 shadow-md"
        >
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {/* Main section - 6 berths (2 sets of 3) */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
              {bay.berths.slice(0, 6).map((berth, idx) => (
                <Berth
                  key={berth}
                  number={berth}
                  type={getBerthType(idx % 3)}
                  status={Math.random() > 0.5 ? 'available' : 'booked'}
                  isUserSeat={userSeat === berth}
                />
              ))}
            </div>
            {/* Side section - 2 berths */}
            <div className="space-y-1.5 sm:space-y-2">
              {bay.berths.slice(6).map((berth, idx) => (
                <Berth
                  key={berth}
                  number={berth}
                  type={getBerthType(idx + 3)}
                  status={Math.random() > 0.5 ? 'available' : 'booked'}
                  isUserSeat={userSeat === berth}
                />
              ))}
            </div>
          </div>
        </motion.div>
      ))}

      <div className="flex items-center gap-2 text-gray-500 pt-2">
        <span className="text-2xl">🚽</span>
        <span className="text-sm sm:text-base font-medium">Washroom</span>
      </div>
    </div>
  );
};

// Chair Car (CC) - 5 seats per row
const ChairCarLayout = ({ userSeat }) => {
  const rows = Array.from({ length: 12 }, (_, i) => ({
    row: i + 1,
    seats: Array.from({ length: 5 }, (_, j) => i * 5 + j + 1)
  }));

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex items-center gap-2 text-orange-600 mb-4">
        <span className="text-2xl">🚪</span>
        <span className="text-sm sm:text-base font-medium">Entry</span>
      </div>

      <div className="text-center text-xs sm:text-sm text-gray-600 mb-2">← Aisle →</div>

      {rows.map((row, rowIdx) => (
        <motion.div
          key={row.row}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: rowIdx * 0.05 }}
          className="flex gap-2 sm:gap-3 justify-center items-center"
        >
          <div className="flex gap-1.5 sm:gap-2">
            {row.seats.slice(0, 2).map((seat) => (
              <Seat
                key={seat}
                number={seat}
                status={Math.random() > 0.5 ? 'available' : 'booked'}
                isUserSeat={userSeat === seat}
              />
            ))}
          </div>
          <div className="w-8 sm:w-12 h-0.5 bg-gray-300"></div>
          <div className="flex gap-1.5 sm:gap-2">
            {row.seats.slice(2).map((seat) => (
              <Seat
                key={seat}
                number={seat}
                status={Math.random() > 0.5 ? 'available' : 'booked'}
                isUserSeat={userSeat === seat}
              />
            ))}
          </div>
        </motion.div>
      ))}

      <div className="flex items-center gap-2 text-gray-500 pt-2">
        <span className="text-2xl">🚽</span>
        <span className="text-sm sm:text-base font-medium">Washroom</span>
      </div>
    </div>
  );
};

// Sleeper Class (SL) - 8 berths per bay
const SleeperLayout = ({ userSeat }) => {
  const bays = Array.from({ length: 10 }, (_, i) => ({
    bay: i + 1,
    berths: Array.from({ length: 8 }, (_, j) => i * 8 + j + 1)
  }));

  const getBerthType = (index) => {
    const types = ['lower', 'middle', 'upper', 'side_lower', 'side_upper'];
    return index < 3 ? types[index] : types[index - 3 + 3];
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex items-center gap-2 text-orange-600 mb-4">
        <span className="text-2xl">🚪</span>
        <span className="text-sm sm:text-base font-medium">Entry</span>
      </div>

      <div className="text-center text-xs sm:text-sm text-gray-600 mb-2">← Aisle →</div>

      {bays.map((bay, bayIdx) => (
        <motion.div
          key={bay.bay}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: bayIdx * 0.05 }}
          className="bg-white border-2 border-gray-300 rounded-xl p-2 sm:p-3 shadow-md"
        >
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {/* Main section - 6 berths (2 sets of 3) */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
              {bay.berths.slice(0, 6).map((berth, idx) => (
                <Berth
                  key={berth}
                  number={berth}
                  type={getBerthType(idx % 3)}
                  status={Math.random() > 0.5 ? 'available' : 'booked'}
                  isUserSeat={userSeat === berth}
                />
              ))}
            </div>
            {/* Side section - 2 berths */}
            <div className="space-y-1.5 sm:space-y-2">
              {bay.berths.slice(6).map((berth, idx) => (
                <Berth
                  key={berth}
                  number={berth}
                  type={getBerthType(idx + 3)}
                  status={Math.random() > 0.5 ? 'available' : 'booked'}
                  isUserSeat={userSeat === berth}
                />
              ))}
            </div>
          </div>
        </motion.div>
      ))}

      <div className="flex items-center gap-2 text-gray-500 pt-2">
        <span className="text-2xl">🚽</span>
        <span className="text-sm sm:text-base font-medium">Washroom</span>
      </div>
    </div>
  );
};

// Main Component
export default function TrainCarriageLayout({ initialClass, initialSeat, trainName, trainNo, source, destination }) {
  const [selectedClass, setSelectedClass] = useState(initialClass);
  const [userSeat, setUserSeat] = useState(initialSeat);

  const classes = [
    { code: '1A', name: 'AC First Class', icon: '⭐' },
    { code: '2A', name: 'AC 2-Tier', icon: '🛏️' },
    { code: '3A', name: 'AC 3-Tier', icon: '🛏️' },
    { code: 'CC', name: 'Chair Car', icon: '💺' },
    { code: 'SL', name: 'Sleeper', icon: '🛌' }
  ];

  const renderLayout = () => {
    switch (selectedClass) {
      case '1A':
        return <FirstACLayout userSeat={userSeat} />;
      case '2A':
        return <SecondACLayout userSeat={userSeat} />;
      case '3A':
        return <ThirdACLayout userSeat={userSeat} />;
      case 'CC':
        return <ChairCarLayout userSeat={userSeat} />;
      case 'SL':
        return <SleeperLayout userSeat={userSeat} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 sm:mb-8 md:mb-10"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-2 sm:mb-3">
            Train Carriage <span className="text-orange-500">Layout</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-600">
            View your seat arrangement and coach layout
          </p>
        </motion.div>

        {/* Ticket Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">Train: {trainNo} - {trainName}</h2>
              <p className="text-sm sm:text-base text-gray-600">{source} → {destination}</p>
            </div>
            {/* <div className="bg-orange-50 border-2 border-orange-500 rounded-xl px-4 sm:px-6 py-2 sm:py-3 flex flex-row"> */}
            {/* <p className="text-xs sm:text-sm text-gray-600">Your Seat</p>
              <p className="text-xl sm:text-2xl font-bold text-orange-500">{userSeat}</p> */}
            {userSeat.length > 0 && userSeat.map(seat => (
              <div key={seat} className="bg-orange-50 border-2 border-orange-500 rounded-xl px-4 sm:px-6 py-2 sm:py-3 flex flex-col items-center mx-1">
                <p className="text-xs sm:text-sm text-gray-600">Your Seat</p>
                <p className="text-xl sm:text-2xl font-bold text-orange-500">{seat}</p>
              </div>
            ))}
            {/* </div> */}
          </div>
        </motion.div>

        {/* Class Selector */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 sm:mb-8"
        >
          <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-3 sm:mb-4">Select Coach Class</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
            {classes.map((cls) => (
              <button
                key={cls.code}
                // onClick={() => setSelectedClass(cls.code)}
                // disabled={cls.code !== selectedClass}
                className={`
                  p-3 sm:p-4 rounded-xl border-2 transition-all duration-300
                  ${selectedClass === cls.code
                    ? 'bg-orange-500 border-orange-600 text-white shadow-lg scale-105'
                    : 'bg-white border-gray-300 text-gray-700 hover:border-orange-300 hover:shadow-md'
                  }
                `}
              >
                <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">{cls.icon}</div>
                <div className="font-bold text-xs sm:text-sm">{cls.code}</div>
                <div className="text-[10px] sm:text-xs opacity-75">{cls.name}</div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-md p-3 sm:p-4 mb-4 sm:mb-6"
        >
          <h4 className="font-semibold text-gray-700 mb-2 sm:mb-3 text-sm sm:text-base">Legend</h4>
          <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-500 border-2 border-orange-600 rounded"></div>
              <span className="text-gray-700">Your Seat</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-green-100 border-2 border-green-400 rounded"></div>
              <span className="text-gray-700">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-red-100 border-2 border-red-400 rounded"></div>
              <span className="text-gray-700">Booked</span>
            </div>
          </div>
        </motion.div>

        {/* Layout Display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl shadow-xl p-4 sm:p-6 md:p-8"
        >
          <div className="bg-white rounded-xl p-4 sm:p-6 max-h-[600px] sm:max-h-[700px] overflow-y-auto">
            {renderLayout()}
          </div>
        </motion.div>

        {/* Coach Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 sm:mt-6 bg-orange-50 border-l-4 border-orange-500 p-3 sm:p-4 rounded-lg"
        >
          <p className="text-xs sm:text-sm text-gray-700">
            <span className="font-semibold">Coach:</span> A1 |
            <span className="font-semibold ml-2">Class:</span> {classes.find(c => c.code === selectedClass)?.name}
          </p>
        </motion.div>
      </div>
    </div>
  );
}