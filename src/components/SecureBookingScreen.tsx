import React, { useState } from 'react';
import { ArrowLeft, Lock, Receipt, Check, ChevronDown, RefreshCw } from 'lucide-react';
import { Service, ActiveScreen } from '../types';
import { LAWS } from '../data';

interface SecureBookingScreenProps {
  service: Service;
  date: string;
  time: string;
  onNavigate: (screen: ActiveScreen) => void;
  onConfirmBooking: () => void;
}

export default function SecureBookingScreen({ service, date, time, onNavigate, onConfirmBooking }: SecureBookingScreenProps) {
  const [agreementChecked, setAgreementChecked] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Dynamically calculate deposit (~20%) and remaining balance
  const calculateFees = (price: number) => {
    if (price >= 90) return { deposit: 20, balance: price - 20 };
    if (price >= 70) return { deposit: 15, balance: price - 15 };
    if (price >= 50) return { deposit: 10, balance: price - 10 };
    return { deposit: 5, balance: price - 5 };
  };

  const { deposit, balance } = calculateFees(service.price);

  const handlePay = () => {
    if (!agreementChecked || isProcessing) return;
    
    setIsProcessing(true);
    
    // Simulate luxury processing state
    setTimeout(() => {
      setIsProcessing(false);
      onConfirmBooking();
    }, 2200);
  };

  return (
    <div className="flex-1 overflow-y-auto pb-32 no-scrollbar bg-[#131313]">
      
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#131313]/90 backdrop-blur-md border-b border-[#e2c399]/15 h-16 flex justify-between items-center px-5 select-none">
        <button 
          onClick={() => onNavigate('select-slot')}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[#201f1f] hover:bg-[#2a2a2a] active:scale-95 transition-all text-[#e2c399] border border-[#e2c399]/10 cursor-pointer"
          disabled={isProcessing}
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="font-display text-base font-semibold tracking-widest text-[#e2c399]">Secure Booking</h1>
        <div className="w-10" /> {/* Centering spacer */}
      </header>

      <div className="px-5 mt-4 space-y-5">
        
        {/* Context Title */}
        <div className="py-2 text-center">
          <p className="font-sans text-[9px] font-black text-[#998f83] uppercase tracking-[0.2em] mb-0.5">Confirm Your Appointment</p>
          <h2 className="font-display text-xl font-bold text-[#e5e2e1]">Final Step</h2>
        </div>

        {/* Order Breakdown Card */}
        <section className="bg-[#1c1b1b] rounded-2xl p-5 border border-[#e2c399]/15 relative overflow-hidden group shadow-md">
          <div className="absolute top-0 right-0 p-4 opacity-5 text-[#e2c399]">
            <Receipt className="w-16 h-16" />
          </div>
          
          <h3 className="font-sans text-[10px] font-black text-[#e2c399] uppercase tracking-wider mb-4 border-b border-[#e2c399]/10 pb-2">Order Breakdown</h3>
          
          <div className="space-y-3 relative z-10 text-xs">
            {/* Service cost */}
            <div className="flex justify-between items-center text-[#e5e2e1]">
              <span className="font-sans text-[#d1c5b8]">{service.name}</span>
              <span className="font-display font-bold text-[#e5e2e1]">£{service.price}</span>
            </div>
            
            {/* Deposit row */}
            <div className="space-y-1.5 pt-2 border-t border-[#e2c399]/5">
              <div className="flex justify-between items-center text-[#e2c399] font-bold">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e2c399]" />
                  <span className="font-sans uppercase tracking-wider text-[10px]">Non-Refundable Deposit</span>
                </div>
                <span className="font-display">£{deposit}</span>
              </div>
              <p className="text-[#998f83] text-[10px] italic pl-3">Due now to secure your slot</p>
            </div>

            {/* Remaining balance row */}
            <div className="flex justify-between items-center pt-3 border-t border-[#e2c399]/10 text-[#998f83] font-semibold">
              <span className="font-sans">Remaining Studio Balance</span>
              <span className="font-display text-xs text-[#e5e2e1]">£{balance}</span>
            </div>
          </div>
        </section>

        {/* Studio Laws Card */}
        <section className="bg-[#1c1b1b] rounded-2xl p-5 border border-[#e2c399]/15 shadow-md">
          <h3 className="font-sans text-[10px] font-black text-[#e2c399] uppercase tracking-wider mb-3 border-b border-[#e2c399]/10 pb-2">Studio Laws</h3>
          
          <div className="h-[180px] overflow-y-auto space-y-4 pr-1 no-scrollbar text-xs">
            {LAWS.map((law, index) => (
              <div key={index} className="flex gap-3">
                <div className="h-6 w-6 rounded-full border border-[#e2c399]/30 flex items-center justify-center shrink-0 bg-[#201f1f]">
                  <span className="font-sans text-[#e2c399] text-[9px] font-black">{law.num}</span>
                </div>
                <div className="space-y-0.5">
                  <h4 className="font-sans font-bold text-[#e5e2e1]">{law.title}</h4>
                  <p className="text-[10px] text-[#998f83] leading-normal">{law.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#e2c399]/5 text-center">
            <p className="text-[8px] text-[#998f83] uppercase tracking-widest flex items-center justify-center gap-1">
              <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
              Scroll for more details
            </p>
          </div>
        </section>

        {/* Aesthetic Detail Closeup Photo */}
        <div className="relative w-full h-24 rounded-2xl overflow-hidden border border-[#e2c399]/10">
          <img 
            className="w-full h-full object-cover grayscale opacity-25" 
            alt="Synthetic eyelashes luxury texture" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCX4Wl6m0v4M2plK7o0JgEB5WSQL-Kb_YQhPG6hGfbq6Ln8ADIeE2a7SskTa3VraAOHToqI6LXzgZy1Bh5Rpwn9AgSewdrFp2evqFJVRrkTVvtqgj8WMx9xmZ5aWkkvTt9Bk_xwbMmjkvBLeuRqzUWpFe5ozHWQvQokPZksqJHW8Rumre9oIpXlPofFiXr5Qz6uMIYB7IWPGOmJaQESXnqyygHVBAKIU1Mnv6_8e4UGkrC6FFyTZXKxUDJCtia5Ygn-AObr8F8y5CAp"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] to-transparent" />
        </div>

        {/* Agreement Checkbox */}
        <label className="flex items-start gap-3 p-3.5 rounded-2xl cursor-pointer bg-[#201f1f]/30 border border-[#e2c399]/5 hover:bg-[#201f1f]/55 transition-all">
          <div className="relative flex items-center mt-0.5 shrink-0">
            <input 
              type="checkbox"
              id="agreement"
              checked={agreementChecked}
              onChange={(e) => setAgreementChecked(e.target.checked)}
              className="peer appearance-none w-5 h-5 border border-[#e2c399] rounded bg-transparent checked:bg-[#e2c399] transition-all cursor-pointer"
              disabled={isProcessing}
            />
            <Check className="absolute w-3.5 h-3.5 text-[#402d0f] stroke-[3] scale-0 peer-checked:scale-100 transition-transform pointer-events-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <span className="text-[10px] text-[#d1c5b8] leading-normal select-none">
            I have read and agree to the <span className="text-[#e2c399] font-bold">AV Lashes Deposit and Care Guidelines</span>. I understand and accept the non-refundable nature of my deposit.
          </span>
        </label>

      </div>

      {/* Fixed Bottom Checkout Action */}
      <div className="absolute bottom-0 w-full p-5 bg-[#131313]/95 backdrop-blur-md border-t border-[#e2c399]/15 z-40">
        <button 
          onClick={handlePay}
          disabled={!agreementChecked || isProcessing}
          className={`w-full h-12 rounded-full font-sans text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
            isProcessing
              ? 'bg-[#201f1f] text-[#e2c399] border border-[#e2c399]/20'
              : agreementChecked
                ? 'bg-[#e2c399] text-[#402d0f] hover:bg-[#fedeb2] active:scale-95'
                : 'bg-[#201f1f] text-[#998f83] opacity-40 cursor-not-allowed border border-[#e2c399]/5'
          }`}
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-[#e2c399]" />
              Processing Booking...
            </>
          ) : (
            <>
              <Lock className="w-3.5 h-3.5" />
              Pay £{deposit} Deposit via Apple Pay / Card
            </>
          )}
        </button>
        <p className="text-center text-[8px] text-[#998f83] mt-2 uppercase tracking-widest font-semibold">Secure 256-Bit Encrypted Checkout</p>
      </div>

    </div>
  );
}
