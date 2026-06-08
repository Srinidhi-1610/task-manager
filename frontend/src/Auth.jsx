import React, { useState } from 'react';
import axios from 'axios';

function Auth({ setToken }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const endpoint = isLogin ? 'login' : 'register';
    const url = `http://localhost:5000/api/auth/${endpoint}`;
    const payload = isLogin ? { email, password } : { name, email, password };

    try {
      const response = await axios.post(url, payload);
      if (isLogin) {
        const token = response.data.token;
        setToken(token);
        localStorage.setItem('token', token);
      } else {
        setMessage('Registration Success! Switching to Login...');
        setTimeout(() => setIsLogin(true), 2000);
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Something went wrong!');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8 transform transition-all duration-300 hover:shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            {isLogin ? 'Welcome Back!' : 'Create Account'}
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            {isLogin ? 'Access your personal dashboard seamlessly' : 'Get started with AVquints Task Manager'}
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Full Name</label>
              <input 
                type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-gray-900 placeholder-gray-400"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Email Address</label>
            <input 
              type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-gray-900 placeholder-gray-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Password</label>
            <input 
              type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-gray-900 placeholder-gray-400"
            />
          </div>

          <button type="submit" className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-medium rounded-xl shadow-lg shadow-indigo-100 transition-all duration-200 text-center cursor-pointer mt-2">
            {isLogin ? 'Sign In' : 'Register Now'}
          </button>
        </form>

        {message && (
          <div className={`mt-5 p-3 rounded-xl text-sm font-medium text-center ${message.includes('Success') ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
            {message}
          </div>
        )}

        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          <p className="text-sm text-gray-600">
            {isLogin ? "Don't have an account? " : "Already registered? "}
            <span onClick={() => setIsLogin(!isLogin)} className="text-indigo-600 font-semibold cursor-pointer hover:underline ml-1">
              {isLogin ? 'Create one here' : 'Sign in instead'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Auth;