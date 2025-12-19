
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// دالة تهيئة جوجل مابس العالمية
(window as any).initGoogleMapsCallback = () => {
  window.dispatchEvent(new Event('google-maps-loaded'));
};

const setupGoogleMaps = () => {
  const apiKey = (import.meta.env.VITE_API_KEY || '').trim();

  // التحقق من أن المفتاح حقيقي وليس النص الافتراضي
  const isPlaceholder = apiKey.includes('YOUR_GOOGLE_MAPS_API') || apiKey.includes('PLACEHOLDER');

  if (!apiKey || apiKey === 'undefined') {
    console.error("Dalilak Error: Google Maps API Key is missing.");
    return;
  }

  if (isPlaceholder) {
    console.warn("Dalilak Warning: Using placeholder API Key. Map will not load.");
    return;
  }

  if (!document.getElementById('google-maps-script')) {
    const script = document.createElement('script');
    script.id = 'google-maps-script';
    // استخدام callback هو الطريقة الأضمن تقنياً لتجنب أخطاء التحميل
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places&language=ar&region=EG&callback=initGoogleMapsCallback`;
    script.async = true;
    script.defer = true;

    script.onerror = () => {
      console.error("Dalilak Error: Failed to load Google Maps script.");
    };

    document.head.appendChild(script);
  }
};

setupGoogleMaps();

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
