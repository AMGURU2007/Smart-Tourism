
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard: React.FC = () => {
  const visitorData = [
    { name: 'Taj Mahal', count: 4500, capacity: 5000 },
    { name: 'Gateway of India', count: 3200, capacity: 4000 },
    { name: 'Qutub Minar', count: 1800, capacity: 2500 },
    { name: 'Hampi', count: 900, capacity: 3000 },
    { name: 'Varanasi Ghats', count: 7500, capacity: 6000 },
  ];

  const categoryDistribution = [
    { name: 'Heritage', value: 40 },
    { name: 'Spiritual', value: 30 },
    { name: 'Nature', value: 20 },
    { name: 'Adventure', value: 10 },
  ];

  const COLORS = ['#FF9933', '#128807', '#000080', '#333333'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif text-slate-800">Admin Command Center</h2>
          <p className="text-slate-500">Pan-India Real-time Tourism Intelligence Node</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-100 flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-bold">System Online</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Tourists', value: '248,392', trend: '+12%', icon: 'fa-users', color: 'bg-blue-500' },
          { label: 'Alert Zones', value: '14', trend: '-2', icon: 'fa-triangle-exclamation', color: 'bg-red-500' },
          { label: 'Avg Density', value: '42%', trend: 'Stable', icon: 'fa-chart-area', color: 'bg-orange-500' },
          { label: 'Infrastructure', value: '98.2%', trend: '+0.5%', icon: 'fa-server', color: 'bg-emerald-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className={`w-10 h-10 ${stat.color} text-white rounded-lg flex items-center justify-center mb-4`}>
              <i className={`fa-solid ${stat.icon}`}></i>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase">{stat.label}</p>
            <div className="flex justify-between items-end mt-1">
              <h4 className="text-2xl font-bold text-slate-800">{stat.value}</h4>
              <span className={`text-[10px] font-bold px-2 py-1 rounded ${stat.trend.startsWith('+') ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6 uppercase tracking-wider text-sm">Site Capacity Utilization</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={visitorData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" />
                <Bar dataKey="count" fill="#FF9933" radius={[4, 4, 0, 0]} name="Current Visitors" />
                <Bar dataKey="capacity" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Safe Capacity" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6 uppercase tracking-wider text-sm">Sentiment & Interest Index</h3>
          <div className="h-80 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" align="center" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-800 uppercase tracking-wider text-sm">Real-time Anomaly Detection</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {[
            { zone: 'Varanasi Main Ghat', status: 'CRITICAL', msg: 'Capacity threshold exceeded (125%). Diversion protocols engaged.', time: '2m ago' },
            { zone: 'Goa Coastal Path', status: 'ALERT', msg: 'Sudden density increase detected near Baga. Updating route suggestions.', time: '15m ago' },
            { zone: 'Red Fort', status: 'STABLE', msg: 'Expected flow within optimal parameters.', time: '45m ago' }
          ].map((alert, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${alert.status === 'CRITICAL' ? 'bg-red-500 animate-ping' : alert.status === 'ALERT' ? 'bg-orange-500' : 'bg-emerald-500'}`}></div>
                <div>
                  <h5 className="text-sm font-bold text-slate-800">{alert.zone}</h5>
                  <p className="text-xs text-slate-500">{alert.msg}</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-slate-400">{alert.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
