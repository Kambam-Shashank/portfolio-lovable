
import React, { useEffect, useState } from 'react';

const ParallaxBackground = () => {
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationProgress(prev => (prev + 0.5) % 100);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Self-drawing SVG paths */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="drawGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6c5ce7" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#fd79a8" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="drawGradient2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fd79a8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#6c5ce7" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Animated circuit-like lines */}
        <path
          d="M0,200 Q200,150 400,200 T800,180 L1200,160 Q1400,140 1600,180 L1920,200"
          fill="none"
          stroke="url(#drawGradient1)"
          strokeWidth="2"
          strokeDasharray="2000"
          strokeDashoffset="2000"
          className="animate-[draw_8s_ease-in-out_infinite]"
        />
        
        <path
          d="M0,400 C300,350 500,450 800,400 S1200,350 1920,400"
          fill="none"
          stroke="url(#drawGradient2)"
          strokeWidth="1.5"
          strokeDasharray="2000"
          strokeDashoffset="2000"
          className="animate-[draw_10s_ease-in-out_infinite_2s]"
        />

        <path
          d="M200,600 Q400,550 600,600 T1000,580 L1400,560 Q1600,540 1800,580"
          fill="none"
          stroke="url(#drawGradient1)"
          strokeWidth="1"
          strokeDasharray="1500"
          strokeDashoffset="1500"
          className="animate-[draw_12s_ease-in-out_infinite_4s]"
        />

        {/* Self-drawing geometric shapes */}
        <circle
          cx="300"
          cy="300"
          r="50"
          fill="none"
          stroke="#6c5ce7"
          strokeWidth="2"
          strokeOpacity="0.4"
          strokeDasharray="314"
          strokeDashoffset="314"
          className="animate-[draw_6s_ease-in-out_infinite_1s]"
        />

        <rect
          x="800"
          y="250"
          width="100"
          height="100"
          fill="none"
          stroke="#fd79a8"
          strokeWidth="2"
          strokeOpacity="0.4"
          strokeDasharray="400"
          strokeDashoffset="400"
          className="animate-[draw_8s_ease-in-out_infinite_3s]"
        />

        <polygon
          points="1400,300 1450,250 1500,300 1450,350"
          fill="none"
          stroke="#6c5ce7"
          strokeWidth="1.5"
          strokeOpacity="0.5"
          strokeDasharray="200"
          strokeDashoffset="200"
          className="animate-[draw_7s_ease-in-out_infinite_2s]"
        />

        {/* Connecting nodes */}
        <circle cx="400" cy="200" r="3" fill="#6c5ce7" opacity="0.7" className="animate-pulse" />
        <circle cx="800" cy="180" r="3" fill="#fd79a8" opacity="0.7" className="animate-pulse animation-delay-1000" />
        <circle cx="1200" cy="160" r="3" fill="#6c5ce7" opacity="0.7" className="animate-pulse animation-delay-2000" />
        
        <circle cx="600" cy="600" r="2" fill="#fd79a8" opacity="0.6" className="animate-pulse animation-delay-1500" />
        <circle cx="1000" cy="580" r="2" fill="#6c5ce7" opacity="0.6" className="animate-pulse animation-delay-3000" />

        {/* Grid lines that draw themselves */}
        <line
          x1="0"
          y1="800"
          x2="1920"
          y2="800"
          stroke="#6c5ce7"
          strokeWidth="0.5"
          strokeOpacity="0.2"
          strokeDasharray="1920"
          strokeDashoffset="1920"
          className="animate-[draw_15s_linear_infinite]"
        />

        <line
          x1="960"
          y1="0"
          x2="960"
          y2="1080"
          stroke="#fd79a8"
          strokeWidth="0.5"
          strokeOpacity="0.2"
          strokeDasharray="1080"
          strokeDashoffset="1080"
          className="animate-[draw_12s_linear_infinite_3s]"
        />
      </svg>

      {/* Animated floating particles that appear after drawing */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-electric-purple rounded-full animate-float opacity-60 animate-[fadeIn_2s_ease-in_8s_both]"></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-neon-pink rounded-full animate-float opacity-40 animation-delay-1000 animate-[fadeIn_2s_ease-in_10s_both]"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-electric-purple rounded-full animate-float opacity-50 animation-delay-2000 animate-[fadeIn_2s_ease-in_12s_both]"></div>
        <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-neon-pink rounded-full animate-float opacity-30 animation-delay-3000 animate-[fadeIn_2s_ease-in_14s_both]"></div>
      </div>

      {/* Progressive glow orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-72 left-1/5 w-24 h-24 bg-gradient-radial from-electric-purple/15 to-transparent rounded-full animate-[breathe_4s_ease-in-out_infinite,fadeIn_3s_ease-in_6s_both]"></div>
        <div className="absolute bottom-96 right-1/4 w-20 h-20 bg-gradient-radial from-neon-pink/15 to-transparent rounded-full animate-[breathe_4s_ease-in-out_infinite_2s,fadeIn_3s_ease-in_8s_both]"></div>
        <div className="absolute top-1/4 right-1/5 w-28 h-28 bg-gradient-radial from-electric-purple/10 to-transparent rounded-full animate-[breathe_4s_ease-in-out_infinite_1s,fadeIn_3s_ease-in_10s_both]"></div>
      </div>
    </div>
  );
};

export default ParallaxBackground;
