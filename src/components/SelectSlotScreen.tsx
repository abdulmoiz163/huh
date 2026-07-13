import React, { useState } from 'react';
import { ArrowLeft, Calendar, Sun, Sunset, BadgeCheck, ArrowRight, Clock, DollarSign } from 'lucide-react';
import { Service, ActiveScreen } from '../types';

interface SelectSlotScreenProps {
  service: Service;
  onNavigate: (screen: ActiveScreen) => void;
  onUpdateBookingDetails: (details: { date: string; time: string; artist: string }) => void;
}

export default function SelectSlotScreen({ service, onNavigate, onUpdateBookingDetails }: SelectSlotScreenProps) {
  const [selectedDay, setSelectedDay] = useState<'SUN 12' | 'MON 13' | 'TUE 14' | 'WED 15' | 'THU 16' | 'FRI 17'>('TUE 14');
  const [selectedTime, setSelectedTime] = useState<'09:00 AM' | '11:30 AM'>('11:30 AM');

  const days = [
    { label: 'SUN', num: '12', key: 'SUN 12' },
    { label: 'MON', num: '13', key: 'MON 13' },
    { label: 'TUE', num: '14', key: 'TUE 14' },
    { label: 'WED', num: '15', key: 'WED 15' },
    { label: 'THU', num: '16', key: 'THU 16' },
    { label: 'FRI', num: '17', key: 'FRI 17' },
  ];

  const handleProceed = () => {
    // Translate selected day key into full readable format
    const dateMapping = {
      'SUN 12': 'Sunday, July 12',
      'MON 13': 'Monday, July 13',
      'TUE 14': 'Tuesday, July 14',
      'WED 15': 'Wednesday, July 15',
      'THU 16': 'Thursday, July 16',
      'FRI 17': 'Friday, July 17',
    };

    onUpdateBookingDetails({
      date: dateMapping[selectedDay],
      time: selectedTime,
      artist: 'Amalia Vasile'
    });

    onNavigate('secure-booking');
  };

  return (
    <div className="flex-1 overflow-y-auto pb-32 no-scrollbar bg-[#131313]">
      
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#131313]/90 backdrop-blur-md border-b border-[#e2c399]/10 h-16 flex items-center px-5 justify-between select-none">
        <button 
          onClick={() => onNavigate('explore')}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[#201f1f] hover:bg-[#2a2a2a] active:scale-95 transition-all text-[#e2c399] border border-[#e2c399]/10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="font-display text-base font-bold text-[#e5e2e1]">Select Slot</h1>
        <div className="w-10" /> {/* Spacer */}
      </header>

      <div className="px-5 mt-6 space-y-7">
        
        {/* Selected Service Summary Card */}
        <div className="bg-[#1c1b1b] rounded-2xl p-5 border border-[#e2c399]/15 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#e2c399]/5 rounded-full -mr-12 -mt-12 blur-2xl transition-all group-hover:bg-[#e2c399]/10" />
          
          <div className="relative z-10 flex flex-col gap-1.5">
            <span className="font-sans text-[9px] font-black text-[#e2c399] tracking-widest uppercase">Selected Service</span>
            <h2 className="font-display text-lg font-bold text-[#e5e2e1]">{service.name}</h2>
            
            <div className="flex items-center gap-3 mt-1.5 text-[#d1c5b8] font-sans text-xs">
              <span className="flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-[#e2c399]" />
                <span className="font-bold text-[#e2c399]">£{service.price}</span>
              </span>
              <span className="text-[#998f83]/30">•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#e2c399]" />
                <span>{service.duration}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Weekly Calendar Strip */}
        <section className="space-y-3.5">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-sans text-[10px] font-black text-[#d1c5b8] uppercase tracking-widest">July 2024</h3>
            <Calendar className="w-4 h-4 text-[#e2c399]" />
          </div>
          
          <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar -mx-5 px-5">
            {days.map(day => {
              const isSelected = selectedDay === day.key;
              return (
                <button
                  key={day.key}
                  onClick={() => setSelectedDay(day.key as any)}
                  className={`flex-shrink-0 w-14 h-20 flex flex-col items-center justify-center rounded-full transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#e2c399] text-[#402d0f] shadow-lg shadow-[#e2c399]/20 scale-105'
                      : 'bg-[#201f1f] text-[#e5e2e1] border border-[#e2c399]/5 hover:border-[#e2c399]/20'
                  }`}
                >
                  <span className={`text-[9px] font-sans font-bold tracking-wider mb-1 ${isSelected ? 'text-[#402d0f]' : 'text-[#998f83]'}`}>
                    {day.label}
                  </span>
                  <span className={`text-base font-bold ${isSelected ? 'font-black' : ''}`}>
                    {day.num}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Time Slots Grid */}
        <section className="space-y-6">
          
          {/* Morning Slots */}
          <div className="space-y-3">
            <h4 className="font-sans text-[10px] font-black text-[#d1c5b8] uppercase tracking-widest flex items-center gap-2">
              <Sun className="w-3.5 h-3.5 text-[#e2c399]" />
              Morning Slots
            </h4>
            
            <div className="grid grid-cols-2 gap-3">
              {['09:00 AM', '11:30 AM'].map(time => {
                const isSelected = selectedTime === time;
                return (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time as any)}
                    className={`h-14 rounded-full flex items-center justify-center font-sans text-xs font-bold transition-all relative overflow-hidden cursor-pointer ${
                      isSelected
                        ? 'border border-[#e2c399] text-[#e2c399] bg-[#e2c399]/5 font-black shadow-[0_0_15px_rgba(226,195,153,0.12)]'
                        : 'bg-[#1c1b1b] text-[#e5e2e1] border border-[#e2c399]/15 hover:bg-[#201f1f] hover:border-[#e2c399]/35'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Afternoon Slots (Unavailable) */}
          <div className="space-y-3">
            <h4 className="font-sans text-[10px] font-black text-[#d1c5b8] uppercase tracking-widest flex items-center gap-2">
              <Sunset className="w-3.5 h-3.5 text-[#e2c399]" />
              Afternoon Slots
            </h4>
            
            <div className="grid grid-cols-2 gap-3 opacity-30 pointer-events-none select-none">
              {['02:30 PM', '05:00 PM', '06:30 PM'].map(time => (
                <button
                  key={time}
                  className="h-14 rounded-full bg-[#0e0e0e] border border-[#e2c399]/10 flex flex-col items-center justify-center font-sans"
                >
                  <span className="text-xs font-bold text-[#e5e2e1]">{time}</span>
                  <span className="text-[7px] text-[#e2c399] font-black tracking-widest mt-0.5">UNAVAILABLE</span>
                </button>
              ))}
            </div>
          </div>

        </section>

        {/* Master Artist Card */}
        <section className="pt-2">
          <div className="p-4 rounded-2xl bg-[#201f1f] border border-[#e2c399]/15 flex items-center gap-4 shadow-md">
            <div className="w-14 h-14 rounded-full overflow-hidden border border-[#e2c399]/30 flex-shrink-0 bg-black/40">
              <img 
                className="w-full h-full object-cover" 
                alt="Amalia Vasile Master Lash Technician" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKDPkEDhIG6caQJfTYa-kzS-hTpbN7Vn7qqO6TblFcrjGlz3fy58iNzcUewQ0P-I_aRSZW9ShDZpBWFaSJIi6i6WykddZGwdUEjOX2rc8qyXclK7Aw-kv370r1g-K1vxS4FBGX9F9GzVCbPCJ68Am2twUps_utQxghyTMEzgbF5DJ6vjvVKbLR_xRxBKvhyKw1kbo_jy6zFQPMgK8352mtXHBh-I3iI2aPaRZQoj2haZtj2W9L-VH_yTWm93deODe4ckL7soylEpAn"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h5 className="font-display text-sm font-bold text-[#e5e2e1]">Amalia Vasile</h5>
              <p className="text-[10px] text-[#d1c5b8] font-sans">Master Lash Stylist</p>
              <div className="flex items-center gap-1 mt-1 text-[#e2c399]">
                <BadgeCheck className="w-3.5 h-3.5 fill-current text-[#e2c399]" />
                <span className="text-[8px] font-black uppercase tracking-widest">Verified Lash Artist</span>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Sticky Bottom Summary Footer */}
      <footer className="absolute bottom-0 w-full bg-[#131313]/95 backdrop-blur-md border-t border-[#e2c399]/20 p-5 z-40 select-none">
        <div className="flex justify-between items-end mb-4">
          <div>
            <span className="text-[8px] font-black text-[#998f83] uppercase tracking-widest block mb-1">Summary</span>
            <p className="text-xs text-[#e5e2e1] font-sans">
              {selectedDay ? selectedDay.split(' ')[0] : 'Tue'}, July {selectedDay ? selectedDay.split(' ')[1] : '14'} at <span className="text-[#e2c399] font-bold">{selectedTime}</span>
            </p>
          </div>
          <div className="text-right">
            <span className="text-lg font-display font-black text-[#e2c399]">£{service.price}.00</span>
          </div>
        </div>
        
        <button 
          onClick={handleProceed}
          className="w-full h-12 bg-[#e2c399] text-[#402d0f] rounded-full font-sans text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#fedeb2] active:scale-95 transition-all shadow-lg cursor-pointer"
        >
          Proceed to Secure Slot
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </button>
      </footer>

    </div>
  );
}
