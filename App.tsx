
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import MapComponent, { MapRef } from './components/MapComponent';
import FilterControls from './components/FilterControls';
import StatsCounter from './components/StatsCounter';
import AdminPanel from './components/AdminPanel';
import PropertyInfoWindow from './components/PropertyInfoWindow';
import PropertyGallery from './components/PropertyGallery';
import CreditsSidebar from './components/CreditsSidebar';
import { Property, MapFilters } from './types';
import { getProperties, saveProperty, deleteProperty } from './services/storageService';
import { WHATSAPP_NUMBER } from './constants';

const App: React.FC = () => {
  const mapRef = useRef<MapRef>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isGalleryCollapsed, setIsGalleryCollapsed] = useState(false);
  const [filters, setFilters] = useState<MapFilters>({
    showSold: true,
    showRent: true,
    showSuccess: true,
  });

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // جلب العقارات وطلب موقع المستخدم
  useEffect(() => {
    setProperties(getProperties());

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        (error) => console.log("Geolocation error:", error),
        { enableHighAccuracy: true }
      );
    }
  }, []);

  const handleSelectProperty = (p: Property) => {
    setSelectedProperty(p);
    if (mapRef.current) {
      mapRef.current.panToProperty(p);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      setIsAdmin(true);
      setShowLoginModal(false);
      setUsername('');
      setPassword('');
    } else {
      alert('بيانات الدخول غير صحيحة');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setShowAdminPanel(false);
  };

  const onAddProperty = (property: Property) => {
    saveProperty(property);
    setProperties(getProperties());
    setShowAdminPanel(false);
  };

  const onDeleteProperty = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا العقار؟')) {
      deleteProperty(id);
      setProperties(getProperties());
      setSelectedProperty(null);
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-900 text-white">
      <Header
        isAdmin={isAdmin}
        onLoginClick={() => setShowLoginModal(true)}
        onLogoutClick={handleLogout}
      />

      <main className="flex-1 relative overflow-hidden">
        {/* Map UI Layer */}
        <MapComponent
          ref={mapRef}
          properties={properties}
          filters={filters}
          onSelectProperty={handleSelectProperty}
        />

        {/* Team Sidebar */}
        <CreditsSidebar />

        {/* Overlays */}
        <FilterControls filters={filters} onFilterChange={setFilters} />
        <StatsCounter properties={properties} />

        {/* Explore Gallery Bar (الآن يدعم حساب المسافات بالـ GPS) */}
        <PropertyGallery
          properties={properties}
          userLocation={userLocation}
          onSelect={handleSelectProperty}
          isCollapsed={isGalleryCollapsed}
          onToggle={() => setIsGalleryCollapsed(!isGalleryCollapsed)}
        />

        {/* Floating Action Button */}
        <div
          className={`absolute left-6 sm:left-8 flex flex-col gap-4 z-40 transition-all duration-500 ease-in-out ${isGalleryCollapsed ? 'bottom-16' : 'bottom-44'}`}
        >
          <button
            onClick={() => {
              if (isAdmin) {
                setShowAdminPanel(true);
              } else {
                window.open(`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=مرحباً، أود إضافة عقاري في دليلك`, '_blank');
              }
            }}
            className="w-14 h-14 bg-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-emerald-700 transition-all hover:scale-110 active:scale-95 group border-2 border-white/20"
          >
            <svg className="w-8 h-8 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          </button>
        </div>
      </main>

      {/* Modals are kept the same */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="bg-white text-gray-900 w-full max-w-sm rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
            <h2 className="text-2xl font-bold mb-6 text-center text-emerald-600">تسجيل دخول الأدمن</h2>
            <form onSubmit={handleLogin} className="space-y-4">
              <input type="text" placeholder="اسم المستخدم" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none" />
              <input type="password" placeholder="كلمة المرور" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none" />
              <button className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl hover:bg-emerald-700 transition-all shadow-md">دخول</button>
              <button type="button" onClick={() => setShowLoginModal(false)} className="w-full text-gray-500 font-medium py-2">إلغاء</button>
            </form>
          </div>
        </div>
      )}

      {showAdminPanel && <AdminPanel onAddProperty={onAddProperty} onClose={() => setShowAdminPanel(false)} />}
      {selectedProperty && <PropertyInfoWindow property={selectedProperty} onClose={() => setSelectedProperty(null)} isAdmin={isAdmin} onDelete={onDeleteProperty} />}
    </div>
  );
};

export default App;
