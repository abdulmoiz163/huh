import React from 'react';
import { BadgeCheck, Calendar, MapPin, Sparkles, Receipt, CheckCircle, Home } from 'lucide-react';
import { Service, ActiveScreen } from '../types';

interface SuccessScreenProps {
  service: Service;
  date: string;
  time: string;
  onNavigate: (screen: ActiveScreen) => void;
}

export default function SuccessScreen({ service, date, time, onNavigate }: SuccessScreenProps) {
  // Calculate deposit (~20%) and remaining balance
  const calculateFees = (price: number) => {
    if (price >= 90) return { deposit: 20, balance: price - 20 };
    if (price >= 70) return { deposit: 15, balance: price - 15 };
    if (price >= 50) return { deposit: 10, balance: price - 10 };
    return { deposit: 5, balance: price - 5 };
  };

  const { deposit, balance } = calculateFees(service.price);

  return (
    <div className="flex-1 overflow-y-auto pb-8 no-scrollbar bg-[#131313] flex flex-col justify-between">
      
      {/* Upper Content */}
      <div className="px-5 mt-8 space-y-6 flex-1 flex flex-col justify-center text-center">
        
        {/* Pulsing Success Icon */}
        <div className="relative w-20 h-20 mx-auto mb-2 flex items-center justify-center">
          <div className="absolute inset-0 bg-[#e2c399]/10 rounded-full animate-ping opacity-60" />
          <div className="absolute inset-1 bg-[#e2c399]/20 rounded-full animate-pulse" />
          <div className="relative w-16 h-16 bg-[#e2c399] rounded-full flex items-center justify-center text-[#402d0f] shadow-lg">
            <CheckCircle className="w-9 h-9 stroke-[2.5]" />
          </div>
        </div>

        {/* Celebratory Typography */}
        <div className="space-y-1.5">
          <p className="font-sans text-[10px] font-black text-[#e2c399] uppercase tracking-[0.25em]">Booking Completed</p>
          <h2 className="font-display text-2xl font-bold text-white">Ritual Secured!</h2>
          <p className="text-xs text-[#d1c5b8] max-w-[85%] mx-auto leading-relaxed">
            Your lash appointment is scheduled. A confirmation email and preparatory guidelines have been sent to your inbox.
          </p>
        </div>

        {/* Confirmed Receipt Box */}
        <section className="bg-[#1c1b1b] rounded-2xl p-5 border border-[#e2c399]/20 text-left space-y-4 max-w-[340px] mx-auto w-full shadow-xl">
          <div className="flex items-center gap-2 border-b border-[#e2c399]/10 pb-2 text-[#e2c399]">
            <Receipt className="w-4 h-4" />
            <span className="font-sans text-[10px] font-black uppercase tracking-wider">Secured Receipt</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center text-white">
              <span className="text-[#998f83]">Service</span>
              <span className="font-display font-bold text-[#e2c399]">{service.name}</span>
            </div>
            
            <div className="flex justify-between items-center text-white">
              <span className="text-[#998f83]">Stylist</span>
              <span className="font-semibold">Amalia Vasile (Master)</span>
            </div>

            <div className="flex justify-between items-center text-white">
              <span className="text-[#998f83]">Date</span>
              <span className="font-semibold">{date}</span>
            </div>

            <div className="flex justify-between items-center text-white">
              <span className="text-[#998f83]">Time</span>
              <span className="font-semibold text-[#e2c399]">{time}</span>
            </div>

            <div className="border-t border-[#e2c399]/5 pt-3 flex justify-between items-center text-[#e2c399] font-bold">
              <span>Deposit Paid</span>
              <span className="font-display">£{deposit}</span>
            </div>

            <div className="flex justify-between items-center text-[#998f83]">
              <span>Studio Balance Due</span>
              <span className="font-display">£{balance}</span>
            </div>

            <div className="border-t border-[#e2c399]/5 pt-3.5 flex gap-2 text-[10px] text-[#d1c5b8] leading-tight">
              <MapPin className="w-4 h-4 text-[#e2c399] shrink-0 mt-0.5" />
              <span>Sewall Highway, Coventry, CV6 7JD</span>
            </div>
          </div>
        </section>

        {/* Helpful Prep Alert */}
        <div className="bg-[#e2c399]/5 rounded-xl p-3 border border-[#e2c399]/10 text-left max-w-[340px] mx-auto w-full">
          <p className="text-[10px] font-bold text-[#e2c399] uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Quick Prep Tip
          </p>
          <p className="text-[10px] text-[#d1c5b8] mt-1 leading-normal">
            Please arrive with fully clean eyelashes (absolutely no mascara, eyeliner, or face oils) to guarantee the best retention!
          </p>
        </div>

      </div>

      {/* Persistent Return Button */}
      <div className="px-5 py-4 bg-[#131313] border-t border-[#e2c399]/10">
        <button 
          onClick={() => onNavigate('dashboard')}
          className="w-full h-12 bg-[#e2c399] text-[#402d0f] rounded-full font-sans text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#fedeb2] active:scale-95 transition-all shadow-lg cursor-pointer"
        >
          <Home className="w-4 h-4 stroke-[2.5]" />
          Return to Dashboard
        </button>
      </div>

    </div>
  );
}
