import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLocationDot,
  faCalendar,
  faUser,
  faMagnifyingGlass,
} from '@fortawesome/free-solid-svg-icons';

export default function HeroSection() {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    destination: 'Italy, Roma',
    checkIn: '2024-12-03',
    checkOut: '2024-12-08',
    guests: '1 Room, 2 Guest',
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('destination', searchData.destination);
    params.set('checkIn', searchData.checkIn);
    params.set('checkOut', searchData.checkOut);
    params.set('guests', searchData.guests);
    navigate(`/travel?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background mountain/sunset image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-white" />
      </div>

      {/* Clouds */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 0.9 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="animate-float absolute -left-20 top-1/4 w-96 opacity-90 md:w-[500px]"
        >
          <svg viewBox="0 0 200 100" fill="white" className="drop-shadow-lg">
            <path d="M20,60 Q30,40 50,45 Q60,20 90,25 Q110,10 140,25 Q160,20 175,40 Q190,45 185,65 Q180,85 150,80 L40,80 Q10,80 20,60 Z" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 0.8 }}
          transition={{ duration: 1.8, ease: 'easeOut', delay: 0.2 }}
          className="animate-float-reverse absolute -right-10 top-1/3 w-80 opacity-80 md:w-[450px]"
        >
          <svg viewBox="0 0 200 100" fill="white" className="drop-shadow-lg">
            <path d="M30,55 Q40,35 65,40 Q75,15 105,20 Q125,5 155,20 Q175,15 188,35 Q195,40 190,60 Q185,80 155,75 L45,75 Q15,75 30,55 Z" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 0.7 }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.4 }}
          className="animate-float absolute bottom-32 left-1/4 w-64 opacity-70 md:w-96"
        >
          <svg viewBox="0 0 200 100" fill="white" className="drop-shadow-lg">
            <path d="M25,58 Q35,38 60,43 Q70,18 100,23 Q120,8 150,23 Q170,18 183,38 Q190,43 185,63 Q180,83 150,78 L40,78 Q10,78 25,58 Z" />
          </svg>
        </motion.div>
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pt-24 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-4"
        >
          <h2 className="text-2xl font-medium text-white/90 sm:text-3xl md:text-4xl">
            Wanderlust Awaits
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative"
        >
          <h1 className="gradient-text text-7xl font-bold tracking-tighter sm:text-8xl md:text-9xl lg:text-[160px]">
            Genesis
          </h1>
        </motion.div>

        {/* Airplane */}
        <motion.div
          initial={{ x: -300, y: 50, opacity: 0, rotate: -5 }}
          animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          transition={{ duration: 1.4, delay: 0.7, ease: 'easeOut' }}
          className="animate-plane relative z-20 -mt-4 w-full max-w-3xl px-4 sm:-mt-8 md:-mt-12"
        >
          <svg viewBox="0 0 800 250" fill="none" className="w-full drop-shadow-2xl">
            {/* Plane shadow */}
            <ellipse cx="400" cy="210" rx="220" ry="15" fill="rgba(0,0,0,0.15)" />
            
            {/* Fuselage */}
            <path
              d="M120,130 C120,100 160,80 250,80 L580,80 C680,80 740,110 740,135 C740,160 680,185 580,185 L250,185 C160,185 120,165 120,130 Z"
              fill="url(#planeGradient)"
            />
            
            {/* Cockpit windows */}
            <path d="M680,95 L720,105 L715,120 L675,110 Z" fill="#1e293b" />
            <path d="M645,98 L670,105 L668,118 L643,110 Z" fill="#1e293b" />
            
            {/* Passenger windows */}
            {[...Array(14)].map((_, i) => (
              <rect
                key={i}
                x={280 + i * 25}
                y="105"
                width="12"
                height="18"
                rx="6"
                fill="#1e293b"
              />
            ))}
            
            {/* Door */}
            <rect x="230" y="95" width="25" height="70" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <rect x="235" y="100" width="15" height="25" rx="2" fill="#f8fafc" />
            
            {/* Rear door */}
            <rect x="620" y="95" width="22" height="65" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            
            {/* Wings */}
            <path
              d="M380,140 L280,210 L340,210 L420,150 Z"
              fill="url(#wingGradient)"
            />
            <path
              d="M440,145 L520,205 L460,205 L400,150 Z"
              fill="url(#wingGradient)"
            />
            
            {/* Tail */}
            <path
              d="M140,95 L190,20 L240,20 L210,90 Z"
              fill="url(#tailGradient)"
            />
            
            {/* Engine */}
            <ellipse cx="320" cy="175" rx="45" ry="18" fill="#64748b" />
            <ellipse cx="320" cy="175" rx="35" ry="12" fill="#475569" />
            <ellipse cx="320" cy="175" rx="25" ry="8" fill="#334155" />
            
            <ellipse cx="520" cy="170" rx="42" ry="16" fill="#64748b" />
            <ellipse cx="520" cy="170" rx="32" ry="10" fill="#475569" />
            <ellipse cx="520" cy="170" rx="22" ry="6" fill="#334155" />
            
            {/* Landing gear */}
            <line x1="230" y1="165" x2="230" y2="205" stroke="#475569" strokeWidth="4" />
            <circle cx="230" cy="208" r="8" fill="#1e293b" />
            <line x1="620" y1="160" x2="620" y2="200" stroke="#475569" strokeWidth="4" />
            <circle cx="620" cy="203" r="7" fill="#1e293b" />
            
            {/* Highlight */}
            <path
              d="M150,110 Q200,95 300,95 L600,95 Q650,95 680,110"
              stroke="white"
              strokeWidth="3"
              strokeOpacity="0.3"
              fill="none"
            />
            
            <defs>
              <linearGradient id="planeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#f1f5f9" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
              <linearGradient id="wingGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
              <linearGradient id="tailGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Search bar */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          onSubmit={handleSearch}
          className="mt-8 w-full max-w-5xl"
        >
          <div className="glass flex flex-col items-center gap-3 rounded-3xl border border-white/40 p-3 shadow-2xl sm:flex-row sm:rounded-full">
            <div className="flex w-full items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 sm:flex-1">
              <FontAwesomeIcon icon={faLocationDot} className="text-slate-400" />
              <input
                type="text"
                value={searchData.destination}
                onChange={(e) =>
                  setSearchData({ ...searchData, destination: e.target.value })
                }
                className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                placeholder="Where to?"
              />
            </div>

            <div className="flex w-full items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 sm:flex-1">
              <FontAwesomeIcon icon={faCalendar} className="text-slate-400" />
              <input
                type="date"
                value={searchData.checkIn}
                onChange={(e) =>
                  setSearchData({ ...searchData, checkIn: e.target.value })
                }
                className="w-full bg-transparent text-sm text-slate-800 outline-none"
              />
            </div>

            <div className="hidden w-full items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 md:flex md:flex-1">
              <FontAwesomeIcon icon={faCalendar} className="text-slate-400" />
              <input
                type="date"
                value={searchData.checkOut}
                onChange={(e) =>
                  setSearchData({ ...searchData, checkOut: e.target.value })
                }
                className="w-full bg-transparent text-sm text-slate-800 outline-none"
              />
            </div>

            <div className="flex w-full items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 sm:flex-1">
              <FontAwesomeIcon icon={faUser} className="text-slate-400" />
              <select
                value={searchData.guests}
                onChange={(e) =>
                  setSearchData({ ...searchData, guests: e.target.value })
                }
                className="w-full bg-transparent text-sm text-slate-800 outline-none"
              >
                <option>1 Room, 1 Guest</option>
                <option>1 Room, 2 Guest</option>
                <option>1 Room, 3 Guest</option>
                <option>2 Room, 4 Guest</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn-primary flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white shadow-lg sm:w-auto"
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} className="h-4 w-4" />
              Search...
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
