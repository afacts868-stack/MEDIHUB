import React from 'react';
import { 
  Target, Users, DollarSign, Settings, Activity, Handshake, Share2, Award, TrendingUp,
  ShieldCheck, Zap, FileCheck, Network, UserCheck, Video, MessageSquare, Globe,
  CreditCard, LifeBuoy, Scale, Heart, Layout as LayoutIcon
} from 'lucide-react';
import { BusinessModelSection } from '../types';

// --- Standard Canvas Data ---
const canvasSections: BusinessModelSection[] = [
  {
    id: 'vp',
    title: '1. Value Proposition',
    icon: <Target size={24} />,
    color: 'bg-blue-500',
    content: [
      '24/7 Remote Consultations',
      'AI-Assisted Triage',
      'Remote Chronic Monitoring',
      'Portable EMR',
      'Automated Med Delivery'
    ]
  },
  {
    id: 'cs',
    title: '2. Customer Segments',
    icon: <Users size={24} />,
    color: 'bg-indigo-500',
    content: [
      'General Public & Seniors',
      'Clinics & Hospitals',
      'Insurance Companies',
      'Corporate Employers',
      'Government/NGOs'
    ]
  },
  {
    id: 'rs',
    title: '3. Revenue Streams',
    icon: <DollarSign size={24} />,
    color: 'bg-green-500',
    content: [
      'DTC Subscriptions ($10-30/mo)',
      'B2B SaaS Licensing',
      'Pay-per-consultation',
      'Partnership Commissions',
      'Data Analytics Services'
    ]
  },
  {
    id: 'cost',
    title: '4. Cost Structure',
    icon: <Settings size={24} />,
    color: 'bg-red-500',
    content: [
      'Platform Development',
      'Cloud & Security',
      'Medical Staff Salaries',
      'Regulatory Compliance',
      'Customer Acquisition'
    ]
  },
  {
    id: 'ka',
    title: '5. Key Activities',
    icon: <Activity size={24} />,
    color: 'bg-amber-500',
    content: [
      'Platform Maintenance',
      'Medical Compliance',
      'Provider Recruitment',
      'Device Integration',
      'Triage Management'
    ]
  },
  {
    id: 'kp',
    title: '6. Key Partners',
    icon: <Handshake size={24} />,
    color: 'bg-teal-500',
    content: [
      'Hospital Networks',
      'Pharmacy Chains',
      'Insurance Providers',
      'Tech (Cloud/AI) Vendors',
      'Health Ministries'
    ]
  },
  {
    id: 'ch',
    title: '7. Channels',
    icon: <Share2 size={24} />,
    color: 'bg-purple-500',
    content: [
      'Mobile App (Primary)',
      'Web Portal',
      'Insurance Integration',
      'Employer Programs',
      'Clinic Referrals'
    ]
  },
  {
    id: 'adv',
    title: '8. Competitive Advantage',
    icon: <Award size={24} />,
    color: 'bg-rose-500',
    content: [
      'AI-Driven Personalization',
      'Superior UX',
      'Comprehensive Ecosystem',
      'High Data Security',
      'Outcome Transparency'
    ]
  },
  {
    id: 'scale',
    title: '9. Scalability',
    icon: <TrendingUp size={24} />,
    color: 'bg-cyan-500',
    content: [
      'Specialty Expansion',
      'Hardware Integration',
      'Advanced AI Diagnostics',
      'White-label B2B',
      'Regional Localization'
    ]
  }
];

// --- Strategic Pillars Data (The 14 Points) ---
interface StrategicPillar {
  title: string;
  icon: React.ReactNode;
  description: string;
  points: string[];
}

const pillars: StrategicPillar[] = [
  {
    title: '1. User-Friendly Interface (UX/UI)',
    icon: <LayoutIcon size={20} />,
    description: 'Simple, intuitive layout designed for all ages.',
    points: ['Accessible design', 'Clear instructions', 'Minimal steps']
  },
  {
    title: '2. High Privacy & Data Security',
    icon: <ShieldCheck size={20} />,
    description: 'End-to-end encryption and HIPAA/GDPR compliance.',
    points: ['Secure 2FA Login', 'Strict access controls', 'Encrypted EMR']
  },
  {
    title: '3. Reliable Performance',
    icon: <Zap size={20} />,
    description: 'Fast load times and offline capabilities.',
    points: ['Minimal downtime', 'Works on slow internet', 'Offline records']
  },
  {
    title: '4. Trusted Medical Info',
    icon: <FileCheck size={20} />,
    description: 'Verified content from healthcare professionals.',
    points: ['Evidence-based guidelines', 'Clinician supervision', 'Clear disclaimers']
  },
  {
    title: '5. Integration & Interoperability',
    icon: <Network size={20} />,
    description: 'Syncs with wearables, labs, and hospital systems.',
    points: ['Import/Export records', 'Smartwatch sync', 'Pharmacy integration']
  },
  {
    title: '6. Personalization',
    icon: <UserCheck size={20} />,
    description: 'Tailored health recommendations and dashboards.',
    points: ['Adaptive notifications', 'Custom care plans', 'Progress tracking']
  },
  {
    title: '7. Telemedicine Features',
    icon: <Video size={20} />,
    description: 'High-quality video calls and secure media sharing.',
    points: ['Real-time triage', 'Secure chat', 'Doctor scheduling']
  },
  {
    title: '8. Clear Communication',
    icon: <MessageSquare size={20} />,
    description: 'Automatic reminders and push notifications.',
    points: ['Easy-to-understand trends', 'Lab result alerts', 'Follow-up reminders']
  },
  {
    title: '9. Cultural Adaptability',
    icon: <Globe size={20} />,
    description: 'Multilingual support and localized guidelines.',
    points: ['Multiple languages', 'Cultural norms', 'Regional compliance']
  },
  {
    title: '10. Scalability',
    icon: <TrendingUp size={20} />,
    description: 'Modular architecture for new features.',
    points: ['Cloud-based backend', 'New specialties', 'Heavy data loads']
  },
  {
    title: '11. Transparent Pricing',
    icon: <CreditCard size={20} />,
    description: 'Clear fees with no hidden charges.',
    points: ['Subscription options', 'Per-visit payments', 'Free alternatives']
  },
  {
    title: '12. Support System',
    icon: <LifeBuoy size={20} />,
    description: 'In-app customer support and emergency contacts.',
    points: ['Chatbots', 'Tutorials', 'Emergency quick-dial']
  },
  {
    title: '13. Regulatory Compliance',
    icon: <Scale size={20} />,
    description: 'Meets national e-health standards.',
    points: ['Clinician verification', 'Patient consent', 'License checks']
  },
  {
    title: '14. Patient Engagement',
    icon: <Heart size={20} />,
    description: 'Gamification and progress tracking.',
    points: ['Health streaks', 'Achievement badges', 'Motivational tips']
  }
];

const BusinessModel: React.FC = () => {
  return (
    <div className="space-y-12 pb-12 animate-fade-in">
      
      {/* Header */}
      <div className="text-center max-w-4xl mx-auto mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">E-Health Business Model Canvas</h1>
        <p className="text-xl text-gray-500">
          A comprehensive overview of the MediConnect ecosystem, revenue streams, and operational strategy.
        </p>
      </div>

      {/* Part 1: The Canvas (Grid) */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6 px-2 border-l-4 border-brand-500 pl-3">
          Strategic Canvas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {canvasSections.map((section) => (
            <div 
              key={section.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 group"
            >
              <div className={`h-2 w-full ${section.color}`}></div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg ${section.color} bg-opacity-10 text-gray-800 group-hover:text-white group-hover:${section.color} transition-colors`}>
                     <span className={`text-${section.color.replace('bg-', '')}-600`}>{section.icon}</span>
                  </div>
                  <h3 className="font-bold text-gray-900">{section.title}</h3>
                </div>
                <ul className="space-y-2">
                  {section.content.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${section.color} flex-shrink-0`}></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Part 2: Strategic Pillars (The 14 Points) */}
      <div className="mt-16 pt-10 border-t border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 px-2 border-l-4 border-amber-500 pl-3">
          Platform Standards & Requirements
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-8">
          {pillars.map((pillar, index) => (
            <div key={index} className="flex gap-4 group">
              <div className="flex-shrink-0 mt-1">
                <div className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 group-hover:bg-brand-50 group-hover:text-brand-600 group-hover:border-brand-200 transition-colors">
                  {pillar.icon}
                </div>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-brand-700 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-sm text-gray-600 mb-2 leading-relaxed">
                  {pillar.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {pillar.points.map((pt, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full border border-gray-200">
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Footer */}
      <div className="mt-20 bg-gradient-to-br from-slate-900 to-brand-900 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
           <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-400 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Scale?</h2>
          <p className="text-brand-100 mb-10 max-w-2xl mx-auto text-lg">
            MediConnect provides the turnkey infrastructure, AI intelligence, and medical compliance tools needed to launch a scalable telehealth operation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-brand-900 px-8 py-4 rounded-xl font-bold hover:bg-brand-50 transition-all shadow-lg transform hover:-translate-y-1">
              Download Full Business Plan (PDF)
            </button>
            <button className="bg-brand-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-600 transition-all shadow-lg border border-brand-500/30">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessModel;