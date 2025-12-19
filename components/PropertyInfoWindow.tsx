
import React, { useState } from 'react';
import { Property, PropertyStatus } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface PropertyInfoWindowProps {
  property: Property;
  onClose: () => void;
  isAdmin: boolean;
  onDelete?: (id: string) => void;
}

const PropertyInfoWindow: React.FC<PropertyInfoWindowProps> = ({ property, onClose, isAdmin, onDelete }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const getStatusLabel = () => {
    switch(property.status) {
      case PropertyStatus.RENTAL: return { label: 'متاح للإيجار', color: 'bg-blue-500' };
      case PropertyStatus.SOLD: return { label: 'للبيع', color: 'bg-red-500' };
      case PropertyStatus.SUCCESS: return { label: 'تم البيع', color: 'bg-emerald-500' };
    }
  };

  const statusInfo = getStatusLabel();
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };
  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  // رابط لفتح تجول الشارع مباشرة في خرائط جوجل
  const openStreetView = () => {
    const url = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${property.lat},${property.lng}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white w-full max-w-sm rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-300" onClick={e => e.stopPropagation()}>
        <div className="relative h-64 bg-gray-100">
          <img src={property.images[currentImageIndex]} alt={property.address} className="w-full h-full object-cover transition-all duration-500" />
          
          <div className={`absolute top-4 right-4 ${statusInfo.color} text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg`}>
            {statusInfo.label}
          </div>

          {/* زر تجول الشارع - أيقونة الرجل الأصفر */}
          <button 
            onClick={openStreetView}
            className="absolute top-4 left-14 bg-yellow-400 hover:bg-yellow-500 text-gray-900 p-2 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center group"
            title="تجول في الشارع"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C10.9 2 10 2.9 10 4s.9 2 2 2 2-.9 2-2-.9-2-2-2zm1.2 16.5l-2.4-1.2-1.3 6.7H7.4l2.1-10.9-2.1-1.1c-.8-.4-1.2-1.3-.9-2.1l1.5-3.9c.3-.8 1.1-1.2 1.9-1.2h4.2c.8 0 1.6.4 1.9 1.2l1.5 3.9c.3.8-.1 1.7-.9 2.1l-2.1 1.1 2.1 10.9h-2.1l-1.3-6.7z"/>
            </svg>
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 text-[10px] font-bold px-0 group-hover:px-1 whitespace-nowrap">رؤية الشارع</span>
          </button>

          {property.images.length > 1 && (
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2">
              <button onClick={prevImage} className="bg-black/30 text-white p-1 rounded-full backdrop-blur-sm hover:bg-black/50 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
              </button>
              <button onClick={nextImage} className="bg-black/30 text-white p-1 rounded-full backdrop-blur-sm hover:bg-black/50 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>
          )}

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {property.images.map((_, i) => (
              <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentImageIndex ? 'bg-white scale-125' : 'bg-white/40'}`} />
            ))}
          </div>

          <button onClick={onClose} className="absolute top-4 left-4 bg-white/20 backdrop-blur text-white p-2 rounded-full hover:bg-white/40">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-800">{property.price}</h3>
            <span className="text-[10px] text-gray-400 font-bold">{property.images.length} صور</span>
          </div>
          <p className="text-sm text-gray-500 font-bold mb-3 flex items-center gap-1">
            <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
            {property.address}
          </p>
          <p className="text-gray-600 text-sm leading-relaxed mb-6 font-semibold">{property.description}</p>
          
          <div className="flex gap-3">
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=أنا مهتم بالعقار في ${property.address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-emerald-600 text-white font-bold py-3 rounded-2xl text-center shadow-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
            >
              <span>واتساب</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.405.836 3.492 1.712 5.851 1.713 5.457 0 9.897-4.441 9.9-9.9.001-2.644-1.028-5.127-2.898-6.999-1.87-1.873-4.354-2.903-6.998-2.904-5.459 0-9.898 4.442-9.901 9.901-.001 2.365.637 4.478 1.713 5.851l-.962 3.515 3.596-.942z"/></svg>
            </a>
            {isAdmin && onDelete && (
              <button onClick={() => onDelete(property.id)} className="bg-red-50 text-red-600 p-3 rounded-2xl hover:bg-red-100 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyInfoWindow;
