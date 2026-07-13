import React, { useState } from 'react';
import { MapPin, ArrowRight, Award, DollarSign, Clock, HelpCircle, X, Sparkles, Star } from 'lucide-react';
import { Service, ActiveScreen } from '../types';
import { SERVICES } from '../data';

interface ExploreScreenProps {
  onNavigate: (screen: ActiveScreen) => void;
  onSelectService: (service: Service) => void;
}

export default function ExploreScreen({ onNavigate, onSelectService }: ExploreScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'classic' | 'volume' | 'infills' | 'care'>('all');
  const [showPortfolio, setShowPortfolio] = useState(false);

  // Filter services by category
  const filteredServices = SERVICES.filter(service => {
    if (selectedCategory === 'all') return true;
    return service.category === selectedCategory;
  });

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'classic', label: 'Classic Sets' },
    { id: 'volume', label: 'Volume Sets' },
    { id: 'infills', label: 'Infills' },
    { id: 'care', label: 'Lash Care' },
  ];

  const handleBook = (service: Service) => {
    onSelectService(service);
    onNavigate('select-slot');
  };

  const portfolioItems = [
    {
      title: '1D Classic Elegance',
      subtitle: 'Clean & Defined definition',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZSg4G9P0CcagxBAOTaaMptbJ3i_MdM757dmbEwy30xggIhlVnkeNccRN2YN3qBYR_y_78E-usP-kGA7H9DZ_RrImTCF_Iefil8iPwLDkB1OXDzUZ49hb0OiYJNsR1OOLHKmstirSKxx3QTpX8oU21B-CW8XR0BR-6REjmDBxRTpgcnvDgQNbVM6V-seGlucYxwT7s6zg3WB8Tj2BVF6NcPH_-tAICDnzzRgfheTP4bPo0iwjwSApe5Y1wU0Xs2at4_cpzufA_4I1K'
    },
    {
      title: 'Soft Volume (5D Fan)',
      subtitle: 'Fluffy hybrid texture',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALF46-88U8WEK4pW_hmiFUn-WwrlRUyHGN4pbmqLopL7-R6tJzyejH09fNU7F1pL0ley8wPHRAmf5YlkMvVJIGUpns2xTEj8OOLEf7zEHehNqr7hRPuXkwA4961ExLvX6higtOU8PJDScTD7qFT7YVbB2czoYrPCejtXGioC6ySfURaIEK_alTy1pac80aMIxqcHdsgYkom8PbahJhnR0H37GmzUBgAokTfzkzUIEdYMASpdWXRPEE9frPwghx0Q71tfw-3faKor45'
    },
    {
      title: 'Mega Volume Luxe',
      subtitle: 'Extreme dark-intensity',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYx-IhZhCRcn3xM6SZc9-GedudyrpTpDSm1PbfH4G6NxRe8IpCt9jILOf5LkrTGySzoiwwqL4dmyJxMDHDVrgSF0DUBHPukVVAFUC--6uN4BqSKr99MO4WcXOLB8C_5JMxiTbe6ukAcihsahpkQLRwjZK8i-6VtMsteSqxvGcFah5a7x3IBXQm_vpldoCLg0ExqFzGBxKGnWnVHtrpgoe5klfow22tqLdz4rQmV4c2It1-E8gchTMU8iDRJ3pUePQMP2sdMihnrkLg'
    },
    {
      title: 'Ethereal Wispy Set',
      subtitle: 'Kim-K inspired spikes',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVtLsl1WuUDl8cQxBQ9lNW7S14wcwQbPjWf3Ez7XlM52MaLv7Mzg4zl7Av2A1UCt3ICSL6C0wz2JlBDhA6-sXv34RqxtfvKF2DIM7dC6JovCDPa_TqqMZMxDDpC48zdEVn0DccFpUdgW1Y9qnM4ML6Vo-v5UHElGIeR3P5bJU23YJTj3MnuVeMEz5GxieSL3BgLinN1sLSsBXR7fccFogJP9Lyyh_IU2H7S92_kF0sLWEqn0E_4OWP86OkI9ghkvP5gD53Z3klfgs0'
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-24 no-scrollbar bg-[#131313]">
      
      {/* Top App Bar */}
      <header className="sticky top-0 z-40 bg-[#131313]/90 backdrop-blur-md border-b border-[#e2c399]/20 flex justify-between items-center px-5 h-16 select-none">
        <h1 className="font-display text-[20px] font-semibold tracking-[0.25em] text-[#e2c399]">AV LASHES</h1>
        
        <div className="flex items-center gap-1 text-[#e2c399]">
          <MapPin className="w-3.5 h-3.5" />
          <span className="font-sans text-[10px] uppercase tracking-widest font-bold">Coventry, CV6</span>
        </div>
      </header>

      <div className="px-5 mt-6 space-y-6">
        
        {/* Editorial Promo Banner */}
        <section>
          <div className="relative w-full h-[220px] rounded-2xl overflow-hidden border border-[#e2c399]/15 shadow-lg group">
            <div className="absolute inset-0 z-0 transition-transform duration-700 ease-out group-hover:scale-105">
              <img 
                className="w-full h-full object-cover opacity-60" 
                alt="Luxury eyelash extensions model" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSFo8B3hWmWq8kQ1T22qABnAeDGQHz_FMpMuxiQNJXWg8yFkCIEuSLGkP0ofq80b9TJKM15lH7f_9vHTZoq5cQWR4utjEsqwRcYYAaP5B6lepTUP_DC5SNt22J0baZVvjJ4FsVv7g32YdcHXNHLUGDTB9Ciulcl5MBeZCYqySFpCpoMrG4ZCbYv-z65RkazzCN3bqe6uhBYqCCh9ceR_x_2g_phq-eOUM2-pmtZkCSeTWNzHiE96XjPcRVxHBR8T_iSYU2ZQOC0mW1"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#131313] via-[#131313]/30 to-transparent" />
            
            <div className="absolute bottom-0 left-0 p-5 z-20 space-y-2">
              <h2 className="font-display text-lg font-bold text-[#e5e2e1] leading-snug max-w-[85%]">
                Redefining beauty, one lash at a time.
              </h2>
              <button 
                onClick={() => setShowPortfolio(true)}
                className="inline-flex items-center gap-1.5 text-[#e2c399] font-sans text-xs font-bold hover:opacity-80 transition-opacity uppercase tracking-wider cursor-pointer"
              >
                Explore Portfolio <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Category Switcher */}
        <section className="overflow-x-auto -mx-5 px-5 pb-2 no-scrollbar">
          <div className="flex gap-2.5 whitespace-nowrap">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold transition-all cursor-pointer border ${
                  selectedCategory === cat.id
                    ? 'bg-[#e2c399] text-[#402d0f] border-[#e2c399] shadow-md shadow-[#e2c399]/10'
                    : 'bg-[#1c1b1b] text-[#d1c5b8] border-[#e2c399]/10 hover:border-[#e2c399]/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Services List */}
        <section className="space-y-5">
          {filteredServices.map(service => (
            <div 
              key={service.id}
              className={`bg-[#201f1f]/60 backdrop-blur-md rounded-2xl p-5 flex gap-4 items-center relative transition-all border ${
                service.popular 
                  ? 'border-[#e2c399] bg-[#2a2a2a]/30 shadow-lg' 
                  : 'border-[#e2c399]/15'
              }`}
            >
              {service.popular && (
                <span className="absolute -top-3.5 left-5 bg-[#e2c399] text-[#402d0f] text-[9px] font-black px-3 py-1 rounded-full tracking-wider uppercase shadow-md flex items-center gap-1 z-20">
                  <Star className="w-3 h-3 fill-current" /> Most Popular
                </span>
              )}

              <div className="flex-1 space-y-1">
                <h3 className="font-display text-base font-bold text-[#e5e2e1]">{service.name}</h3>
                
                <div className="flex items-center gap-3 text-[#e2c399] font-sans text-[10px] font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1">
                    <DollarSign className="w-3 h-3 shrink-0" />
                    <span>£{service.price}</span>
                  </span>
                  <span className="text-[#998f83]/30">•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 shrink-0" />
                    <span>{service.duration}</span>
                  </span>
                </div>
                
                <p className="text-[#d1c5b8] font-sans text-[11px] leading-relaxed line-clamp-2 pt-1 pb-3">
                  {service.description}
                </p>

                <button 
                  onClick={() => handleBook(service)}
                  className={`px-5 py-2 rounded-full font-sans text-xs font-bold transition-all cursor-pointer ${
                    service.popular
                      ? 'bg-[#e2c399] text-[#402d0f] hover:opacity-90 shadow-md shadow-[#e2c399]/10'
                      : 'border border-[#e2c399] text-[#e2c399] hover:bg-[#e2c399]/10'
                  }`}
                >
                  Book
                </button>
              </div>

              {/* Lash Thumbnail */}
              <div className="w-[88px] h-[88px] rounded-xl overflow-hidden border border-[#e2c399]/20 shrink-0 bg-black/20">
                <img 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
                  alt={service.name} 
                  src={service.image}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ))}
        </section>

        {/* Aesthetic filler */}
        <section className="text-center py-6 opacity-40 select-none">
          <p className="font-display italic text-xs tracking-wider text-[#e2c399]">Artistry in every blink.</p>
        </section>

      </div>

      {/* Portfolio Overlay Modal */}
      {showPortfolio && (
        <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col animate-fadeIn">
          {/* Portfolio Header */}
          <header className="px-5 h-16 border-b border-[#e2c399]/10 flex justify-between items-center bg-[#131313]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#e2c399]" />
              <h3 className="font-display text-base font-bold text-[#e5e2e1]">Studio Lookbook</h3>
            </div>
            <button 
              onClick={() => setShowPortfolio(false)}
              className="w-9 h-9 bg-[#201f1f] rounded-full flex items-center justify-center border border-[#e2c399]/10 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </header>

          {/* Portfolio Grid */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 no-scrollbar">
            <p className="text-xs text-[#d1c5b8] leading-relaxed text-center max-w-[90%] mx-auto pb-2">
              Step into high-luxury eyelash artistry. Every set is meticulously tailored to map your unique bone structure and eye shape.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {portfolioItems.map((item, index) => (
                <div key={index} className="bg-[#201f1f] rounded-xl overflow-hidden border border-[#e2c399]/10 group flex flex-col">
                  <div className="aspect-square w-full bg-black/30 overflow-hidden relative">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-60" />
                  </div>
                  <div className="p-3 space-y-0.5 mt-auto">
                    <h4 className="font-display text-xs font-semibold text-white leading-tight">{item.title}</h4>
                    <p className="text-[10px] text-[#e2c399] font-sans">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#1c1b1b] rounded-xl p-4 text-center border border-dashed border-[#e2c399]/25 mt-4 space-y-2">
              <h4 className="font-display text-sm font-semibold text-white">Inspired by these lashes?</h4>
              <p className="text-[10px] text-[#d1c5b8]">Book a custom session with Master Artist Amalia Vasile today.</p>
              <button 
                onClick={() => {
                  setShowPortfolio(false);
                  setSelectedCategory('all');
                }}
                className="h-8 px-4 bg-[#e2c399] text-[#402d0f] rounded-full font-sans text-[10px] uppercase font-black tracking-wider cursor-pointer"
              >
                Go Book a Ritual
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
