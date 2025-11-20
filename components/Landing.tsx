import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Smartphone, HeartPulse, Clock } from 'lucide-react';

const Landing: React.FC = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-50 to-transparent z-0"></div>
        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center p-8 md:p-16">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              Live E-Health Platform
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tight">
              Healthcare that <span className="text-brand-600">follows you</span> everywhere.
            </h1>
            <p className="text-lg text-gray-600 max-w-md">
              24/7 remote consultations, AI-assisted triage, and continuous health monitoring in one unified platform.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/checker" className="px-6 py-3 bg-brand-600 text-white rounded-xl font-semibold hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/30">
                Try AI Symptom Checker
              </Link>
              <Link to="/business" className="px-6 py-3 bg-white text-gray-700 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-all">
                View Business Model
              </Link>
            </div>
          </div>
          <div className="hidden md:block relative">
            <img 
              src="https://picsum.photos/600/400" 
              alt="Doctor doing teleconsultation" 
              className="rounded-2xl shadow-2xl rotate-2 hover:rotate-0 transition-all duration-500"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce-slow">
               <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                 <HeartPulse size={24} />
               </div>
               <div>
                 <p className="text-xs text-gray-500">Vitals Status</p>
                 <p className="font-bold text-gray-900">Normal</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Value Props */}
      <div className="grid md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={<Clock className="text-brand-600" />}
          title="24/7 Accessibility"
          desc="Instant access to medical professionals and AI triage tools anytime, anywhere."
        />
        <FeatureCard 
          icon={<Smartphone className="text-indigo-600" />}
          title="Integrated Care"
          desc="Seamlessly connect pharmacy, labs, and remote monitoring devices in one app."
        />
        <FeatureCard 
          icon={<Shield className="text-emerald-600" />}
          title="Secure & Private"
          desc="Enterprise-grade encryption ensuring your medical records remain private and compliant."
        />
      </div>

      {/* Stat Banner */}
      <div className="bg-gray-900 rounded-2xl p-8 flex flex-col md:flex-row justify-around items-center text-white gap-8">
        <div className="text-center">
          <div className="text-4xl font-bold text-brand-400 mb-1">10k+</div>
          <div className="text-gray-400 text-sm">Patients Monitored</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-brand-400 mb-1">500+</div>
          <div className="text-gray-400 text-sm">Licensed Doctors</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-brand-400 mb-1">98%</div>
          <div className="text-gray-400 text-sm">Customer Satisfaction</div>
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: any) => (
  <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{desc}</p>
  </div>
);

export default Landing;
