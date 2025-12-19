
import React from 'react';
import { MapFilters } from '../types';

interface FilterControlsProps {
  filters: MapFilters;
  onFilterChange: (filters: MapFilters) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({ filters, onFilterChange }) => {
  const handleChange = (key: keyof MapFilters) => {
    onFilterChange({ ...filters, [key]: !filters[key] });
  };

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-4 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-xl z-20 border border-white/50 whitespace-nowrap overflow-x-auto max-w-[90vw] no-scrollbar">
      <label className={`flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer transition-all ${filters.showRent ? 'bg-blue-50 text-blue-700' : 'text-gray-500'}`}>
        <input 
          type="checkbox" 
          checked={filters.showRent} 
          onChange={() => handleChange('showRent')} 
          className="hidden"
        />
        <div className={`w-3 h-3 rounded-full bg-blue-500 ${!filters.showRent && 'opacity-30'}`}></div>
        <span className="text-xs sm:text-sm font-bold">إيجار</span>
      </label>

      <label className={`flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer transition-all ${filters.showSold ? 'bg-red-50 text-red-700' : 'text-gray-500'}`}>
        <input 
          type="checkbox" 
          checked={filters.showSold} 
          onChange={() => handleChange('showSold')} 
          className="hidden"
        />
        <div className={`w-3 h-3 rounded-full bg-red-500 ${!filters.showSold && 'opacity-30'}`}></div>
        <span className="text-xs sm:text-sm font-bold">مباع</span>
      </label>

      <label className={`flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer transition-all ${filters.showSuccess ? 'bg-emerald-50 text-emerald-700' : 'text-gray-500'}`}>
        <input 
          type="checkbox" 
          checked={filters.showSuccess} 
          onChange={() => handleChange('showSuccess')} 
          className="hidden"
        />
        <div className={`w-3 h-3 rounded-full bg-emerald-500 ${!filters.showSuccess && 'opacity-30'}`}></div>
        <span className="text-xs sm:text-sm font-bold">بواسطة دليلك</span>
      </label>
    </div>
  );
};

export default FilterControls;
