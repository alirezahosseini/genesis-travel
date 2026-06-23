import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const bagRef = useRef<SVGSVGElement>(null);
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (!bagRef.current) return;

    const ctx = gsap.context(() => {
      // Initial bag animation
      gsap.fromTo(
        '.loader-bag',
        { scale: 0.5, rotation: -15, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' }
      );

      // Continuous bag bounce
      gsap.to('.loader-bag', {
        y: -20,
        duration: 0.6,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: 3,
      });

      // Bag sway
      gsap.to('.loader-bag', {
        rotation: 5,
        duration: 0.4,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: 5,
        delay: 0.2,
      });

      // Items popping into bag
      gsap.fromTo(
        '.loader-item',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.15,
          ease: 'back.out(2)',
          delay: 0.5,
        }
      );

      gsap.to('.loader-item', {
        y: 40,
        opacity: 0,
        duration: 0.4,
        stagger: 0.15,
        ease: 'power2.in',
        delay: 1.2,
      });
    }, bagRef);

    // Progress counter
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 45);

    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onComplete, 800);
    }, 2800);

    return () => {
      ctx.revert();
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900"
        >
          {/* Background particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1 w-1 rounded-full bg-white/20"
                initial={{
                  x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                  y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                }}
                animate={{
                  y: [null, -100],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          <div className="relative flex flex-col items-center">
            {/* Shopping Bag SVG */}
            <svg
              ref={bagRef}
              viewBox="0 0 200 200"
              className="loader-bag h-40 w-40 md:h-56 md:w-56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Bag shadow */}
              <ellipse cx="100" cy="175" rx="55" ry="10" fill="rgba(0,0,0,0.3)" />
              
              {/* Bag handle */}
              <path
                d="M70 65 C70 35, 130 35, 130 65"
                stroke="url(#handleGradient)"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
              />
              
              {/* Bag body */}
              <path
                d="M45 65 L155 65 L145 165 C145 172, 139 178, 131 178 L69 178 C61 178, 55 172, 55 165 L45 65 Z"
                fill="url(#bagGradient)"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1"
              />
              
              {/* Bag shine */}
              <path
                d="M60 75 L70 155 L85 155 L75 75 Z"
                fill="rgba(255,255,255,0.15)"
              />
              
              {/* Items in bag */}
              <g className="loader-item" style={{ transformOrigin: '100px 60px' }}>
                <circle cx="85" cy="55" r="12" fill="#f59e0b" />
                <circle cx="85" cy="55" r="8" fill="#fbbf24" />
              </g>
              <g className="loader-item" style={{ transformOrigin: '100px 60px' }}>
                <rect x="105" y="42" width="20" height="20" rx="4" fill="#3b82f6" />
                <rect x="110" y="47" width="10" height="10" rx="2" fill="#60a5fa" />
              </g>
              <g className="loader-item" style={{ transformOrigin: '100px 60px' }}>
                <path d="M125 55 L135 45 L145 55 L135 65 Z" fill="#ef4444" />
                <path d="M130 55 L135 50 L140 55 L135 60 Z" fill="#f87171" />
              </g>
              
              {/* Genesis logo on bag */}
              <text
                x="100"
                y="125"
                textAnchor="middle"
                fill="white"
                fontSize="16"
                fontWeight="bold"
                fontFamily="system-ui"
              >
                Genesis
              </text>
              
              <defs>
                <linearGradient id="bagGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="50%" stopColor="#1d4ed8" />
                  <stop offset="100%" stopColor="#1e3a8a" />
                </linearGradient>
                <linearGradient id="handleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
              </defs>
            </svg>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-6 text-2xl font-bold text-white md:text-3xl"
            >
              Genesis
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-2 text-sm text-blue-200"
            >
              Packing your adventure...
            </motion.p>
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-16 w-64 md:w-80">
            <div className="mb-2 flex justify-between text-xs text-blue-200">
              <span>Loading</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-blue-400 to-white"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
