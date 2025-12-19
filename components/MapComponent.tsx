
import React, { useEffect, useRef, useImperativeHandle, forwardRef, useState } from 'react';
import { Property, PropertyStatus, MapFilters } from '../types';
import { STATUS_COLORS } from '../constants';

declare var google: any;

interface MapComponentProps {
  properties: Property[];
  filters: MapFilters;
  onSelectProperty: (property: Property) => void;
}

export interface MapRef {
  panToProperty: (property: Property) => void;
}

const MapComponent = forwardRef<MapRef, MapComponentProps>(({ properties, filters, onSelectProperty }, ref) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const [isApiReady, setIsApiReady] = useState(false);
  const [mapStatus, setMapStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useImperativeHandle(ref, () => ({
    panToProperty: (property: Property) => {
      if (googleMapRef.current) {
        googleMapRef.current.panTo({ lat: property.lat, lng: property.lng });
        googleMapRef.current.setZoom(17);
      }
    }
  }));

  useEffect(() => {
    const checkApi = () => {
      if ((window as any).google && (window as any).google.maps) {
        setIsApiReady(true);
        return true;
      }
      return false;
    };

    // فحص فوري
    if (checkApi()) return;

    // فحص دوري سريع جداً
    const interval = setInterval(() => {
      if (checkApi()) clearInterval(interval);
    }, 100);

    window.addEventListener('google-maps-loaded', checkApi);

    // إذا مر 5 ثوانٍ ولم تعمل، اظهر رسالة خطأ
    const timeout = setTimeout(() => {
      if (!checkApi()) {
        setMapStatus('error');
        clearInterval(interval);
      }
    }, 5000);

    return () => {
      window.removeEventListener('google-maps-loaded', checkApi);
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    if (!isApiReady || !mapRef.current || googleMapRef.current) return;

    try {
      const silverStyle = [
        { "elementType": "geometry", "stylers": [{ "color": "#f5f5f5" }] },
        { "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] },
        { "elementType": "labels.text.fill", "stylers": [{ "color": "#616161" }] },
        { "elementType": "labels.text.stroke", "stylers": [{ "color": "#f5f5f5" }] },
        { "featureType": "poi", "elementType": "geometry", "stylers": [{ "color": "#eeeeee" }] },
        { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#ffffff" }] },
        { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#c9c9c9" }] }
      ];

      googleMapRef.current = new google.maps.Map(mapRef.current, {
        center: { lat: 30.0444, lng: 31.2357 },
        zoom: 12,
        styles: silverStyle,
        disableDefaultUI: false,
        zoomControl: true,
        gestureHandling: 'greedy' // لتحسين اللمس على الموبايل
      });

      // بمجرد بناء الكائن، نعتبر الخريطة جاهزة حتى لو الصور لم تكتمل
      setMapStatus('ready');

      // معالجة الخطأ إذا حدث بعد التحميل (مثل ApiProjectMapError)
      googleMapRef.current.addListener('maptypeid_changed', () => {
        // في بعض الأحيان تطلق جوجل أخطاء هنا
      });

    } catch (err) {
      console.error("Map Init Error:", err);
      setMapStatus('error');
    }
  }, [isApiReady]);

  useEffect(() => {
    if (!googleMapRef.current || !isApiReady) return;

    markersRef.current.forEach(m => m.setMap(null));
    markersRef.current = [];

    const filtered = properties.filter(p => {
      if (p.status === PropertyStatus.RENTAL && !filters.showRent) return false;
      if (p.status === PropertyStatus.SOLD && !filters.showSold) return false;
      if (p.status === PropertyStatus.SUCCESS && !filters.showSuccess) return false;
      return true;
    });

    filtered.forEach(p => {
      const marker = new google.maps.Marker({
        position: { lat: p.lat, lng: p.lng },
        map: googleMapRef.current,
        title: p.address,
        icon: {
          path: 'M12,2C8.13,2,5,5.13,5,9c0,5.25,7,13,7,13s7-7.75,7-13C19,5.13,15.87,2,12,2z M12,11.5c-1.38,0-2.5-1.12-2.5-2.5s1.12-2.5,2.5-2.5s2.5,1.12,2.5,2.5S13.38,11.5,12,11.5z',
          fillColor: STATUS_COLORS[p.status],
          fillOpacity: 1,
          strokeWeight: 2,
          strokeColor: '#FFFFFF',
          scale: 1.8,
          anchor: new google.maps.Point(12, 22),
        }
      });
      marker.addListener('click', () => onSelectProperty(p));
      markersRef.current.push(marker);
    });
  }, [properties, filters, onSelectProperty, isApiReady]);

  return (
    <div className="absolute inset-0 w-full h-full bg-[#f8f9fa]">
      <div ref={mapRef} className="w-full h-full" />

      {/* شاشة التحميل تختفي فوراً بمجرد جاهزية المحرك */}
      {mapStatus === 'loading' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-[90]">
          <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-emerald-800 font-bold animate-pulse">جاري تشغيل محرك دليلك...</p>
        </div>
      )}

      {mapStatus === 'error' && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-[100] p-6 text-center">
          <div className="max-w-md bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
            <div className="text-emerald-500 mb-6 bg-emerald-50 w-20 h-20 mx-auto rounded-full flex items-center justify-center">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0121 18.382V7.618a1 1 0 01-.447-.894L15 7m0 13V7m0 0a2 2 0 012-2h.01M9 17v5a2 2 0 01-2-2h2.01"></path></svg>
            </div>
            <h2 className="text-2xl font-bold mb-3 text-gray-800">الخريطة جاهزة للتفعيل</h2>
            <p className="text-gray-500 mb-6 leading-relaxed">
              تم إعداد النظام بنجاح. لعرض الخريطة التفاعلية، يرجى إضافة مفتاح
              <span className="font-bold text-emerald-600 mx-1 font-mono text-sm bg-emerald-50 px-2 py-1 rounded">VITE_API_KEY</span>
              في إعدادات المشروع.
            </p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => window.location.reload()} className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-xl font-bold hover:bg-gray-200 transition-colors">تحديث الصفحة</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default MapComponent;
