import React from 'react';
import { ArrowLeft, MapPin, Compass, Navigation, ExternalLink, Info } from 'lucide-react';
import { ActiveScreen } from '../types';

interface DirectionsScreenProps {
  onNavigate: (screen: ActiveScreen) => void;
}

export default function DirectionsScreen({ onNavigate }: DirectionsScreenProps) {
  
  const handleOpenGoogleMaps = () => {
    // Standard secure external opening
    const address = 'Sewall Highway, Coventry, CV6 7JD';
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  return (
    <div className="flex-1 overflow-y-auto pb-6 no-scrollbar bg-[#131313] flex flex-col justify-between">
      
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#131313]/90 backdrop-blur-md border-b border-[#e2c399]/10 h-16 flex items-center px-5 justify-between select-none">
        <button 
          onClick={() => onNavigate('dashboard')}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[#201f1f] hover:bg-[#2a2a2a] active:scale-95 transition-all text-[#e2c399] border border-[#e2c399]/10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="font-display text-base font-bold text-[#e5e2e1]">Studio Location</h1>
        <div className="w-10" /> {/* Spacer */}
      </header>

      {/* Main Body */}
      <div className="px-5 mt-6 space-y-5 flex-1">
        
        {/* Mock Map Vector Graphic Card */}
        <div className="h-[280px] w-full rounded-2xl bg-[#0e0e0e] border border-[#e2c399]/15 relative overflow-hidden flex flex-col items-center justify-center select-none shadow-inner">
          
          {/* Gridded Map Pattern Background */}
          <div className="absolute inset-0 opacity-[0.08]" 
               style={{ 
                 backgroundImage: 'radial-gradient(circle, #e2c399 1.5px, transparent 1.5px)', 
                 backgroundSize: '24px 24px' 
               }} 
          />

          {/* SVG Dark Map Line Art Drawing */}
          <svg className="absolute inset-0 w-full h-full text-zinc-800/40" xmlns="http://www.w3.org/2000/svg">
            {/* Street Line 1 */}
            <path d="M-10,120 L410,140" stroke="currentColor" strokeWidth="6" fill="none" />
            <text x="20" y="110" fill="#998f83" className="text-[9px] uppercase tracking-widest font-sans opacity-40">Ansty Road</text>

            {/* Street Line 2 */}
            <path d="M150,-10 L160,310" stroke="currentColor" strokeWidth="8" fill="none" />
            
            {/* Sewall Highway (Active path) */}
            <path d="M155,130 L360,280" stroke="#e2c399" strokeWidth="10" className="opacity-15" fill="none" />
            <path d="M155,130 L360,280" stroke="#e2c399" strokeWidth="3" strokeDasharray="6,4" fill="none" />
            <text x="210" y="220" fill="#e2c399" className="text-[10px] font-bold uppercase tracking-widest font-sans rotate-[26deg]">Sewall Highway</text>

            {/* Minor streets */}
            <path d="M50,40 L350,70" stroke="currentColor" strokeWidth="4" fill="none" />
            <path d="M260,20 L270,180" stroke="currentColor" strokeWidth="4" fill="none" />
            
            {/* Simulated route overlay */}
            <path d="M30,123 L157,130 L280,220" stroke="#fedeb2" strokeWidth="4" fill="none" className="opacity-80" />
          </svg>

          {/* Golden Beacon Salon Location Pin */}
          <div className="absolute top-[190px] left-[240px] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
            {/* Pulsing Aura Circle */}
            <div className="absolute w-12 h-12 bg-[#e2c399]/20 rounded-full animate-ping opacity-75" />
            
            <div className="w-10 h-10 bg-[#e2c399] rounded-full flex items-center justify-center text-[#402d0f] shadow-lg border-2 border-[#131313]">
              <MapPin className="w-5 h-5 fill-current" />
            </div>
            
            <div className="mt-1.5 px-3 py-1 rounded-md bg-[#131313] border border-[#e2c399] shadow-md">
              <span className="font-display text-[9px] font-bold text-[#e2c399] tracking-wider uppercase">AV LASHES</span>
            </div>
          </div>

          {/* Compass Rose Ornament */}
          <div className="absolute bottom-4 right-4 text-[#e2c399]/40 flex items-center gap-1">
            <Compass className="w-5 h-5 animate-spin-slow" />
            <span className="font-sans text-[8px] uppercase tracking-widest font-bold">N 52° 24'</span>
          </div>
        </div>

        {/* Studio Location Card */}
        <section className="bg-[#1c1b1b] rounded-2xl p-5 border border-[#e2c399]/15 shadow-md space-y-4">
          <div className="space-y-1">
            <span className="font-sans text-[9px] font-black text-[#e2c399] tracking-widest uppercase">The Sanctuary</span>
            <h2 className="font-display text-lg font-bold text-white">Sewall Highway Studio</h2>
            <p className="text-xs text-[#d1c5b8] font-sans">Sewall Highway, Coventry, CV6 7JD</p>
          </div>

          <div className="border-t border-[#e2c399]/10 pt-4 space-y-3 text-xs text-[#d1c5b8]">
            <p className="flex items-start gap-2.5">
              <Navigation className="w-4 h-4 text-[#e2c399] shrink-0 mt-0.5" />
              <span>
                Located inside the exclusive beauty terrace. Approximate travel time: <span className="text-white font-bold">7 minutes drive</span> from Coventry City Centre (A444 route).
              </span>
            </p>
            
            <p className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#e2c399] shrink-0 mt-0.5" />
              <span>
                <span className="text-white font-bold">Parking Information:</span> Complimentary private off-street parking is available directly in front of the studio suite entrance.
              </span>
            </p>
          </div>
        </section>

      </div>

      {/* Footer CTAs */}
      <div className="px-5 py-4 bg-[#131313] border-t border-[#e2c399]/10 space-y-3">
        <button 
          onClick={handleOpenGoogleMaps}
          className="w-full h-12 border border-[#e2c399] text-[#e2c399] rounded-full font-sans text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-[#e2c399]/5 active:scale-95 transition-all cursor-pointer"
        >
          Open in Google Maps
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
        
        <button 
          onClick={() => onNavigate('dashboard')}
          className="w-full h-12 bg-[#e2c399] text-[#402d0f] rounded-full font-sans text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-[#fedeb2] active:scale-95 transition-all shadow-lg cursor-pointer"
        >
          Back to Dashboard
        </button>
      </div>

    </div>
  );
}
