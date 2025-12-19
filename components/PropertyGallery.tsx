
import React, { useMemo } from 'react';
import { Property } from '../types';

interface PropertyGalleryProps {
  properties: Property[];
  userLocation: { lat: number; lng: number } | null;
  onSelect: (property: Property) => void;
  isCollapsed: boolean;
  onToggle: () => void;
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  return R * c;
}

const PropertyGallery: React.FC<PropertyGalleryProps> = ({ properties, userLocation, onSelect, isCollapsed, onToggle }) => {
  const sortedProperties = useMemo(() => {
    if (!userLocation) return properties;
    return [...properties].map(p => ({
      ...p,
      distance: calculateDistance(userLocation.lat, userLocation.lng, p.lat, p.lng)
    })).sort((a, b) => a.distance - b.distance);
  }, [properties, userLocation]);

  return (
    <div className={`absolute bottom-0 left-0 right-0 z-30 transition-transform duration-500 ease-in-out ${isCollapsed ? 'translate-y-[calc(100%-40px)]' : 'translate-y-0'}`}>
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-40">
        <button onClick={onToggle} className="bg-black/90 text-emerald-400 p-2 rounded-full shadow-xl border border-white/10 hover:scale-110 transition-all">
          <svg className={`w-5 h-5 transition-transform duration-500 ${isCollapsed ? 'rotate-180' : 'rotate-0'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
        </button>
      </div>

      <div className="bg-black/90 backdrop-blur-md pt-3 pb-4 border-t border-white/10 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between px-4 mb-2">
          <span className="text-white text-[11px] font-bold flex items-center gap-2">
            <svg className="w-3 h-3 text-emerald-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/></svg>
            {userLocation ? 'عقارات قريبة منك' : 'استكشاف العقارات'}
          </span>
        </div>
        
        <div className="flex overflow-x-auto gap-3 px-4 no-scrollbar pb-2">
          {sortedProperties.length > 0 ? sortedProperties.map((property: any) => (
            <div key={property.id} onClick={() => onSelect(property)} className="flex-shrink-0 w-40 h-28 relative rounded-2xl overflow-hidden cursor-pointer group border border-white/5 hover:border-emerald-500/50 transition-all">
              <img src={property.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
              
              {property.distance !== undefined && (
                <div className="absolute top-2 left-2 bg-emerald-600/90 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full shadow-lg">
                  {property.distance.toFixed(1)} كم
                </div>
              )}

              <div className="absolute bottom-2 right-2 left-2">
                <p className="text-white text-[9px] font-bold truncate">{property.address}</p>
                <p className="text-emerald-400 text-[10px] font-bold">{property.price}</p>
              </div>
            </div>
          )) : (
            <div className="w-full text-center py-6 text-gray-500 text-xs italic">لا توجد عقارات</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyGallery;
