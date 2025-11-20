import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Activity, Stethoscope, Briefcase, Home, Menu, X, Sparkles, AlertOctagon, Phone, ShieldAlert, Users, FileText, LogOut, LogIn, User as UserIcon, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = React.useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = React.useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  const navItems = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'Dashboard', path: '/dashboard', icon: <Activity size={18} />, private: true },
    { name: 'Specialists', path: '/doctors', icon: <Users size={18} />, private: true },
    { name: 'Records', path: '/records', icon: <FileText size={18} />, private: true },
    { name: 'Symptom Checker', path: '/checker', icon: <Stethoscope size={18} />, private: true },
    { name: 'Business Model', path: '/business', icon: <Briefcase size={18} /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsProfileMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  // Filter nav items based on auth status
  const visibleNavItems = navItems.filter(item => !item.private || user);

  // Mobile Bottom Nav Items
  const mobileNavItems = [
    { name: 'Home', path: '/dashboard', icon: <Home size={22} /> },
    { name: 'Doctors', path: '/doctors', icon: <Users size={22} /> },
    { name: 'Checker', path: '/checker', icon: <Stethoscope size={24} />, special: true },
    { name: 'Records', path: '/records', icon: <FileText size={22} /> },
    { name: 'Menu', action: () => setIsMobileMenuOpen(true), icon: <Menu size={22} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-brand-100 relative">
      
      {/* --- Desktop Navigation --- */}
      {!isAuthPage && (
        <nav className="hidden xl:block sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200/50 supports-[backdrop-filter]:bg-white/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
                  <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-brand-500/20 transition-transform group-hover:scale-105">
                    M
                  </div>
                  <span className="font-bold text-xl text-gray-900 tracking-tight">MediConnect</span>
                </Link>
              </div>
              
              <div className="flex items-center space-x-4">
                {visibleNavItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive(item.path)
                        ? 'text-brand-700 bg-brand-50'
                        : 'text-gray-600 hover:text-brand-600 hover:bg-gray-50/80'
                    }`}
                  >
                    {item.icon}
                    {item.name}
                  </Link>
                ))}
                <div className="h-6 w-px bg-gray-200 mx-2"></div>
                
                {user ? (
                  <div className="relative">
                    <button 
                      onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                      className="flex items-center gap-3 hover:bg-gray-50 rounded-full p-1 pr-3 transition-colors border border-transparent hover:border-gray-200"
                    >
                      <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full bg-brand-100" />
                      <span className="text-sm font-bold text-gray-700">{user.name}</span>
                    </button>
                    
                    {isProfileMenuOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 animate-fade-in origin-top-right">
                         <div className="px-4 py-2 border-b border-gray-50 mb-1">
                           <p className="text-xs text-gray-500">Signed in as</p>
                           <p className="text-sm font-bold text-gray-900 truncate">{user.email}</p>
                         </div>
                         <Link to="/premium" className="block px-4 py-2 text-sm text-amber-600 hover:bg-amber-50 font-medium flex items-center gap-2">
                           <Sparkles size={16} /> Upgrade Plan
                         </Link>
                         <button 
                           onClick={handleLogout}
                           className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-600 flex items-center gap-2 transition-colors"
                         >
                           <LogOut size={16} /> Sign Out
                         </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link to="/login" className="px-4 py-2 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-100 transition-colors">
                      Log In
                    </Link>
                    <Link to="/register" className="px-4 py-2 rounded-xl text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-500/20 transition-all">
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>
      )}

      {/* --- Mobile Top Header (Sticky) --- */}
      {!isAuthPage && (
        <div className="xl:hidden fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-30 h-16 px-4 flex items-center justify-between border-b border-gray-200/50 transition-all">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-sm">
              M
            </div>
            <span className="font-bold text-lg text-gray-900 tracking-tight">MediConnect</span>
          </Link>
          <div>
             {user ? (
               <Link to="/premium">
                 <img src={user.avatar} alt="Profile" className="w-9 h-9 rounded-full border border-gray-200" />
               </Link>
             ) : (
               <Link to="/login" className="text-brand-600 font-bold text-sm">Log In</Link>
             )}
          </div>
        </div>
      )}

      {/* --- Main Content --- */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 pt-20 xl:pt-12 xl:pb-12">
        {children}
      </main>

      {/* --- Mobile Bottom Navigation (Fixed Dock) --- */}
      {!isAuthPage && (
        <div className="xl:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 pb-safe">
          <div className="flex justify-around items-center h-16 px-2">
            {mobileNavItems.map((item, index) => {
              if (item.special) {
                 return (
                   <Link 
                     key={index} 
                     to={item.path!}
                     className="relative -top-6 bg-brand-600 text-white p-4 rounded-full shadow-lg shadow-brand-500/40 border-4 border-slate-50 transform transition-transform active:scale-95"
                   >
                     {item.icon}
                   </Link>
                 )
              }
              return (
                <button 
                  key={index}
                  onClick={() => item.action ? item.action() : navigate(item.path!)}
                  className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                    (item.path && isActive(item.path)) ? 'text-brand-600' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {item.icon}
                  <span className="text-[10px] font-medium">{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* --- Mobile Menu Drawer (Slide Up) --- */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          
          {/* Drawer */}
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 animate-slide-up shadow-2xl pb-safe">
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
            
            {user && (
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
                <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full border-2 border-white shadow-md" />
                <div>
                  <h3 className="font-bold text-xl text-gray-900">{user.name}</h3>
                  <p className="text-gray-500 text-sm">{user.email}</p>
                  <Link to="/premium" onClick={() => setIsMobileMenuOpen(false)} className="text-amber-600 text-xs font-bold flex items-center gap-1 mt-1">
                    <Sparkles size={12} /> Free Plan (Upgrade)
                  </Link>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mb-6">
               <MobileMenuCard to="/dashboard" icon={<Activity size={20} />} label="Dashboard" onClick={() => setIsMobileMenuOpen(false)} />
               <MobileMenuCard to="/doctors" icon={<Users size={20} />} label="Find Doctor" onClick={() => setIsMobileMenuOpen(false)} />
               <MobileMenuCard to="/records" icon={<FileText size={20} />} label="My Records" onClick={() => setIsMobileMenuOpen(false)} />
               <MobileMenuCard to="/checker" icon={<Stethoscope size={20} />} label="Symptoms" onClick={() => setIsMobileMenuOpen(false)} />
               <MobileMenuCard to="/business" icon={<Briefcase size={20} />} label="Business Model" onClick={() => setIsMobileMenuOpen(false)} />
               <MobileMenuCard to="/premium" icon={<Sparkles size={20} />} label="Premium" active onClick={() => setIsMobileMenuOpen(false)} />
            </div>

            {user ? (
              <button onClick={handleLogout} className="w-full py-4 rounded-xl bg-red-50 text-red-600 font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors">
                <LogOut size={20} /> Log Out
              </button>
            ) : (
              <div className="flex gap-3">
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-900 font-bold text-center">Log In</Link>
                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="flex-1 py-3 rounded-xl bg-brand-600 text-white font-bold text-center">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- Emergency FAB --- */}
      {/* Position updated for mobile to sit above bottom nav */}
      <button
        onClick={() => setIsEmergencyModalOpen(true)}
        className="fixed z-50 bg-red-600 text-white p-4 rounded-full shadow-lg shadow-red-600/40 hover:bg-red-700 transition-all active:scale-95 animate-bounce-slow group flex items-center gap-2
                   bottom-24 right-4 xl:bottom-8 xl:right-8"
        aria-label="Emergency Help"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping group-hover:hidden"></span>
        <AlertOctagon size={24} className="relative z-10" />
        <span className="relative z-10 font-bold hidden xl:group-hover:inline-block transition-all">Emergency SOS</span>
      </button>

      {/* Emergency Modal */}
      {isEmergencyModalOpen && (
        <div className="fixed inset-0 z-[100] bg-gray-900/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border-t-8 border-red-500 animate-scale-up">
             <div className="p-6 bg-red-50 border-b border-red-100 flex justify-between items-center">
               <div className="flex items-center gap-4">
                 <div className="p-3 bg-red-100 rounded-full text-red-600 border-4 border-white shadow-sm">
                   <ShieldAlert size={28} />
                 </div>
                 <div>
                   <h2 className="text-xl font-bold text-gray-900">Emergency Help</h2>
                   <p className="text-sm text-red-600 font-bold uppercase tracking-wider">Immediate Assistance</p>
                 </div>
               </div>
               <button onClick={() => setIsEmergencyModalOpen(false)} className="p-2 hover:bg-white rounded-full text-gray-400 hover:text-gray-900 transition-colors">
                 <X size={24} />
               </button>
             </div>
             
             <div className="p-6 space-y-4">
                <p className="text-sm text-gray-600 mb-4 bg-red-50 p-3 rounded-lg border border-red-100">
                  <span className="font-bold text-red-700">Disclaimer:</span> If you are experiencing a life-threatening medical emergency, please call your local emergency number immediately.
                </p>

                <EmergencyContactItem 
                  name="General Emergency" 
                  number="911" 
                  desc="Police, Fire, Ambulance Service"
                  primary
                />
                <EmergencyContactItem 
                  name="Suicide & Crisis Lifeline" 
                  number="988" 
                  desc="24/7 Free & Confidential Support"
                />
                <EmergencyContactItem 
                  name="Poison Control Center" 
                  number="1-800-222-1222" 
                  desc="Expert help for poisoning emergencies"
                />
                <EmergencyContactItem 
                  name="MediConnect Urgent Line" 
                  number="1-800-633-4266" 
                  desc="Priority access for Premium members"
                />
             </div>
             
             <div className="p-4 bg-gray-50 text-center border-t border-gray-100">
               <button onClick={() => setIsEmergencyModalOpen(false)} className="w-full py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors">
                 Cancel
               </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

const EmergencyContactItem = ({ name, number, desc, primary }: { name: string; number: string; desc: string; primary?: boolean }) => (
  <a href={`tel:${number}`} className={`flex items-center justify-between p-4 rounded-xl border transition-all group active:scale-98 ${primary ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-500/30' : 'bg-white border-gray-200'}`}>
    <div>
      <h3 className={`font-bold ${primary ? 'text-white' : 'text-gray-900'}`}>{name}</h3>
      <p className={`text-xs ${primary ? 'text-red-100' : 'text-gray-500'}`}>{desc}</p>
    </div>
    <div className={`p-3 rounded-full ${primary ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}`}>
      <Phone size={20} />
    </div>
  </a>
);

const MobileMenuCard = ({ to, icon, label, active, onClick }: any) => (
  <Link 
    to={to} 
    onClick={onClick}
    className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all active:scale-95 ${
      active 
      ? 'bg-amber-50 border-amber-100 text-amber-700' 
      : 'bg-gray-50 border-gray-100 text-gray-600 hover:bg-gray-100'
    }`}
  >
    <div className={`mb-2 ${active ? 'text-amber-600' : 'text-gray-500'}`}>{icon}</div>
    <span className="text-xs font-bold">{label}</span>
  </Link>
);

export default Layout;