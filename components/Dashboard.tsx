import React, { useEffect, useState } from 'react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { Heart, Activity, Moon, Droplets, Pill, TrendingUp, Lock, Sparkles, ArrowUpRight, Thermometer, Scale, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { generateWellnessTip } from '../services/geminiService';

const data = [
  { name: 'Mon', heartRate: 72, sys: 120, dia: 80, sleep: 6.5 },
  { name: 'Tue', heartRate: 75, sys: 122, dia: 82, sleep: 7.0 },
  { name: 'Wed', heartRate: 71, sys: 118, dia: 79, sleep: 7.5 },
  { name: 'Thu', heartRate: 78, sys: 125, dia: 85, sleep: 5.5 },
  { name: 'Fri', heartRate: 74, sys: 121, dia: 81, sleep: 8.0 },
  { name: 'Sat', heartRate: 69, sys: 119, dia: 78, sleep: 8.5 },
  { name: 'Sun', heartRate: 72, sys: 120, dia: 80, sleep: 7.2 },
];

const Dashboard: React.FC = () => {
  const [wellnessTip, setWellnessTip] = useState<string>("Loading daily insight...");
  
  useEffect(() => {
    generateWellnessTip().then(setWellnessTip);
  }, []);

  return (
    <div className="space-y-10 animate-fade-in pb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Health Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back, John. Your vitals are looking good today.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/records" className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors shadow-sm flex items-center">
            My Records
          </Link>
          <Link to="/doctors" className="px-4 py-2.5 bg-brand-600 text-white rounded-xl text-sm font-bold hover:bg-brand-700 shadow-lg shadow-brand-500/25 transition-all flex items-center">
            New Consultation
          </Link>
        </div>
      </div>

      {/* AI Insight Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-brand-900 rounded-2xl p-1 shadow-lg">
        <div className="bg-slate-800/50 rounded-xl p-6 flex items-start gap-4 relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 opacity-5 -mr-10 -mt-10 text-white">
            <Activity size={200} />
          </div>
          <div className="bg-brand-500/20 p-3 rounded-xl backdrop-blur-md border border-brand-500/30 flex-shrink-0">
            <Sparkles size={24} className="text-brand-400" />
          </div>
          <div className="z-10">
            <h3 className="text-brand-300 font-bold text-sm tracking-wider uppercase mb-1">Daily AI Insight</h3>
            <p className="text-white text-lg font-medium leading-relaxed">{wellnessTip}</p>
          </div>
        </div>
      </div>

      {/* Health Stats Scroll (Glassmorphism) */}
      <div>
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-lg font-bold text-gray-900">Current Vitals</h2>
          <span className="text-xs font-medium text-gray-500">Scroll for more &rarr;</span>
        </div>
        <div className="w-full overflow-x-auto pb-8 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide">
          <div className="flex gap-5 min-w-max md:min-w-0">
            <GlassStatCard 
              title="Heart Rate" 
              value="72" 
              unit="bpm" 
              timestamp="2m ago"
              icon={<Heart className="text-white" size={24} fill="rgba(255,255,255,0.2)" />}
              gradient="from-rose-500 to-pink-600"
              shadow="shadow-rose-500/30"
            />
            <GlassStatCard 
              title="Blood Pressure" 
              value="120/80" 
              unit="mmHg" 
              timestamp="1h ago"
              icon={<Activity className="text-white" size={24} />}
              gradient="from-blue-500 to-cyan-600"
              shadow="shadow-blue-500/30"
            />
            <GlassStatCard 
              title="Weight" 
              value="74.5" 
              unit="kg" 
              timestamp="1d ago"
              icon={<Scale className="text-white" size={24} />}
              gradient="from-emerald-500 to-green-600"
              shadow="shadow-emerald-500/30"
            />
            <GlassStatCard 
              title="Temperature" 
              value="98.6" 
              unit="°F" 
              timestamp="Just now"
              icon={<Thermometer className="text-white" size={24} />}
              gradient="from-orange-500 to-amber-600"
              shadow="shadow-orange-500/30"
            />
          </div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <div>
               <h3 className="font-bold text-gray-900">Heart Rate Trend</h3>
               <p className="text-xs text-gray-400">Last 7 Days</p>
            </div>
            <div className="bg-gray-50 px-3 py-1 rounded-lg text-xs font-medium text-gray-600">
              Avg: 73 bpm
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="heartRate" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorHr)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-6">
             <div>
               <h3 className="font-bold text-gray-900">Blood Pressure</h3>
               <p className="text-xs text-gray-400">Systolic & Diastolic</p>
            </div>
             <div className="flex gap-3 text-xs font-medium">
                <span className="flex items-center gap-1.5 text-gray-600"><div className="w-2 h-2 rounded-full bg-brand-500"></div> Sys</span>
                <span className="flex items-center gap-1.5 text-gray-600"><div className="w-2 h-2 rounded-full bg-indigo-500"></div> Dia</span>
             </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} domain={[60, 140]} />
                <RechartsTooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="sys" stroke="#0ea5e9" strokeWidth={3} dot={{r: 4, fill: '#0ea5e9', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
                <Line type="monotone" dataKey="dia" stroke="#6366f1" strokeWidth={3} dot={{r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Locked Premium Section with Glassmorphism */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-white group">
        {/* Locked Overlay */}
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-6 transition-all duration-500 group-hover:bg-white/70">
          <div className="text-center max-w-md mx-auto animate-fade-in-up">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-amber-500/30 transform group-hover:scale-110 transition-transform duration-300">
              <Lock size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Unlock Health Predictions</h3>
            <p className="text-gray-600 text-sm mb-8 leading-relaxed">
              Get AI-powered forecasts about your future health trends. Our premium model analyzes 50+ biomarkers to predict risks before they happen.
            </p>
            <Link to="/premium" className="inline-flex items-center gap-2 px-8 py-3.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-xl shadow-gray-900/20 hover:-translate-y-1">
              <Sparkles size={18} className="text-amber-400" />
              Upgrade to Premium
              <ArrowUpRight size={18} className="opacity-60" />
            </Link>
          </div>
        </div>
        
        {/* Blurred Background Content (Simulated) */}
        <div className="p-8 opacity-30 filter blur-sm pointer-events-none select-none bg-gray-50">
          <div className="flex justify-between items-center mb-8">
             <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
               <Sparkles className="text-purple-600" /> Predictive Analysis
             </h3>
             <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">BETA</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Mock Cards */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-gray-200">
                <div className="h-4 w-24 bg-gray-200 rounded mb-4"></div>
                <div className="h-8 w-16 bg-gray-300 rounded mb-2"></div>
                <div className="h-3 w-32 bg-gray-100 rounded"></div>
              </div>
            ))}
          </div>
          <div className="mt-8 h-48 bg-white rounded-xl border border-gray-200 w-full"></div>
        </div>
      </div>

      {/* Upcoming Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-6">Treatment Adherence</h3>
            <div className="h-52">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                    <RechartsTooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="sleep" fill="#818cf8" radius={[6, 6, 0, 0]} name="Sleep Hours" barSize={32} />
                 </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-900">Medications</h3>
              <button className="text-brand-600 text-xs font-bold hover:underline">View All</button>
            </div>
            <div className="space-y-4">
               <MedicationItem name="Metformin" dose="500mg" time="2:00 PM" status="Upcoming" />
               <MedicationItem name="Lisinopril" dose="10mg" time="8:00 PM" status="Upcoming" />
               <MedicationItem name="Vitamin D" dose="1000IU" time="8:00 AM" status="Taken" />
            </div>
         </div>
      </div>
    </div>
  );
};

const GlassStatCard = ({ icon, title, value, unit, timestamp, gradient, shadow }: any) => (
  <div className={`w-[280px] md:w-[320px] flex-shrink-0 p-6 rounded-3xl shadow-xl ${shadow} bg-gradient-to-br ${gradient} text-white relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300`}>
     {/* Glass Effect Overlay */}
     <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]"></div>
     
     {/* Decorative Circles */}
     <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/20 blur-3xl group-hover:bg-white/30 transition-colors"></div>
     <div className="absolute -left-6 -bottom-6 w-24 h-24 rounded-full bg-black/10 blur-2xl"></div>

     <div className="relative z-10">
        <div className="flex justify-between items-start mb-8">
           <div className="p-3.5 bg-white/20 rounded-2xl backdrop-blur-md shadow-sm border border-white/10">
              {icon}
           </div>
           <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/20 rounded-full backdrop-blur-md border border-white/5 shadow-sm">
              <Clock size={11} className="text-white/80" />
              <span className="text-[10px] font-medium text-white/90">{timestamp}</span>
           </div>
        </div>
        
        <div>
           <p className="text-white/90 text-sm font-semibold mb-1 ml-1 text-shadow-sm">{title}</p>
           <div className="flex items-baseline gap-1.5">
              <h3 className="text-4xl font-bold tracking-tight text-white drop-shadow-md">{value || "--"}</h3>
              <span className="text-sm font-medium text-white/70">{unit}</span>
           </div>
        </div>
     </div>
  </div>
);

const MedicationItem = ({ name, dose, time, status }: any) => (
  <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-md transition-all group">
    <div className="flex items-center gap-4">
      <div className={`p-2.5 rounded-lg ${status === 'Taken' ? 'bg-green-100 text-green-600' : 'bg-brand-100 text-brand-600'} group-hover:scale-110 transition-transform`}>
        <Pill size={18} />
      </div>
      <div>
        <p className="font-bold text-gray-900 text-sm">{name}</p>
        <p className="text-xs text-gray-500">{dose}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="text-sm font-bold text-gray-700">{time}</p>
      <p className={`text-[10px] font-bold uppercase tracking-wider ${status === 'Taken' ? 'text-green-600' : 'text-amber-600'}`}>{status}</p>
    </div>
  </div>
);

export default Dashboard;