
import React, { useState, useMemo } from 'react';
import { UserPreferences } from './types';
import { UI_TRANSLATIONS, LANGUAGES } from './constants';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import Assistant from './components/Assistant';

const App: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'hi' | 'ta'>('en');
  const [view, setView] = useState<'onboarding' | 'dashboard' | 'admin'>('onboarding');
  const [prefs, setPrefs] = useState<UserPreferences | null>(null);

  const t = useMemo(() => UI_TRANSLATIONS[lang], [lang]);

  const handleOnboardingComplete = (preferences: UserPreferences) => {
    setPrefs({ ...preferences, language: lang });
    setView('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-40 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setView('onboarding')}>
            <div className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-lg shadow-lg">
              <i className="fa-solid fa-dharmachakra text-orange-500 text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 leading-none">{t.title}</h1>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">{t.subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value as any)}
              className="text-xs font-bold border border-slate-200 rounded-lg px-2 py-1 bg-slate-50 outline-none"
            >
              {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
            <div className="hidden md:flex gap-6 mr-6">
              <button onClick={() => setView('dashboard')} className={`text-xs font-bold uppercase ${view === 'dashboard' ? 'text-orange-600' : 'text-slate-400'}`}>Tourist Hub</button>
              <button onClick={() => setView('admin')} className={`text-xs font-bold uppercase ${view === 'admin' ? 'text-orange-600' : 'text-slate-400'}`}>Admin Logic</button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pb-24">
        {view === 'onboarding' && <Onboarding currentLang={lang} onComplete={handleOnboardingComplete} />}
        {view === 'dashboard' && prefs && <Dashboard prefs={{...prefs, language: lang}} />}
        {view === 'admin' && <AdminDashboard />}
      </main>

      <Assistant currentLang={lang} />
    </div>
  );
};

export default App;
