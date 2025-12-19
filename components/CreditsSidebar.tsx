import React, { useState } from 'react';

const TEAM_MEMBERS = [
    "محمد حسين",
    "محمد مصطفي",
    "يوسف شعبان",
    "محمد علاء",
    "يوسف عماد",
    "محمد صابر",
    "انسام محمود",
    "جني محمد",
    "علياء احمد",
    "ريتاج اسلام"
];

const CreditsSidebar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed left-0 top-1/2 -translate-y-1/2 z-50 bg-emerald-600 border border-emerald-500 text-white p-2 rounded-r-xl shadow-lg transition-all duration-300 hover:bg-emerald-700 group ${isOpen ? 'translate-x-64' : 'translate-x-0'
                    }`}
                title="فريق العمل"
            >
                <div className="flex flex-col items-center gap-1">
                    {/* Animated Arrow */}
                    <svg
                        className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <span className="text-[10px] font-bold rotate-90 mt-2 tracking-widest uppercase opacity-70 group-hover:opacity-100">
                        Team
                    </span>
                </div>
            </button>

            {/* Sidebar Content */}
            <div
                className={`fixed inset-y-0 left-0 z-[100] w-64 bg-gray-900/95 backdrop-blur-xl border-r border-white/10 shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full p-6">
                    {/* Header */}
                    <div className="mb-8 text-center border-b border-white/10 pb-4">
                        <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                            Powered By
                        </h2>
                        <p className="text-gray-400 text-xs mt-1">Our Amazing Team</p>
                    </div>

                    {/* Names List */}
                    <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
                        {TEAM_MEMBERS.map((name, index) => (
                            <div
                                key={index}
                                className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-emerald-500/30 transition-all duration-200 cursor-default hover:translate-x-1"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center text-xs font-bold text-white shadow-lg">
                                    {name.charAt(0)}
                                </div>
                                <span className="text-gray-200 text-sm font-medium group-hover:text-white transition-colors">
                                    {name}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="mt-6 pt-4 border-t border-white/10 text-center">
                        <p className="text-xs text-gray-500 font-mono">
                            Dalilak © 2025
                        </p>
                    </div>
                </div>
            </div>

            {/* Overlay (Optional - clicks outside to close) */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/20 backdrop-blur-[1px]"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
};

export default CreditsSidebar;
