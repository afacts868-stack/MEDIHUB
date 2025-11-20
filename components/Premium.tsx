import React from 'react';
import { Check, Star, Zap, Shield, Heart, Activity, CreditCard, HelpCircle, Brain, Video, TrendingUp } from 'lucide-react';

const Premium: React.FC = () => {
  return (
    <div className="space-y-16 pb-12 animate-fade-in">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold tracking-wide uppercase border border-amber-100 shadow-sm">
          <Star size={12} className="fill-amber-700" />
          Unlock Your Health Potential
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
          Professional care, <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
            personal attention.
          </span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light">
          Join over 10,000 members who use MediConnect Premium for predictive insights and 24/7 priority access to specialists.
        </p>
      </div>

      {/* Toggle (Visual Only for aesthetics) */}
      <div className="flex justify-center">
        <div className="bg-gray-100 p-1 rounded-xl inline-flex items-center relative">
          <button className="px-6 py-2 rounded-lg text-sm font-medium text-gray-900 bg-white shadow-sm transition-all">
            Monthly
          </button>
          <button className="px-6 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-900 transition-all">
            Yearly <span className="text-green-600 text-xs font-bold ml-1">-20%</span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto px-2">
        
        {/* Free Tier */}
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/40 flex flex-col relative hover:border-brand-100 transition-all duration-300">
          <div className="mb-8">
            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4 text-gray-900">
              <Activity size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Basic</h3>
            <p className="text-gray-500 mt-2 text-sm">Essential tools for personal health tracking.</p>
            <div className="mt-6 flex items-baseline">
              <span className="text-5xl font-extrabold text-gray-900 tracking-tight">$0</span>
              <span className="text-gray-400 ml-2 font-medium">/month</span>
            </div>
          </div>
          
          <div className="flex-1">
            <div className="space-y-4 mb-8">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Included Features</p>
              <ul className="space-y-3">
                <FeatureItem text="Basic AI Symptom Checker" />
                <FeatureItem text="Health Dashboard" />
                <FeatureItem text="Medication Reminders" />
                <FeatureItem text="Standard Email Support" />
                <FeatureItem text="1 User Profile" />
              </ul>
            </div>
          </div>

          <button className="w-full py-4 px-6 rounded-xl border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 hover:border-gray-300 transition-all bg-white">
            Your Current Plan
          </button>
        </div>

        {/* Premium Tier */}
        <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl shadow-amber-900/20 flex flex-col relative overflow-hidden text-white transform md:-translate-y-4 hover:-translate-y-6 transition-transform duration-300">
          <div className="absolute top-0 right-0 bg-gradient-to-bl from-amber-400 to-orange-600 text-white text-xs font-bold px-4 py-2 rounded-bl-2xl shadow-lg">
            MOST POPULAR
          </div>
          
          {/* Decorative Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-500 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-500 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>

          <div className="mb-8 relative z-10">
             <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 text-amber-400 border border-slate-700">
              <Zap size={24} className="fill-amber-400" />
            </div>
            <h3 className="text-2xl font-bold text-white">Premium</h3>
            <p className="text-slate-400 mt-2 text-sm">Complete care ecosystem for families.</p>
            <div className="mt-6 flex items-baseline">
              <span className="text-5xl font-extrabold text-white tracking-tight">$29.99</span>
              <span className="text-slate-500 ml-2 font-medium">/month</span>
            </div>
          </div>
          
          <div className="flex-1 relative z-10">
            <div className="space-y-4 mb-8">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Everything in Basic, plus:</p>
              <ul className="space-y-3">
                <FeatureItem text="Advanced AI Diagnostics (GPT-4 Class)" inverted badge="NEW" />
                <FeatureItem text="24/7 Priority Video Consults" inverted />
                <FeatureItem text="Predictive Health Analytics" inverted />
                <FeatureItem text="Smart Wearable Integration" inverted />
                <FeatureItem text="Family Plan (Up to 5 Members)" inverted />
                <FeatureItem text="Concierge Support" inverted />
              </ul>
            </div>
          </div>

          {/* PayPal Button Integration */}
          <div className="relative z-10 pt-4 border-t border-slate-800">
            <form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_blank">
              <input type="hidden" name="cmd" value="_xclick" />
              <input type="hidden" name="business" value="afacts868@gmail.com" />
              <input type="hidden" name="item_name" value="MediConnect Premium Subscription" />
              <input type="hidden" name="amount" value="29.99" />
              <input type="hidden" name="currency_code" value="USD" />
              
              <button 
                type="submit"
                className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold hover:from-amber-400 hover:to-orange-500 transition-all shadow-lg shadow-amber-900/40 flex items-center justify-center gap-2 group"
              >
                <span>Subscribe with PayPal</span>
                <CreditCard size={18} className="group-hover:scale-110 transition-transform" />
              </button>
            </form>
            <div className="flex items-center justify-center gap-2 mt-4 text-[10px] text-slate-500">
              <Shield size={12} />
              <span>Secure SSL Payment • Cancel Anytime</span>
            </div>
          </div>
        </div>
      </div>

      {/* Value Props Grid */}
      <div className="max-w-6xl mx-auto mt-20">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Why Upgrade?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <PremiumFeatureCard 
            icon={<Brain className="text-white" />}
            color="bg-purple-600"
            title="Advanced AI Diagnostics"
            desc="Leveraging GPT-4 Class models to provide medical-grade symptom analysis and triage with significantly higher accuracy than standard checkers."
          />
          <PremiumFeatureCard 
            icon={<Video className="text-white" />}
            color="bg-rose-500"
            title="24/7 Priority Video Consults"
            desc="Skip the waiting room. Connect with a licensed specialist via high-definition video call in under 15 minutes, anytime."
          />
           <PremiumFeatureCard 
            icon={<TrendingUp className="text-white" />}
            color="bg-blue-500"
            title="Predictive Health Analytics"
            desc="Our AI models analyze your historical vitals to predict potential health risks weeks before symptoms appear."
          />
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto mt-16 pt-10 border-t border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <HelpCircle size={20} className="text-gray-400" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-4">
          <FAQItem q="Can I cancel my subscription anytime?" a="Yes, you can cancel directly from your dashboard or PayPal account settings. Access remains until the end of the billing period." />
          <FAQItem q="Is my medical data secure?" a="Absolutely. We use bank-grade encryption and are fully HIPAA compliant. Your data is never shared with third parties without consent." />
          <FAQItem q="Does insurance cover the subscription?" a="Some providers offer reimbursement for telehealth subscriptions. Check with your insurance provider using code MC-TELE-2025." />
        </div>
      </div>
    </div>
  );
};

const FeatureItem = ({ text, inverted = false, badge }: { text: string; inverted?: boolean; badge?: string }) => (
  <li className="flex items-start gap-3">
    <div className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${inverted ? 'bg-slate-800 text-amber-500' : 'bg-green-50 text-green-600'}`}>
      <Check size={12} strokeWidth={3} />
    </div>
    <span className={`text-sm font-medium ${inverted ? 'text-slate-300' : 'text-gray-600'} flex items-center`}>
      {text}
      {badge && <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-slate-900 uppercase tracking-wide">{badge}</span>}
    </span>
  </li>
);

const PremiumFeatureCard = ({ icon, title, desc, color }: any) => (
  <div className="p-6 bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:shadow-gray-200/50 transition-all group">
    <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4 shadow-lg transform group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <h4 className="font-bold text-gray-900 mb-2 text-lg">{title}</h4>
    <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

const FAQItem = ({ q, a }: { q: string, a: string }) => (
  <div className="bg-gray-50 rounded-xl p-4">
    <h4 className="font-semibold text-gray-900 text-sm mb-1">{q}</h4>
    <p className="text-sm text-gray-500">{a}</p>
  </div>
);

export default Premium;