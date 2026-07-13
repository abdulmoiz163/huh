import React, { useState } from 'react';
import { MapPin, Bell, Award, Calendar, ExternalLink, HelpCircle, Check, Copy, Share2, Sparkles } from 'lucide-react';
import { Booking, ActiveScreen } from '../types';

interface DashboardScreenProps {
  booking: Booking | null;
  profile: {
    name: string;
    avatar: string;
    tier: string;
    lashLevel: string;
    rewardPoints: number;
    totalSessions: number;
  };
  onNavigate: (screen: ActiveScreen) => void;
  onDirections: () => void;
}

export default function DashboardScreen({ booking, profile, onNavigate, onDirections }: DashboardScreenProps) {
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hasNewNotifications, setHasNewNotifications] = useState(true);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);

  const referralCode = 'LASHGLOW-SARAH';

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`Use referral code ${referralCode} at AV LASHES to get £10 off your first lash set!`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto pb-24 no-scrollbar bg-[#131313]">
      
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#131313]/90 backdrop-blur-md border-b border-[#e2c399]/20 flex justify-between items-center px-5 h-16 select-none">
        <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => onNavigate('directions')}>
          <MapPin className="w-4 h-4 text-[#e2c399]" />
          <span className="font-sans text-xs uppercase tracking-widest text-[#d1c5b8] font-bold">Coventry</span>
        </div>
        
        <h1 className="font-display text-[20px] font-semibold tracking-[0.25em] text-[#e2c399] translate-x-2">AV LASHES</h1>
        
        {/* Notification Bell */}
        <div 
          onClick={() => {
            setShowNotificationsModal(true);
            setHasNewNotifications(false);
          }}
          className="relative w-9 h-9 rounded-full bg-[#201f1f] flex items-center justify-center hover:opacity-80 active:scale-95 transition-all cursor-pointer border border-[#e2c399]/10"
        >
          <Bell className="w-4 h-4 text-[#e5e2e1]" />
          {hasNewNotifications && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#e2c399] rounded-full animate-pulse" />
          )}
        </div>
      </header>

      {/* Main Container */}
      <div className="px-5 mt-6 space-y-8">
        
        {/* Profile Segment */}
        <section className="flex items-center gap-4">
          <div className="relative">
            <div className="w-[72px] h-[72px] rounded-full border-2 border-[#e2c399]/30 p-1 flex items-center justify-center bg-black/40">
              <img 
                className="w-full h-full rounded-full object-cover" 
                alt="Sarah Portrait" 
                src={profile.avatar}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-[#e2c399] text-[#402d0f] px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider shadow-md">
              {profile.tier}
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#e5e2e1] leading-tight tracking-tight">Your Glow Journey, {profile.name}</h2>
            <div className="flex items-center gap-1.5 mt-1">
              <Award className="w-3.5 h-3.5 text-[#e2c399] fill-[#e2c399]" />
              <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#e2c399]">
                Lash Level: {profile.lashLevel}
              </span>
            </div>
          </div>
        </section>

        {/* Upcoming Ritual Card */}
        <section className="space-y-3">
          <h3 className="font-sans text-[11px] font-bold text-[#d1c5b8] uppercase tracking-[0.15em] px-1">Upcoming Ritual</h3>
          
          {booking ? (
            <div className="bg-[#1c1b1b] rounded-2xl p-5 border border-[#e2c399]/15 hover:border-[#e2c399]/30 transition-all shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#e2c399]/5 rounded-full -mr-12 -mt-12 blur-2xl transition-all group-hover:bg-[#e2c399]/10" />
              
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/30 text-emerald-400 text-[9px] font-black uppercase tracking-widest border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Confirmed &amp; Deposit Paid
                  </span>
                  <span className="text-[11px] font-display text-[#e2c399] italic">With {booking.artistName.split(' ')[0]}</span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display text-lg font-bold text-[#e5e2e1]">{booking.serviceName}</h4>
                  
                  <div className="space-y-1.5 text-xs text-[#d1c5b8]">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#e2c399]" />
                      <span>{booking.date} at <span className="font-semibold text-white">{booking.time}</span></span>
                    </p>
                    <p className="flex items-center gap-2 cursor-pointer hover:text-[#e2c399] transition-colors" onClick={onDirections}>
                      <MapPin className="w-3.5 h-3.5 text-[#e2c399]" />
                      <span className="underline underline-offset-2">{booking.location}</span>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button 
                    onClick={() => onNavigate('select-slot')}
                    className="w-full h-10 rounded-full border border-[#e2c399]/35 text-[#e5e2e1] font-sans text-xs font-semibold hover:bg-[#e2c399]/5 active:scale-95 transition-all cursor-pointer"
                  >
                    Reschedule
                  </button>
                  <button 
                    onClick={onDirections}
                    className="w-full h-10 rounded-full bg-[#e2c399] text-[#402d0f] font-sans text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-90 active:scale-95 transition-all shadow-md cursor-pointer"
                  >
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#1c1b1b] rounded-2xl p-6 border border-dashed border-[#e2c399]/20 text-center space-y-4">
              <div className="w-12 h-12 bg-[#201f1f] border border-[#e2c399]/15 rounded-full flex items-center justify-center mx-auto text-[#e2c399]">
                <Calendar className="w-5 h-5 stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-base font-semibold text-[#e5e2e1]">No Upcoming Rituals</h4>
                <p className="text-xs text-[#d1c5b8]">Ready to refresh your look? Let's book your next custom lash set.</p>
              </div>
              <button 
                onClick={() => onNavigate('explore')}
                className="inline-flex h-10 px-6 rounded-full bg-[#e2c399] text-[#402d0f] font-sans text-xs font-bold items-center justify-center hover:opacity-95 active:scale-95 transition-all cursor-pointer shadow-md"
              >
                Browse Lash Services
              </button>
            </div>
          )}
        </section>

        {/* Bento Stats */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-[#201f1f] rounded-2xl p-5 border border-[#e2c399]/15 flex flex-col justify-between h-[130px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] text-white">
              <Sparkles className="w-16 h-16" />
            </div>
            <div className="w-8 h-8 rounded-full bg-[#e2c399]/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#e2c399]" />
            </div>
            <div>
              <p className="font-sans text-[9px] font-bold text-[#d1c5b8] uppercase tracking-widest">Reward Points</p>
              <p className="font-display text-2xl font-bold text-[#e2c399] mt-0.5">{profile.rewardPoints.toLocaleString()}</p>
            </div>
          </div>
          
          <div className="bg-[#201f1f] rounded-2xl p-5 border border-[#e2c399]/15 flex flex-col justify-between h-[130px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] text-white">
              <Calendar className="w-16 h-16" />
            </div>
            <div className="w-8 h-8 rounded-full bg-[#e2c399]/10 flex items-center justify-center">
              <Award className="w-4 h-4 text-[#e2c399]" />
            </div>
            <div>
              <p className="font-sans text-[9px] font-bold text-[#d1c5b8] uppercase tracking-widest">Total Sessions</p>
              <p className="font-display text-2xl font-bold text-[#e2c399] mt-0.5">{profile.totalSessions}</p>
            </div>
          </div>
        </section>

        {/* Aftercare Corner */}
        <section className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-sans text-[11px] font-bold text-[#d1c5b8] uppercase tracking-[0.15em]">Aftercare Rules</h3>
            <span 
              onClick={() => onNavigate('care-guide')}
              className="text-[#e2c399] text-[10px] font-black uppercase tracking-wider cursor-pointer hover:underline underline-offset-2 flex items-center gap-1"
            >
              View Full Guide <ExternalLink className="w-3 h-3" />
            </span>
          </div>
          
          <div className="bg-[#0e0e0e] rounded-2xl p-5 border border-[#e2c399]/15 border-dashed space-y-4">
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <div className="mt-0.5 w-5 h-5 rounded-md bg-[#201f1f] flex items-center justify-center text-[#e2c399] border border-[#e2c399]/20 shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <p className="text-xs text-[#e5e2e1] font-bold leading-tight">Avoid 24h Steam &amp; Water</p>
                  <p className="text-[10px] text-[#d1c5b8] mt-0.5">Allows premium adhesive to cure fully for maximum retention.</p>
                </div>
              </li>
              
              <li className="flex items-start gap-3">
                <div className="mt-0.5 w-5 h-5 rounded-md bg-[#201f1f] flex items-center justify-center text-[#e2c399] border border-[#e2c399]/20 shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <p className="text-xs text-[#e5e2e1] font-bold leading-tight">Gentle Daily Brushing</p>
                  <p className="text-[10px] text-[#d1c5b8] mt-0.5">Use your spoolie daily to keep lash fans aligned and tidy.</p>
                </div>
              </li>
              
              <li className="flex items-start gap-3">
                <div className="mt-0.5 w-5 h-5 rounded-md bg-[#201f1f] flex items-center justify-center text-[#e2c399] border border-[#e2c399]/20 shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <p className="text-xs text-[#e5e2e1] font-bold leading-tight">Strictly Oil-Free Only</p>
                  <p className="text-[10px] text-[#d1c5b8] mt-0.5">Oil-based cleansers will break down the adhesive bond instantly.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="relative rounded-2xl overflow-hidden h-44 flex items-center px-6 shadow-xl border border-[#e2c399]/10">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover brightness-[0.4]" 
              alt="Lash Promo Close Up" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVtLsl1WuUDl8cQxBQ9lNW7S14wcwQbPjWf3Ez7XlM52MaLv7Mzg4zl7Av2A1UCt3ICSL6C0wz2JlBDhA6-sXv34RqxtfvKF2DIM7dC6JovCDPa_TqqMZMxDDpC48zdEVn0DccFpUdgW1Y9qnM4ML6Vo-v5UHElGIeR3P5bJU23YJTj3MnuVeMEz5GxieSL3BgLinN1sLSsBXR7fccFogJP9Lyyh_IU2H7S92_kF0sLWEqn0E_4OWP86OkI9ghkvP5gD53Z3klfgs0"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[#131313]/90 to-transparent" />
          </div>
          
          <div className="relative z-10 max-w-[70%] space-y-2">
            <h4 className="font-display text-base font-bold text-[#e2c399]">Refer a Muse</h4>
            <p className="text-[10px] text-[#e5e2e1] leading-relaxed">
              Gift a friend <span className="font-bold text-[#e2c399]">£10 off</span> their first set, and receive a <span className="font-bold">free luxury lash bath</span> on your next visit.
            </p>
            <button 
              onClick={() => setShowReferralModal(true)}
              className="inline-flex h-8 px-4 rounded-full border border-[#e2c399] text-[#e2c399] font-sans text-[10px] uppercase font-bold tracking-widest hover:bg-[#e2c399] hover:text-[#402d0f] active:scale-95 transition-all cursor-pointer"
            >
              Invite Friends
            </button>
          </div>
        </section>
      </div>

      {/* Referral Modal Overlay */}
      {showReferralModal && (
        <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-6 animate-fadeIn">
          <div className="bg-[#1c1b1b] rounded-3xl p-6 border border-[#e2c399]/30 w-full max-w-[320px] text-center space-y-5 shadow-2xl relative">
            <div className="w-12 h-12 bg-[#e2c399]/10 border border-[#e2c399]/30 rounded-full flex items-center justify-center mx-auto text-[#e2c399]">
              <Share2 className="w-5 h-5" />
            </div>
            
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-[#e5e2e1]">Invite Your Muses</h3>
              <p className="text-[11px] text-[#d1c5b8] leading-normal">
                Share your personal code with friends. They get £10 off, you secure a complimentary lash bath treatment!
              </p>
            </div>

            {/* Code Copy Container */}
            <div className="bg-[#131313] rounded-xl p-3 border border-[#e2c399]/15 flex items-center justify-between">
              <span className="font-sans text-sm font-black tracking-widest text-[#e2c399]">{referralCode}</span>
              <button 
                onClick={handleCopyCode}
                className="w-8 h-8 rounded-md bg-[#201f1f] border border-[#e2c399]/20 flex items-center justify-center text-[#e2c399] hover:bg-[#e2c399] hover:text-[#402d0f] transition-all cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 stroke-[3]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {copied && <p className="text-[10px] text-emerald-400 font-bold animate-pulse">Referral text copied to clipboard!</p>}

            <button 
              onClick={() => setShowReferralModal(false)}
              className="w-full h-10 rounded-full bg-[#e2c399] text-[#402d0f] font-sans text-xs font-bold uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Notifications Modal Overlay */}
      {showNotificationsModal && (
        <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-6 animate-fadeIn">
          <div className="bg-[#1c1b1b] rounded-3xl p-6 border border-[#e2c399]/30 w-full max-w-[320px] text-center space-y-4 shadow-2xl relative">
            <div className="w-12 h-12 bg-[#e2c399]/10 border border-[#e2c399]/30 rounded-full flex items-center justify-center mx-auto text-[#e2c399]">
              <Bell className="w-5 h-5" />
            </div>
            
            <h3 className="font-display text-base font-bold text-[#e5e2e1]">Studio Alerts</h3>
            
            <div className="space-y-2 text-left">
              <div className="bg-[#131313] p-3 rounded-xl border border-emerald-500/10">
                <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Appointment Confirmed</p>
                <p className="text-xs text-[#e5e2e1] mt-0.5">Your Soft Volume Set with Amalia on July 14 at 11:30 AM is confirmed!</p>
              </div>
              <div className="bg-[#131313] p-3 rounded-xl border border-[#e2c399]/10">
                <p className="text-[10px] font-bold text-[#e2c399] uppercase tracking-widest">Lash Loyalty Reward</p>
                <p className="text-xs text-[#e5e2e1] mt-0.5">You are only 1 session away from reaching Platinum Lash Member status!</p>
              </div>
            </div>

            <button 
              onClick={() => setShowNotificationsModal(false)}
              className="w-full h-10 rounded-full bg-[#e2c399] text-[#402d0f] font-sans text-xs font-bold uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
