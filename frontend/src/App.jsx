import React, { useState } from 'react';
import Auth from './Auth';
import Tasks from './Tasks';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('token');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 antialiased selection:bg-indigo-500 selection:text-white">
      {/* Premium Header */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm transition-all">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🚀</span>
            <h1 className="text-xl font-black bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tight">
              AVQuint Core
            </h1>
          </div>
          
          {token && (
            <button onClick={handleLogout} className="px-4 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-sm rounded-xl border border-rose-100 transition-all active:scale-95 cursor-pointer">
              Logout System
            </button>
          )}
        </div>
      </nav>

      {/* Main Core Body */}
      <main className="animate-fade-in">
        {!token ? <Auth setToken={setToken} /> : <Tasks token={token} />}
      </main>
    </div>
  );
}

export default App;