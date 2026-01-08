
import React, { useState, useEffect, useMemo } from 'react';
import { UserPreferences, ItineraryItem } from '../types';
import { generateSmartItinerary } from '../services/geminiService';
import { UI_TRANSLATIONS } from '../constants';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';
import Button from './Button';

interface DashboardProps {
  prefs: UserPreferences;
}

const Dashboard: React.FC<DashboardProps> = ({ prefs }) => {
  const [loading, setLoading] = useState(true);
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);
  const [activeTab, setActiveTab] = useState<'itinerary' | 'logic' | 'heatmap'>('itinerary');
  
  const t = useMemo(() => UI_TRANSLATIONS[prefs.language], [prefs.language]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await generateSmartItinerary(prefs);
      setItinerary(data);
      setLoading(false);
    };
    loadData();
  }, [prefs.state, prefs.language]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <div className="w-24 h-24 border-4 border-slate-100 border-t-orange-500 rounded-full animate-spin"></div>
        <p className="mt-8 text-slate-500 font-bold uppercase tracking-widest text-xs">Simulating AI Decongestion Strategy for {prefs.state}...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-serif text-slate-800">{prefs.state} Intelligence Report</h2>
          <div className="flex gap-2 mt-2">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full border border-emerald-200 uppercase">{t.equityBadge}</span>
            <span className="px-3 py-1 bg-orange-100 text-orange-700 text-[10px] font-bold rounded-full border border-orange-200 uppercase">{t.decongestion}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="flex border-b border-slate-100">
              {['itinerary', 'logic', 'heatmap'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`flex-1 py-5 text-[10px] font-black uppercase tracking-[0.2em] transition-all ${activeTab === tab ? 'text-orange-500 bg-orange-50/50' : 'text-slate-400 hover:bg-slate-50'}`}
                >
                  {t[tab] || tab}
                </button>
              ))}
            </div>

            <div className="p-8">
              {activeTab === 'itinerary' && (
                <div className="space-y-12">
                  {itinerary.map((item, idx) => (
                    <div key={idx} className="relative group">
                      <div className="absolute -left-4 top-0 bottom-0 w-1 bg-slate-50 rounded group-hover:bg-orange-100 transition-colors"></div>
                      <div className="flex gap-6">
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] font-black text-slate-400 mb-2">{item.time}</span>
                          <div className={`w-3 h-3 rounded-full ${item.type === 'Famous' ? 'bg-red-500' : item.type === 'Moderate' ? 'bg-orange-400' : 'bg-emerald-500'} shadow-sm`}></div>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="text-xl font-bold text-slate-800">{item.location}</h4>
                            <span className={`px-2 py-1 text-[9px] font-bold rounded ${item.type === 'Hidden' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                              {item.type}
                            </span>
                          </div>
                          <p className="text-slate-500 text-sm mb-4 leading-relaxed">{item.activity}</p>
                          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Decision Engine Insight</p>
                            <p className="text-xs italic text-slate-600">"{item.logic}"</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'heatmap' && (
                <div className="h-[500px] w-full bg-slate-900 rounded-3xl relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 opacity-40">
                    <img src={`https://picsum.photos/seed/${prefs.state}/800/600`} className="w-full h-full object-cover grayscale" />
                  </div>
                  <div className="z-10 text-center">
                    <div className="w-24 h-24 bg-red-500/20 rounded-full blur-3xl animate-pulse mx-auto"></div>
                    <p className="text-white text-xs font-bold uppercase tracking-widest mt-4">Interactive Density Overlay Active</p>
                    <p className="text-slate-400 text-[10px] mt-2">Mapping {itinerary.length} Heritage Clusters in {prefs.state}</p>
                  </div>
                </div>
              )}

              {activeTab === 'logic' && (
                <div className="space-y-6">
                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                    <h5 className="text-xs font-black uppercase text-slate-500 mb-4 tracking-widest">Weight Distribution</h5>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-[10px] font-bold mb-1"><span>Crowd Avoidance</span><span>60%</span></div>
                        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-orange-500" style={{width: '60%'}}></div></div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[10px] font-bold mb-1"><span>Cultural Equity / Diversity</span><span>30%</span></div>
                        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-emerald-500" style={{width: '30%'}}></div></div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[10px] font-bold mb-1"><span>Travel Efficiency</span><span>10%</span></div>
                        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-blue-500" style={{width: '10%'}}></div></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="w-full lg:w-80 space-y-6">
          <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl">
            <h3 className="text-xs font-black uppercase tracking-widest mb-6 text-slate-400">Demand Forecast</h3>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={itinerary.map(i => ({ x: i.time, y: i.crowdLevel }))}>
                  <defs>
                    <linearGradient id="colorY" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="y" stroke="#f97316" fillOpacity={1} fill="url(#colorY)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
             <h3 className="text-xs font-black uppercase tracking-widest mb-4">Destination Diversity</h3>
             <div className="grid grid-cols-2 gap-3">
               <div className="p-3 bg-red-50 rounded-xl border border-red-100">
                 <p className="text-[8px] font-bold text-red-400 uppercase">Famous Sites</p>
                 <p className="text-lg font-black text-red-700">{itinerary.filter(i => i.type === 'Famous').length}</p>
               </div>
               <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                 <p className="text-[8px] font-bold text-emerald-400 uppercase">Hidden Gems</p>
                 <p className="text-lg font-black text-emerald-700">{itinerary.filter(i => i.type === 'Hidden').length}</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
