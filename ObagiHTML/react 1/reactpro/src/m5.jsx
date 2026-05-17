import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Outlet, Link } from 'react-router-dom';
import { Sun, Moon, Github } from 'lucide-react';

// --- Theme Wrapper ---
const AppLayout = ({ darkMode, setDarkMode }) => (
  <div className={darkMode ? 'dark' : ''}>
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
      <nav className="p-4 flex justify-end">
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full bg-white dark:bg-slate-800 shadow-md"
        >
          {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
        </button>
      </nav>
      <Outlet />
    </div>
  </div>
);

// --- Login Component ---
const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate('/dashboard/welcome');
    }
  };

  return (
    <div className="flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl p-8 transition-all">
        <div className="flex items-center gap-2 mb-6 text-blue-600 font-bold">
          <div className="w-6 h-6 bg-blue-600 rounded-sm rotate-45" />
          <span>Starwork</span>
        </div>
        
        <h1 className="text-3xl font-bold mb-8">Sign in</h1>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1.5 opacity-70">Email</label>
            <input 
              type="email" 
              placeholder="you@email.com"
              required
              className="w-full px-4 py-3 rounded-lg border dark:bg-slate-800 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1.5 opacity-70">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-lg border dark:bg-slate-800 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 text-sm">
            <input type="checkbox" id="remember" className="rounded border-slate-300" />
            <label htmlFor="remember" className="opacity-70">Remember me</label>
          </div>

          <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98]">
            Sign in
          </button>
        </form>

        <div className="mt-4 text-center">
          <button className="text-sm text-blue-500 hover:underline">Forgot your password?</button>
        </div>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-200 dark:border-slate-800"></span></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-white dark:bg-slate-900 px-2 opacity-50">or</span></div>
        </div>

        <div className="space-y-3">
          <button className="w-full py-2.5 px-4 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-4 h-4" alt="G" />
            <span className="text-sm font-medium">Sign in with Google</span>
          </button>
          <button className="w-full py-2.5 px-4 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <img src="https://www.svgrepo.com/show/448234/facebook.svg" className="w-4 h-4" alt="F" />
            <span className="text-sm font-medium">Sign in with Facebook</span>
          </button>
        </div>

        <p className="mt-8 text-center text-sm opacity-70">
          Don't have an account? <Link to="/signup" className="text-blue-500 font-semibold hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

// --- Nested Welcome Route ---
const Welcome = () => (
  <div className="flex flex-col items-center justify-center h-full animate-in fade-in zoom-in duration-500">
    <h1 className="text-4xl font-bold mb-4">Welcome back! 👋</h1>
    <p className="text-lg opacity-70">You have successfully signed into Starwork.</p>
    <Link to="/" className="mt-6 text-blue-500 hover:underline text-sm">Sign out</Link>
  </div>
);

// --- Main App ---
export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout darkMode={darkMode} setDarkMode={setDarkMode} />}>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<div className="text-center mt-20">Sign Up Page Placeholder</div>} />
          <Route path="/dashboard" element={<div className="p-10"><Outlet /></div>}>
            <Route path="welcome" element={<Welcome />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}