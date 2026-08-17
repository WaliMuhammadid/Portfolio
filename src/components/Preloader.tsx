'use client';

import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let currentProgress = 0;
    
    // Simulate loading progress
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 10) + 1;
      
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Outro animation
        gsap.to(textRef.current, {
          y: -50,
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
          delay: 0.2
        });
        
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1,
          ease: "expo.inOut",
          delay: 0.5,
          onComplete: () => {
            if (containerRef.current) {
              containerRef.current.style.display = 'none';
            }
          }
        });
      }
      
      setProgress(currentProgress);
    }, 50);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0a0a0a] text-[#f5f5f5]"
    >
      <div ref={textRef} className="text-[10vw] font-bold" style={{ fontFamily: 'var(--font-syncopate), sans-serif' }}>
        {progress}%
      </div>
    </div>
  );
}
