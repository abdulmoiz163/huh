import React, { useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, Sparkles, Heart, Clock, ShieldCheck, Compass } from 'lucide-react';
import { AFTERCARE_RULES } from '../data';

export default function CareGuideScreen() {
  const [expandedRule, setExpandedRule] = useState<number | null>(0);
  
  // Interactive Retention Calculator States
  const [daysElapsed, setDaysElapsed] = useState<number>(7);
  const [skinType, setSkinType] = useState<'normal' | 'dry' | 'oily'>('normal');
  const [sleepStyle, setSleepStyle] = useState<'back' | 'side' | 'stomach'>('back');
  const [healthScore, setHealthScore] = useState<number | null>(null);
  const [customAdvice, setCustomAdvice] = useState<string>('');

  const handleRuleToggle = (index: number) => {
    setExpandedRule(expandedRule === index ? null : index);
  };

  const handleCalculateRetention = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple algorithmic health scoring
    let baseScore = 100;
    
    // Day deduction
    baseScore -= daysElapsed * 2.2;
    
    // Skin type impact
    if (skinType === 'oily') {
      baseScore -= 12;
    } else if (skinType === 'dry') {
      baseScore += 3;
    }

    // Sleep style impact
    if (sleepStyle === 'side') {
      baseScore -= 8;
    } else if (sleepStyle === 'stomach') {
      baseScore -= 18;
    }

    // Guard scores between 10% and 100%
    const finalScore = Math.max(10, Math.min(100, Math.round(baseScore)));
    setHealthScore(finalScore);

    // Dynamic luxury custom advice
    let advice = '';
    if (finalScore >= 85) {
      advice = "Stellar lash retention! Sleeping on your back is the single best way to protect your fans. Continue gentle daily spoolie brushing.";
    } else if (finalScore >= 65) {
      advice = "Your retention is healthy, but we recommend booking a Soft Volume infill in the next 5-7 days to replace natural shedding loops.";
    } else {
      advice = "Urgent infill recommended! Stomach sleeping and natural oils are breaking down your adhesive bonds. Consider a Silk pillowcase.";
    }
    
    if (skinType === 'oily' && finalScore >= 60) {
      advice += " Tip: Oily skin requires custom retention protection; apply organic foaming lash baths twice daily.";
    }

    setCustomAdvice(advice);
  };

  return (
    <div className="flex-1 overflow-y-auto pb-24 no-scrollbar bg-[#131313]">
      
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#131313]/90 backdrop-blur-md border-b border-[#e2c399]/20 flex justify-between items-center px-5 h-16 select-none">
        <h1 className="font-display text-[18px] font-semibold tracking-[0.25em] text-[#e2c399]">AV LASHES</h1>
        <div className="flex items-center gap-1.5 text-[#e2c399]">
          <ShieldCheck className="w-4 h-4" />
          <span className="font-sans text-[10px] uppercase tracking-widest font-bold">Care Playbook</span>
        </div>
      </header>

      <div className="px-5 mt-6 space-y-7">
        
        {/* Header Introduction Banner */}
        <section className="text-center space-y-1 py-1">
          <p className="font-sans text-[9px] font-black text-[#e2c399] uppercase tracking-[0.2em]">Therapeutic Aftercare</p>
          <h2 className="font-display text-xl font-bold text-white">Lash Health &amp; Retention</h2>
          <p className="text-xs text-[#d1c5b8] max-w-[90%] mx-auto leading-relaxed">
            Protect your luxurious investment. Follow our science-backed rules to guarantee 4-6 weeks of pristine retention.
          </p>
        </section>

        {/* Interactive Lash Health / Retention Calculator */}
        <section className="bg-[#1c1b1b] rounded-2xl p-5 border border-[#e2c399]/15 shadow-md space-y-4">
          <div className="flex items-center gap-2 border-b border-[#e2c399]/10 pb-2 text-[#e2c399]">
            <Compass className="w-4 h-4" />
            <h3 className="font-sans text-[10px] font-black uppercase tracking-wider">Retention Estimator</h3>
          </div>

          <form onSubmit={handleCalculateRetention} className="space-y-3.5 text-xs">
            
            {/* Range slider for days */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[#d1c5b8]">
                <span>Days since your last set/infill:</span>
                <span className="text-[#e2c399] font-bold">{daysElapsed} Days</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="28" 
                value={daysElapsed} 
                onChange={(e) => {
                  setDaysElapsed(Number(e.target.value));
                  setHealthScore(null);
                }}
                className="w-full accent-[#e2c399] h-1.5 bg-[#131313] rounded-lg cursor-pointer"
              />
            </div>

            {/* Selection skin type */}
            <div className="space-y-1.5">
              <span className="text-[#d1c5b8] block">Your Skin Profile:</span>
              <div className="grid grid-cols-3 gap-2">
                {(['dry', 'normal', 'oily'] as const).map(type => (
                  <button
                    type="button"
                    key={type}
                    onClick={() => {
                      setSkinType(type);
                      setHealthScore(null);
                    }}
                    className={`h-9 rounded-lg font-sans capitalize transition-all cursor-pointer border ${
                      skinType === type
                        ? 'bg-[#e2c399]/10 text-[#e2c399] border-[#e2c399]'
                        : 'bg-[#131313] text-[#998f83] border-[#e2c399]/5 hover:border-[#e2c399]/20'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Selection Sleep Style */}
            <div className="space-y-1.5">
              <span className="text-[#d1c5b8] block">Your Sleep Style:</span>
              <div className="grid grid-cols-3 gap-2">
                {(['back', 'side', 'stomach'] as const).map(style => (
                  <button
                    type="button"
                    key={style}
                    onClick={() => {
                      setSleepStyle(style);
                      setHealthScore(null);
                    }}
                    className={`h-9 rounded-lg font-sans capitalize transition-all cursor-pointer border ${
                      sleepStyle === style
                        ? 'bg-[#e2c399]/10 text-[#e2c399] border-[#e2c399]'
                        : 'bg-[#131313] text-[#998f83] border-[#e2c399]/5 hover:border-[#e2c399]/20'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-[#e2c399] text-[#402d0f] font-sans font-bold rounded-xl hover:opacity-90 active:scale-95 transition-all cursor-pointer shadow-md"
            >
              Analyze Retention Health
            </button>
          </form>

          {/* Calculator Output Display */}
          {healthScore !== null && (
            <div className="bg-[#131313] p-4 rounded-xl border border-[#e2c399]/20 space-y-2 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#998f83] uppercase tracking-wider">Lash Health Index</span>
                <span className={`text-sm font-black ${
                  healthScore >= 80 ? 'text-emerald-400' : healthScore >= 50 ? 'text-[#e2c399]' : 'text-rose-400'
                }`}>
                  {healthScore}% Healthy
                </span>
              </div>
              
              {/* Progress bar */}
              <div className="w-full h-2 bg-[#201f1f] rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-700 ${
                    healthScore >= 80 ? 'bg-emerald-400' : healthScore >= 50 ? 'bg-[#e2c399]' : 'bg-rose-400'
                  }`}
                  style={{ width: `${healthScore}%` }}
                />
              </div>

              <p className="text-[10px] text-[#d1c5b8] leading-relaxed pt-1 select-text">
                {customAdvice}
              </p>
            </div>
          )}
        </section>

        {/* Aftercare Rules Accordion */}
        <section className="space-y-3.5">
          <h3 className="font-sans text-[10px] font-black text-[#d1c5b8] uppercase tracking-widest px-1">Detailed Aftercare Rules</h3>
          
          <div className="space-y-3">
            {AFTERCARE_RULES.map((rule, idx) => {
              const isExpanded = expandedRule === idx;
              return (
                <div 
                  key={idx}
                  className="bg-[#201f1f]/50 border border-[#e2c399]/10 rounded-xl overflow-hidden transition-all"
                >
                  {/* Accordion header */}
                  <button
                    onClick={() => handleRuleToggle(idx)}
                    className="w-full p-4 flex justify-between items-center text-left hover:bg-[#201f1f]/80 active:bg-[#201f1f] transition-colors cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#e2c399]/10 flex items-center justify-center text-[#e2c399]">
                        <span className="text-[10px] font-black">{idx + 1}</span>
                      </div>
                      <span className="text-xs font-bold text-white font-display tracking-tight">{rule.title}</span>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-[#e2c399]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#998f83]" />
                    )}
                  </button>

                  {/* Accordion body content */}
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 border-t border-[#e2c399]/5 text-[11px] text-[#d1c5b8] leading-relaxed select-text bg-[#131313]/25 animate-slideDown">
                      {rule.description}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}
