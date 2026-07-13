import React, { useState } from 'react';
import PhoneSimulator from './components/PhoneSimulator';
import DashboardScreen from './components/DashboardScreen';
import ExploreScreen from './components/ExploreScreen';
import SelectSlotScreen from './components/SelectSlotScreen';
import SecureBookingScreen from './components/SecureBookingScreen';
import SuccessScreen from './components/SuccessScreen';
import DirectionsScreen from './components/DirectionsScreen';
import CareGuideScreen from './components/CareGuideScreen';
import { Service, Booking, ActiveScreen } from './types';
import { SERVICES, INITIAL_BOOKINGS, SARAH_PROFILE } from './data';
import { Compass, CalendarDays, BookOpen, Store, RotateCcw, User, Eye, Smartphone, Sparkles, Sliders } from 'lucide-react';

export default function App() {
  // Navigation & State Management
  const [activeScreen, setActiveScreen] = useState<ActiveScreen | 'success'>('dashboard');
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [selectedService, setSelectedService] = useState<Service>(SERVICES[1]); // Default to Soft Volume
  const [bookingDate, setBookingDate] = useState<string>('Tuesday, July 14');
  const [bookingTime, setBookingTime] = useState<string>('11:30 AM');
  const [bookingArtist, setBookingArtist] = useState<string>('Amalia Vasile');
  
  // Profile state to support live adjustments
  const [profile, setProfile] = useState(SARAH_PROFILE);

  // Quick navigation helpers
  const handleNavigate = (screen: ActiveScreen | 'success') => {
    setActiveScreen(screen);
  };

  // When a service is picked in the explore catalog
  const handleSelectService = (service: Service) => {
    setSelectedService(service);
  };

  // Called when slot scheduling updates
  const handleUpdateBookingDetails = (details: { date: string; time: string; artist: string }) => {
    setBookingDate(details.date);
    setBookingTime(details.time);
    setBookingArtist(details.artist);
  };

  // Finalizes the checkout & creates the booking
  const handleConfirmBooking = () => {
    // Generate a new unique booking ID
    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      servicePrice: selectedService.price,
      serviceDuration: selectedService.duration,
      date: bookingDate,
      time: bookingTime,
      artistName: bookingArtist,
      artistImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKDPkEDhIG6caQJfTYa-kzS-hTpbN7Vn7qqO6TblFcrjGlz3fy58iNzcUewQ0P-I_aRSZW9ShDZpBWFaSJIi6i6WykddZGwdUEjOX2rc8qyXclK7Aw-kv370r1g-K1vxS4FBGX9F9GzVCbPCJ68Am2twUps_utQxghyTMEzgbF5DJ6vjvVKbLR_xRxBKvhyKw1kbo_jy6zFQPMgK8352mtXHBh-I3iI2aPaRZQoj2haZtj2W9L-VH_yTWm93deODe4ckL7soylEpAn',
      location: 'Sewall Highway, Coventry, CV6 7JD',
      status: 'confirmed',
      depositPaid: selectedService.price >= 90 ? 20 : selectedService.price >= 70 ? 15 : selectedService.price >= 50 ? 10 : 5,
      remainingBalance: selectedService.price - (selectedService.price >= 90 ? 20 : selectedService.price >= 70 ? 15 : selectedService.price >= 50 ? 10 : 5)
    };

    // Upsert booking (replace upcoming)
    setBookings([newBooking]);

    // Reward user with loyalty points & session counts
    setProfile(prev => ({
      ...prev,
      rewardPoints: prev.rewardPoints + 250,
      totalSessions: prev.totalSessions + 1
    }));

    // Show success screen
    setActiveScreen('success');
  };

  // Developer Control panel: reset application state
  const handleResetState = () => {
    setBookings(INITIAL_BOOKINGS);
    setProfile(SARAH_PROFILE);
    setSelectedService(SERVICES[1]);
    setBookingDate('Tuesday, July 14');
    setBookingTime('11:30 AM');
    setActiveScreen('dashboard');
  };

  // Helper to determine if bottom nav tab is active
  const isTabActive = (tab: string) => {
    if (tab === 'explore' && activeScreen === 'explore') return true;
    if (tab === 'bookings' && activeScreen === 'dashboard') return true;
    if (tab === 'care' && activeScreen === 'care-guide') return true;
    if (tab === 'studio' && activeScreen === 'directions') return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-[#e5e2e1] font-sans flex flex-col md:flex-row">
      
      {/* LEFT SIDEBAR: Developer Control Hub (Visible only on desktop screens) */}
      <aside className="hidden md:flex md:w-[380px] lg:w-[440px] bg-[#121212] border-r border-[#e2c399]/15 flex-col p-6 overflow-y-auto no-scrollbar space-y-7 shrink-0 select-none">
        
        {/* Brand Banner */}
        <div className="space-y-1.5 pb-4 border-b border-[#e2c399]/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#e2c399] fill-[#e2c399]" />
            <span className="text-[10px] uppercase font-black tracking-widest text-[#e2c399]">Prototype Console</span>
          </div>
          <h2 className="font-display text-2xl font-black text-white tracking-wide">AV LASHES</h2>
          <p className="text-xs text-[#998f83] leading-relaxed">
            Welcome! Because you requested a <span className="text-[#e2c399] font-bold">mobile app</span> experience, we built a fully interactive smartphone simulator. Tap items naturally to explore, or use the controls below to inspect and test the screens.
          </p>
        </div>

        {/* Dynamic State Customizer */}
        <div className="space-y-3 bg-[#1c1b1b] p-4 rounded-2xl border border-[#e2c399]/10">
          <h4 className="text-xs font-black uppercase text-[#e2c399] tracking-wider flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" /> Core Adjustments
          </h4>
          
          <div className="space-y-3.5 text-xs text-[#d1c5b8]">
            <div className="space-y-1">
              <label className="block text-[11px] font-bold">Change Client Name:</label>
              <input 
                type="text" 
                value={profile.name} 
                onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                className="w-full h-9 rounded-lg bg-[#131313] border border-[#e2c399]/20 px-3 text-white focus:border-[#e2c399] focus:outline-none transition-colors"
                placeholder="Sarah"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="font-bold">Total Sessions Counter:</span>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setProfile(p => ({ ...p, totalSessions: Math.max(0, p.totalSessions - 1) }))}
                  className="w-7 h-7 rounded bg-[#2a2a2a] flex items-center justify-center font-bold text-white border border-[#e2c399]/10 hover:border-[#e2c399]/30"
                >
                  -
                </button>
                <span className="font-semibold text-white w-5 text-center">{profile.totalSessions}</span>
                <button 
                  onClick={() => setProfile(p => ({ ...p, totalSessions: p.totalSessions + 1 }))}
                  className="w-7 h-7 rounded bg-[#2a2a2a] flex items-center justify-center font-bold text-white border border-[#e2c399]/10 hover:border-[#e2c399]/30"
                >
                  +
                </button>
              </div>
            </div>

            <button 
              onClick={handleResetState}
              className="w-full h-9 rounded-xl bg-[#201f1f] border border-dashed border-[#e2c399]/30 text-[#e2c399] font-sans font-bold flex items-center justify-center gap-1.5 hover:bg-[#e2c399]/10 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Prototype Data
            </button>
          </div>
        </div>

        {/* Forced Screen Switcher Shortcurts */}
        <div className="space-y-3">
          <h4 className="text-xs font-black uppercase text-[#e2c399] tracking-wider flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" /> Screen Shortcuts
          </h4>
          <p className="text-[10px] text-[#998f83]">Instantly force the simulator to render any of the requested mockup screens:</p>
          
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setActiveScreen('dashboard')}
              className={`h-9 rounded-xl font-sans text-[11px] font-bold text-left px-3.5 flex items-center gap-1.5 transition-all cursor-pointer ${
                activeScreen === 'dashboard' ? 'bg-[#e2c399] text-[#402d0f]' : 'bg-[#1c1b1b] text-white border border-[#e2c399]/10 hover:border-[#e2c399]/20'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              1. Dashboard
            </button>
            
            <button
              onClick={() => {
                setSelectedService(SERVICES[1]); // Ensure Soft Volume is loaded
                setActiveScreen('explore');
              }}
              className={`h-9 rounded-xl font-sans text-[11px] font-bold text-left px-3.5 flex items-center gap-1.5 transition-all cursor-pointer ${
                activeScreen === 'explore' ? 'bg-[#e2c399] text-[#402d0f]' : 'bg-[#1c1b1b] text-white border border-[#e2c399]/10 hover:border-[#e2c399]/20'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              2. Explore Sets
            </button>

            <button
              onClick={() => {
                setSelectedService(SERVICES[1]);
                setActiveScreen('select-slot');
              }}
              className={`h-9 rounded-xl font-sans text-[11px] font-bold text-left px-3.5 flex items-center gap-1.5 transition-all cursor-pointer ${
                activeScreen === 'select-slot' ? 'bg-[#e2c399] text-[#402d0f]' : 'bg-[#1c1b1b] text-white border border-[#e2c399]/10 hover:border-[#e2c399]/20'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              3. Select Slot
            </button>

            <button
              onClick={() => {
                setSelectedService(SERVICES[1]);
                setActiveScreen('secure-booking');
              }}
              className={`h-9 rounded-xl font-sans text-[11px] font-bold text-left px-3.5 flex items-center gap-1.5 transition-all cursor-pointer ${
                activeScreen === 'secure-booking' ? 'bg-[#e2c399] text-[#402d0f]' : 'bg-[#1c1b1b] text-white border border-[#e2c399]/10 hover:border-[#e2c399]/20'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              4. Secure Checkout
            </button>
          </div>
        </div>

        {/* Live State Inspector JSON */}
        <div className="flex-1 flex flex-col min-h-[140px] space-y-2">
          <h4 className="text-xs font-black uppercase text-[#e2c399] tracking-wider">Active State Inspector</h4>
          <pre className="flex-1 rounded-2xl bg-[#0e0e0e] border border-[#e2c399]/15 p-4 font-mono text-[10px] text-emerald-400 overflow-y-auto no-scrollbar whitespace-pre-wrap select-text">
            {JSON.stringify({
              activeScreen,
              clientName: profile.name,
              points: profile.rewardPoints,
              sessions: profile.totalSessions,
              selectedLash: selectedService.name,
              slottedDate: bookingDate,
              slottedTime: bookingTime,
              activeRitual: bookings[0] ? {
                service: bookings[0].serviceName,
                time: `${bookings[0].date} @ ${bookings[0].time}`,
                status: bookings[0].status
              } : null
            }, null, 2)}
          </pre>
        </div>

        {/* Aesthetic credit line */}
        <div className="text-center text-[10px] text-[#998f83]">
          AV LASHES Dashboard &bull; Crafted Coventry Suite
        </div>
      </aside>

      {/* RIGHT/CENTER CONTENT: Interactive Smartphone Device Frame */}
      <main className="flex-1 flex items-center justify-center p-0 md:p-6 bg-[#0e0e0e]">
        <PhoneSimulator>
          
          {/* SCREEN DISPATCHER */}
          {activeScreen === 'dashboard' && (
            <DashboardScreen 
              booking={bookings.find(b => b.status === 'confirmed') || null}
              profile={profile}
              onNavigate={handleNavigate}
              onDirections={() => handleNavigate('directions')}
            />
          )}

          {activeScreen === 'explore' && (
            <ExploreScreen 
              onNavigate={handleNavigate}
              onSelectService={handleSelectService}
            />
          )}

          {activeScreen === 'select-slot' && (
            <SelectSlotScreen 
              service={selectedService}
              onNavigate={handleNavigate}
              onUpdateBookingDetails={handleUpdateBookingDetails}
            />
          )}

          {activeScreen === 'secure-booking' && (
            <SecureBookingScreen 
              service={selectedService}
              date={bookingDate}
              time={bookingTime}
              onNavigate={handleNavigate}
              onConfirmBooking={handleConfirmBooking}
            />
          )}

          {activeScreen === 'success' && (
            <SuccessScreen 
              service={selectedService}
              date={bookingDate}
              time={bookingTime}
              onNavigate={handleNavigate}
            />
          )}

          {activeScreen === 'directions' && (
            <DirectionsScreen 
              onNavigate={handleNavigate}
            />
          )}

          {activeScreen === 'care-guide' && (
            <CareGuideScreen />
          )}

          {/* BOTTOM NAVIGATION BAR (Shared component inside the simulator) */}
          {['dashboard', 'explore', 'care-guide', 'directions'].includes(activeScreen) && (
            <nav className="absolute bottom-0 w-full z-40 bg-[#131313]/95 backdrop-blur-md border-t border-[#e2c399]/20 flex justify-around items-center h-20 px-4 pb-1 select-none">
              
              {/* Tab 1: Explore */}
              <button 
                onClick={() => handleNavigate('explore')}
                className={`flex flex-col items-center justify-center transition-all group cursor-pointer ${
                  isTabActive('explore') ? 'text-[#e2c399]' : 'text-[#998f83] hover:text-[#fedeb2]'
                }`}
              >
                <Compass className={`w-5 h-5 group-active:scale-110 transition-transform duration-200 ${isTabActive('explore') ? 'fill-current opacity-80' : ''}`} />
                <span className="text-[9px] uppercase tracking-wider font-bold mt-1.5 font-sans">Explore</span>
              </button>

              {/* Tab 2: Bookings (takes user directly to dashboard where the bookings reside!) */}
              <button 
                onClick={() => handleNavigate('dashboard')}
                className={`flex flex-col items-center justify-center transition-all group cursor-pointer relative ${
                  isTabActive('bookings') ? 'text-[#e2c399]' : 'text-[#998f83] hover:text-[#fedeb2]'
                }`}
              >
                <CalendarDays className={`w-5 h-5 group-active:scale-110 transition-transform duration-200 ${isTabActive('bookings') ? 'fill-current opacity-80' : ''}`} />
                
                {/* Visual pulse indicator dot as requested on bookings tab */}
                {bookings.length > 0 && bookings[0].status === 'confirmed' && (
                  <span className="absolute top-0 right-1 w-2 h-2 bg-[#e2c399] rounded-full animate-ping" />
                )}
                
                <span className="text-[9px] uppercase tracking-wider font-bold mt-1.5 font-sans">Bookings</span>
              </button>

              {/* Tab 3: Care Guide */}
              <button 
                onClick={() => handleNavigate('care-guide')}
                className={`flex flex-col items-center justify-center transition-all group cursor-pointer ${
                  isTabActive('care') ? 'text-[#e2c399]' : 'text-[#998f83] hover:text-[#fedeb2]'
                }`}
              >
                <BookOpen className={`w-5 h-5 group-active:scale-110 transition-transform duration-200 ${isTabActive('care') ? 'fill-current opacity-80' : ''}`} />
                <span className="text-[9px] uppercase tracking-wider font-bold mt-1.5 font-sans">Care Guide</span>
              </button>

              {/* Tab 4: Studio (routes directly to directions map!) */}
              <button 
                onClick={() => handleNavigate('directions')}
                className={`flex flex-col items-center justify-center transition-all group cursor-pointer ${
                  isTabActive('studio') ? 'text-[#e2c399]' : 'text-[#998f83] hover:text-[#fedeb2]'
                }`}
              >
                <Store className={`w-5 h-5 group-active:scale-110 transition-transform duration-200 ${isTabActive('studio') ? 'fill-current opacity-80' : ''}`} />
                <span className="text-[9px] uppercase tracking-wider font-bold mt-1.5 font-sans">Studio</span>
              </button>

            </nav>
          )}

        </PhoneSimulator>
      </main>

    </div>
  );
}
