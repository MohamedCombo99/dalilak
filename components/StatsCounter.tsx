
import React from 'react';
import { Property, PropertyStatus } from '../types';

interface StatsCounterProps {
  properties: Property[];
}

const StatsCounter: React.FC<StatsCounterProps> = ({ properties }) => {
  const soldCount = properties.filter(p => p.status === PropertyStatus.SOLD || p.status === PropertyStatus.SUCCESS).length;
  const rentalCount = properties.filter(p => p.status === PropertyStatus.RENTAL).length;

  return (
    <div className="absolute top-24 right-4 bg-white/90 backdrop-blur shadow-lg rounded-2xl p-4 z-10 border border-gray-100 hidden sm:block">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-sm font-bold text-gray-700">تم بيع {soldCount} عقار</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-sm font-bold text-gray-700">متاح {rentalCount} للإيجار</span>
        </div>
      </div>
    </div>
  );
};

export default StatsCounter;
