
import React, { useState, useMemo } from 'react';
import { UserPreferences } from '../types';
import { INDIAN_STATES, INTEREST_CATEGORIES, UI_TRANSLATIONS } from '../constants';
import Button from './Button';

interface OnboardingProps {
  onComplete: (prefs: UserPreferences) => void;
  currentLang: 'en' | 'hi' | 'ta';
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, currentLang }) => {
  const [step, setStep] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [prefs, setPrefs] = useState<UserPreferences>({
    days: 3,
    interests: [],
    language: currentLang,
    state: '',
    crowdTolerance: 'medium',
  });

  const t = UI_TRANSLATIONS[currentLang];

  const filteredStates = INDIAN_STATES.filter(s => 
    s.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-[40px] shadow-2xl overflow-hidden mt-12 mb-12 border border-slate-100">
      <div className="bg-orange-500 h-2 flex transition-all duration-500">
        <div className="bg-emerald-600 h-full transition-all duration-700" style={{ width: `${(step / 4) * 100}%` }}></div>
      </div>
      
      <div className="p-10 md:p-16">
        {step === 1 && (
          <div className="animate-fade-in">
            <h2 className="text-4xl font-serif text-slate-900 mb-2">{t.selectState}</h2>
            <p className="text-slate-400 mb-10 text-sm font-medium">Step 1: Define your target geographical intelligence node.</p>
            
            <div className="relative mb-8">
              <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-slate-300"></i>
              <input 
                type="text"
                placeholder="Search State or UT..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-slate-700 font-medium"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[350px] overflow-y-auto p-2 scrollbar-hide">
              {filteredStates.map(state => (
                <button
                  key={state}
                  onClick={() => setPrefs({...prefs, state})}
                  className={`p-4 rounded-2xl border-2 transition-all text-xs font-black uppercase tracking-wider ${
                    prefs.state === state ? 'border-orange-500 bg-orange-50 text-orange-600 shadow-md' : 'border-slate-50 bg-slate-50/50 hover:bg-slate-100 text-slate-500'
                  }`}
                >
                  {state}
                </button>
              ))}
            </div>

            <div className="mt-12 flex justify-end">
              <Button onClick={() => setStep(2)} disabled={!prefs.state}>Continue</Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
             <h2 className="text-4xl font-serif text-slate-900 mb-2">Parameters</h2>
             <p className="text-slate-400 mb-10 text-sm font-medium">Step 2: Define trip velocity and crowd thresholds.</p>
             
             <div className="space-y-10">
               <div>
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Duration (Days)</label>
                 <div className="flex items-center gap-6">
                   <input type="range" min="1" max="14" value={prefs.days} onChange={(e) => setPrefs({...prefs, days: parseInt(e.target.value)})} className="flex-1 accent-orange-500" />
                   <span className="text-3xl font-black text-orange-500">{prefs.days}</span>
                 </div>
               </div>

               <div>
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Density Tolerance</label>
                 <div className="grid grid-cols-3 gap-4">
                   {['low', 'medium', 'high'].map(lvl => (
                     <button 
                       key={lvl}
                       onClick={() => setPrefs({...prefs, crowdTolerance: lvl as any})}
                       className={`p-4 rounded-2xl border-2 text-[10px] font-black uppercase ${prefs.crowdTolerance === lvl ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-slate-50 bg-slate-50 text-slate-400'}`}
                     >
                       {lvl}
                     </button>
                   ))}
                 </div>
               </div>
             </div>

             <div className="mt-16 flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                <Button onClick={() => setStep(3)}>Next</Button>
             </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <h2 className="text-4xl font-serif text-slate-900 mb-10">Select Interest Clusters</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {INTEREST_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setPrefs({
                    ...prefs,
                    interests: prefs.interests.includes(cat.id) ? prefs.interests.filter(i => i !== cat.id) : [...prefs.interests, cat.id]
                  })}
                  className={`p-6 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all ${
                    prefs.interests.includes(cat.id) ? 'border-orange-500 bg-orange-50' : 'border-slate-50 bg-slate-50/50'
                  }`}
                >
                  <span className="text-4xl">{cat.icon}</span>
                  <span className="text-[10px] font-black uppercase text-slate-600">{cat.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-16 flex justify-between">
                <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                <Button onClick={() => onComplete(prefs)} disabled={prefs.interests.length === 0}>{t.generate}</Button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
