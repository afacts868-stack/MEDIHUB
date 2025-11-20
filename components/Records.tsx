import React, { useState } from 'react';
import { FileText, Download, Pill, Clock, AlertCircle, FileCheck, Activity, Calendar, ChevronRight, Filter } from 'lucide-react';

const Records: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'history' | 'labs' | 'meds'>('history');

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Records</h1>
          <p className="text-gray-500">Manage your medical history, test results, and prescriptions.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="h-10 w-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold border-2 border-white shadow-sm">
             JD
           </div>
           <div className="text-sm">
             <p className="font-bold text-gray-900">John Doe</p>
             <p className="text-gray-500">ID: #MC-884291</p>
           </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-full md:w-auto inline-flex">
        <TabButton 
          active={activeTab === 'history'} 
          onClick={() => setActiveTab('history')} 
          icon={<Clock size={16} />}
          label="Timeline" 
        />
        <TabButton 
          active={activeTab === 'labs'} 
          onClick={() => setActiveTab('labs')} 
          icon={<FileText size={16} />}
          label="Lab Results" 
        />
        <TabButton 
          active={activeTab === 'meds'} 
          onClick={() => setActiveTab('meds')} 
          icon={<Pill size={16} />}
          label="Prescriptions" 
        />
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm min-h-[500px] p-6 md:p-8">
        
        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="space-y-8">
             <div className="flex justify-between items-center">
               <h3 className="text-lg font-bold text-gray-900">Medical Timeline</h3>
               <button className="text-sm text-brand-600 font-bold hover:underline">Export PDF</button>
             </div>
             
             <div className="relative border-l-2 border-gray-100 ml-3 space-y-8">
                <TimelineItem 
                  date="Oct 24, 2024"
                  title="Annual Physical Checkup"
                  doctor="Dr. Sarah Jenkins"
                  desc="Routine checkup. Blood pressure slightly elevated. Recommended low-sodium diet."
                  type="visit"
                />
                <TimelineItem 
                  date="Aug 12, 2024"
                  title="Viral Infection"
                  doctor="Dr. Michael Chen"
                  desc="Patient presented with fever and cough. Prescribed antibiotics and rest."
                  type="sickness"
                />
                <TimelineItem 
                  date="Feb 10, 2024"
                  title="Flu Vaccination"
                  doctor="MediConnect Clinic"
                  desc="Administered seasonal influenza vaccine. No adverse reactions."
                  type="vaccine"
                />
             </div>
          </div>
        )}

        {/* Lab Results Tab */}
        {activeTab === 'labs' && (
          <div className="space-y-6">
             <div className="flex justify-between items-center">
               <h3 className="text-lg font-bold text-gray-900">Recent Test Results</h3>
               <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-semibold transition-colors">
                  <Filter size={16} /> Filter
               </button>
             </div>

             <div className="grid gap-4">
               <LabResultCard 
                 name="Comprehensive Metabolic Panel"
                 date="Oct 25, 2024"
                 doctor="Dr. Sarah Jenkins"
                 status="Normal"
               />
               <LabResultCard 
                 name="Lipid Panel"
                 date="Oct 25, 2024"
                 doctor="Dr. Sarah Jenkins"
                 status="Warning"
                 notes="LDL Cholesterol is slightly high (135 mg/dL)."
               />
               <LabResultCard 
                 name="Complete Blood Count (CBC)"
                 date="Aug 12, 2024"
                 doctor="Dr. Michael Chen"
                 status="Normal"
               />
             </div>
          </div>
        )}

        {/* Medications Tab */}
        {activeTab === 'meds' && (
          <div className="space-y-6">
             <div className="flex justify-between items-center">
               <h3 className="text-lg font-bold text-gray-900">Active Prescriptions</h3>
               <button className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-bold hover:bg-brand-700 shadow-md shadow-brand-500/20 transition-all">
                 + New Request
               </button>
             </div>
             
             <div className="grid md:grid-cols-2 gap-4">
                <PrescriptionCard 
                  name="Lisinopril"
                  dosage="10mg"
                  freq="Once daily"
                  doctor="Dr. Sarah Jenkins"
                  refills={2}
                  image="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=100&h=100"
                />
                 <PrescriptionCard 
                  name="Metformin"
                  dosage="500mg"
                  freq="Twice daily with meals"
                  doctor="Dr. Michael Chen"
                  refills={0}
                  image="https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=100&h=100"
                  warning="Refill needed"
                />
             </div>
          </div>
        )}

      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, label, icon }: any) => (
  <button
    onClick={onClick}
    className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
      active 
        ? 'bg-white text-gray-900 shadow-sm ring-1 ring-black/5' 
        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
    }`}
  >
    {icon}
    {label}
  </button>
);

const TimelineItem = ({ date, title, doctor, desc, type }: any) => (
  <div className="relative pl-8 group">
    <div className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-white shadow-sm ${
      type === 'visit' ? 'bg-brand-500' : type === 'sickness' ? 'bg-rose-500' : 'bg-indigo-500'
    }`}></div>
    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">{date}</span>
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 group-hover:border-brand-200 group-hover:bg-white transition-colors">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-bold text-gray-900">{title}</h4>
        <span className="text-xs bg-white px-2 py-1 rounded-md border border-gray-200 text-gray-500 font-medium">{doctor}</span>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const LabResultCard = ({ name, date, doctor, status, notes }: any) => (
  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-gray-300 transition-colors bg-gray-50/50 hover:bg-white group">
    <div className="flex items-start gap-4 mb-4 sm:mb-0">
      <div className="p-3 bg-white rounded-lg border border-gray-200 text-brand-600 group-hover:scale-110 transition-transform shadow-sm">
        <Activity size={20} />
      </div>
      <div>
        <h4 className="font-bold text-gray-900">{name}</h4>
        <p className="text-xs text-gray-500 mt-0.5">Ordered by {doctor} • {date}</p>
        {notes && <p className="text-xs text-amber-600 mt-2 bg-amber-50 inline-block px-2 py-1 rounded">{notes}</p>}
      </div>
    </div>
    
    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
        status === 'Normal' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
      }`}>
        {status}
      </span>
      <button className="p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
        <Download size={18} />
      </button>
    </div>
  </div>
);

const PrescriptionCard = ({ name, dosage, freq, doctor, refills, image, warning }: any) => (
  <div className="p-5 rounded-xl border border-gray-200 bg-white hover:shadow-md transition-all flex gap-4">
    <div className="w-20 h-20 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
      <img src={image} alt={name} className="w-full h-full object-cover" />
    </div>
    <div className="flex-1">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-bold text-gray-900 text-lg">{name}</h4>
          <p className="text-sm font-medium text-brand-600">{dosage}</p>
        </div>
        {warning && (
          <div className="text-rose-500" title={warning}>
            <AlertCircle size={18} />
          </div>
        )}
      </div>
      <p className="text-xs text-gray-500 mt-1 mb-3">{freq}</p>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs text-gray-400 font-medium">Refills: {refills}</span>
        <button className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
          refills > 0 
            ? 'bg-brand-50 text-brand-700 hover:bg-brand-100' 
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}>
          {refills > 0 ? 'Request Refill' : 'Renew Rx'}
        </button>
      </div>
    </div>
  </div>
);

export default Records;