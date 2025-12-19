
import React from 'react';

interface HeaderProps {
  isAdmin: boolean;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ isAdmin, onLoginClick, onLogoutClick }) => {
  return (
    <header className="bg-white shadow-sm h-16 flex items-center justify-between px-4 md:px-8 sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="bg-emerald-600 text-white p-2 rounded-lg font-bold text-xl">د</div>
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">دليلك</h1>
      </div>
      
      <div>
        {isAdmin ? (
          <div className="flex items-center gap-4">
            <span className="text-emerald-600 font-semibold hidden md:inline">لوحة التحكم (أدمن)</span>
            <button 
              onClick={onLogoutClick}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full transition-colors text-sm font-medium"
            >
              خروج
            </button>
          </div>
        ) : (
          <button 
            onClick={onLoginClick}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-full transition-all shadow-sm hover:shadow-md text-sm font-semibold"
          >
            تسجيل دخول
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
