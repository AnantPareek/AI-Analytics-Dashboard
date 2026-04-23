import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, DollarSign, Users, CreditCard, Sparkles, TrendingUp } from 'lucide-react';

const API_BASE = "http://127.0.0.1:8000/api";

function App() {
  const [kpis, setKpis] = useState(null);
  const [trends, setTrends] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/kpis`).then(res => res.json()).then(setKpis).catch(console.error);
    fetch(`${API_BASE}/trends`).then(res => res.json()).then(setTrends).catch(console.error);
    fetch(`${API_BASE}/category_distribution`).then(res => res.json()).then(setCategories).catch(console.error);
    fetch(`${API_BASE}/users`).then(res => res.json()).then(data => {
      setUsers(data);
      if(data.length > 0) setSelectedUser(data[0]);
    }).catch(console.error);
  }, []);

  useEffect(() => {
    if (selectedUser) {
      fetch(`${API_BASE}/recommendations/${selectedUser}`)
        .then(res => res.json())
        .then(data => setRecommendations(data.recommendations || []))
        .catch(console.error);
    }
  }, [selectedUser]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-8">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 tracking-tight">
            Nexus AI Analytics
          </h1>
          <p className="text-slate-400 mt-2 font-medium">Financial Insight & Prediction Dashboard</p>
        </div>
        <div className="flex items-center gap-4 bg-slate-900 p-3 rounded-xl border border-slate-800 shadow-lg">
          <span className="text-sm text-slate-400 font-medium">Simulate User:</span>
          <select 
            value={selectedUser} 
            onChange={(e) => setSelectedUser(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
          >
            {users.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </header>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <KpiCard icon={<DollarSign className="text-emerald-400" size={28} />} title="Total Volume" value={kpis ? `$${kpis.total_volume.toLocaleString(undefined, {maximumFractionDigits:0})}` : "..."} />
        <KpiCard icon={<Activity className="text-blue-400" size={28}/>} title="Transactions" value={kpis ? kpis.total_transactions.toLocaleString() : "..."} />
        <KpiCard icon={<Users className="text-purple-400" size={28}/>} title="Active Users" value={kpis ? kpis.unique_users.toLocaleString() : "..."} />
        <KpiCard icon={<CreditCard className="text-rose-400" size={28}/>} title="Avg. Transaction" value={kpis ? `$${kpis.avg_transaction.toFixed(2)}` : "..."} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-500/10 rounded-lg">
               <TrendingUp className="text-blue-400" />
            </div>
            <h2 className="text-xl font-semibold">Monthly Transaction Volume</h2>
          </div>
          <div className="flex-1 min-h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trends} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="timestamp" stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b'}} tickFormatter={(value) => `$${value/1000}k`} axisLine={false} tickLine={false} dx={-10} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.3)'}}
                  itemStyle={{color: '#38bdf8'}}
                  cursor={{stroke: '#334155', strokeWidth: 2}}
                />
                <Line type="monotone" dataKey="amount" name="Volume ($)" stroke="#38bdf8" strokeWidth={4} dot={{r: 4, fill: '#0f172a', stroke: '#38bdf8', strokeWidth: 2}} activeDot={{r: 6, fill: '#38bdf8', stroke: '#fff', strokeWidth: 2}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insights & Recommendations */}
        <div className="flex flex-col gap-8">
          <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-2xl border border-indigo-500/30 p-6 shadow-xl relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 p-4 opacity-5 transition-opacity group-hover:opacity-10 duration-500">
              <Sparkles size={180} />
            </div>
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="p-2 bg-indigo-500/20 rounded-lg">
                <Sparkles className="text-indigo-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">AI Predictive Insights</h2>
            </div>
            <div className="relative z-10">
              <p className="text-sm text-indigo-200/80 mb-5 leading-relaxed">
                Based on collaborative filtering, users with similar spending patterns to <strong className="text-white font-semibold">{selectedUser}</strong> also frequently transact with:
              </p>
              <div className="flex flex-col gap-3">
                {recommendations.length > 0 ? recommendations.map((rec, i) => (
                  <div key={i} className="bg-indigo-900/40 border border-indigo-500/20 p-3.5 rounded-xl flex justify-between items-center backdrop-blur-sm transition-colors hover:bg-indigo-800/40">
                    <span className="font-semibold text-indigo-50 text-base">{rec}</span>
                    <span className="text-xs font-semibold bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-full border border-indigo-500/30 tracking-wide uppercase">High Affinity</span>
                  </div>
                )) : <div className="text-indigo-300 text-sm italic">Loading recommendations...</div>}
              </div>
            </div>
          </div>
          
          {/* Categories Chart */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl flex-1 flex flex-col">
             <h2 className="text-xl font-semibold mb-6">Category Breakdown</h2>
             <div className="flex-1 w-full min-h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categories} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="category" type="category" stroke="#94a3b8" width={80} tick={{fill: '#94a3b8', fontSize: 13}} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px'}}/>
                  <Bar dataKey="amount" fill="#a78bfa" radius={[0, 6, 6, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ icon, title, value }) {
  return (
    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex items-center gap-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-slate-700">
      <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/50 shadow-inner">
        {icon}
      </div>
      <div>
        <h3 className="text-slate-400 text-sm font-semibold tracking-wide uppercase mb-1">{title}</h3>
        <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
      </div>
    </div>
  );
}

export default App;
