
import React, { useState } from 'react';
import { Property, PropertyStatus } from '../types';

declare var google: any;

interface AdminPanelProps {
  onAddProperty: (property: Property) => void;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onAddProperty, onClose }) => {
  const [activeTab, setActiveTab] = useState<'address' | 'coords'>('coords');
  const [address, setAddress] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState<PropertyStatus>(PropertyStatus.RENTAL);
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSearchAddress = async () => {
    if (!address) return;
    setLoading(true);
    setError('');
    
    try {
      const geocoder = new google.maps.Geocoder();
      const result = await new Promise<any[]>((resolve, reject) => {
        geocoder.geocode({ address }, (results: any, status: any) => {
          if (status === 'OK' && results) resolve(results);
          else reject(status);
        });
      });

      const location = result[0].geometry.location;
      setLat(location.lat().toFixed(6));
      setLng(location.lng().toFixed(6));
      setActiveTab('coords');
    } catch (err) {
      setError('لم نتمكن من العثور على العنوان.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lat || !lng || !price || !description || images.length === 0) {
      setError('يرجى إكمال الحقول ورفع صورة واحدة على الأقل');
      return;
    }

    const newProperty: Property = {
      id: Math.random().toString(36).substr(2, 9),
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      address: address || `موقع مخصص (${lat}, ${lng})`,
      price,
      status,
      description,
      images,
      createdAt: Date.now(),
    };

    onAddProperty(newProperty);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white w-full max-w-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 border border-white/20 my-8">
        
        {/* Header */}
        <div className="p-6 bg-emerald-600 text-white flex justify-between items-center relative">
          <button onClick={onClose} className="hover:bg-black/10 p-2 rounded-full transition-colors absolute left-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
          <h2 className="text-xl font-bold w-full text-center">إضافة عقار جديد</h2>
        </div>

        <div className="p-8">
          {/* Tabs */}
          <div className="flex bg-gray-100 p-1 rounded-2xl mb-6">
            <button className={`flex-1 py-3 rounded-xl font-bold transition-all text-sm ${activeTab === 'address' ? 'bg-white shadow-md text-emerald-600' : 'text-gray-400'}`} onClick={() => setActiveTab('address')}>بحث بالعنوان</button>
            <button className={`flex-1 py-3 rounded-xl font-bold transition-all text-sm ${activeTab === 'coords' ? 'bg-white shadow-md text-emerald-600' : 'text-gray-400'}`} onClick={() => setActiveTab('coords')}>الإحداثيات</button>
          </div>

          {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-xs font-bold text-center border border-red-100">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {activeTab === 'address' ? (
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 block px-1 text-right">العنوان بالتفصيل</label>
                <div className="flex gap-2">
                  <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} className="flex-1 border border-gray-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none text-black font-bold text-right placeholder:text-gray-300" placeholder="مثلاً: التجمع الخامس" />
                  <button type="button" onClick={handleSearchAddress} className="bg-emerald-600 text-white px-5 rounded-2xl font-bold">{loading ? '...' : 'تحديد'}</button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 block px-1 text-center">Latitude</label>
                  <input type="number" step="any" value={lat} onChange={(e) => setLat(e.target.value)} placeholder="مثلاً: 30.0444" className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-center text-black font-bold focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-gray-300" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 block px-1 text-center">Longitude</label>
                  <input type="number" step="any" value={lng} onChange={(e) => setLng(e.target.value)} placeholder="مثلاً: 31.2357" className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-center text-black font-bold focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-gray-300" />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 block px-1 text-right">الحالة</label>
                <select value={status} onChange={(e) => setStatus(e.target.value as PropertyStatus)} className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-black font-bold focus:ring-2 focus:ring-emerald-500 outline-none appearance-none text-right">
                  <option value={PropertyStatus.RENTAL}>ايجار (أزرق)</option>
                  <option value={PropertyStatus.SOLD}>للبيع (أحمر)</option>
                  <option value={PropertyStatus.SUCCESS}>تم البيع (أخضر)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 block px-1 text-right">السعر</label>
                <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="مثلاً: 20,000 ج.م" className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-black font-bold focus:ring-2 focus:ring-emerald-500 outline-none text-right placeholder:text-gray-300" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 block px-1 text-right">وصف مختصر</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-black font-bold focus:ring-2 focus:ring-emerald-500 outline-none text-right placeholder:text-gray-300 resize-none" placeholder="تفاصيل العقار..." />
            </div>

            {/* Multiple Image Upload */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 block px-1 text-right">صور العقار (يمكنك اختيار أكثر من صورة)</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {images.map((img, idx) => (
                  <div key={idx} className="relative w-16 h-16 rounded-xl overflow-hidden group border border-gray-200">
                    <img src={img} className="w-full h-full object-cover" />
                    <button type="button" onClick={() => removeImage(idx)} className="absolute inset-0 bg-red-500/80 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                  </div>
                ))}
                <label className="w-16 h-16 border-2 border-dashed border-emerald-500/30 rounded-xl flex items-center justify-center cursor-pointer hover:bg-emerald-50 transition-colors text-emerald-600">
                  <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                </label>
              </div>
            </div>

            <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-xl hover:bg-emerald-700 transition-all text-lg active:scale-95">حفظ العقار ونشره</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
