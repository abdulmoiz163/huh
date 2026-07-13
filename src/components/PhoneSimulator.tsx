import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal, Smartphone } from 'lucide-react';

interface PhoneSimulatorProps {
  children: React.ReactNode;
}

export default function PhoneSimulator({ children }: PhoneSimulatorProps) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setTime(`${hours}:${minutes} ${ampm}`);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-screen bg-[#121212] font-sans antialiased">
      {/* Outer Phone Bezel Wrapper */}
      <div className="relative w-[390px] h-[844px] rounded-[55px] bg-[#221f1e] border-[12px] border-[#383331] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden ring-4 ring-[#1c1918] ring-offset-4 ring-offset-[#0f0e0d]">
        
        {/* Physical Ear Piece Speaker */}
        <div className="absolute top-[18px] left-1/2 -translate-x-1/2 w-[60px] h-[4px] bg-[#1a1817] rounded-full z-[100]" />

        {/* Dynamic Island / Notch */}
        <div className="absolute top-[12px] left-1/2 -translate-x-1/2 w-[110px] h-[30px] bg-black rounded-full z-[90] flex items-center justify-end px-3">
          {/* Mock Camera Lens Reflect */}
          <div className="w-2.5 h-2.5 rounded-full bg-[#080d1a] border border-[#16223d]" />
        </div>

        {/* Status Bar */}
        <div className="h-[44px] px-6 pt-3 flex justify-between items-center bg-[#131313] text-xs text-[#e5e2e1] select-none z-[80] font-medium">
          {/* Clock */}
          <div className="w-[80px] font-semibold text-left">
            {time || '11:30 AM'}
          </div>
          
          {/* Status Icons */}
          <div className="flex items-center gap-1.5 w-[80px] justify-end">
            <Signal className="w-3.5 h-3.5 stroke-[2.5]" />
            <Wifi className="w-3.5 h-3.5 stroke-[2.5]" />
            <div className="flex items-center gap-0.5">
              <span className="text-[10px] font-bold mr-0.5">100%</span>
              <Battery className="w-4 h-4 stroke-[2]" />
            </div>
          </div>
        </div>

        {/* Screen Content Container */}
        <div className="flex-1 w-full bg-[#131313] relative flex flex-col overflow-hidden">
          {children}
        </div>

        {/* Home Indicator Bar */}
        <div className="h-[20px] bg-[#131313] w-full flex items-center justify-center select-none z-[80]">
          <div className="w-[120px] h-[4.5px] bg-white/20 rounded-full" />
        </div>
      </div>
    </div>
  );
}
