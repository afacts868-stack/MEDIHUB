import React, { useState } from 'react';
import { Search, Star, Video, Calendar, MessageSquare, MapPin, Filter, ChevronRight } from 'lucide-react';

const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Jenkins',
    specialty: 'Cardiologist',
    rating: 4.9,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
    availability: 'Available Now',
    nextSlot: 'Today, 2:30 PM',
    price: '$45',
    language: 'English, Spanish'
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'General Practitioner',
    rating: 4.8,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
    availability: 'Online',
    nextSlot: 'Today, 3:00 PM',
    price: '$30',
    language: 'English, Mandarin'
  },
  {
    id: 3,
    name: 'Dr. Emily Wilson',
    specialty: 'Dermatologist',
    rating: 4.9,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300',
    availability: 'Offline',
    nextSlot: 'Tomorrow, 9:00 AM',
    price: '$50',
    language: 'English'
  },
  {
    id: 4,
    name: 'Dr. James Wilson',
    specialty: 'Pediatrician',
    rating: 4.7,
    reviews: 76,
    image: 'https://images.unsplash.com/photo-1537368910025-600018057c5d?auto=format&fit=crop&q=80&w=300&h=300',
    availability: 'In Clinic',
    nextSlot: 'Today, 4:15 PM',
    price: '$40',
    language: 'English'
  }
];

const FindDoctor: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const specialties = ['All', 'General Practitioner', 'Cardiologist', 'Dermatologist', 'Pediatrician', 'Psychiatrist'];

  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Find a Specialist</h1>
          <p className="text-gray-500 mb-8">
            Connect with top-rated doctors for remote consultations. 
            Book appointments, chat securely, or start an instant video call.
          </p>
          
          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Search doctor, specialty, or condition..." 
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative md:w-48">
              <Filter className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <select 
                className="w-full pl-12 pr-8 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 bg-white appearance-none cursor-pointer text-gray-900"
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
              >
                {specialties.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
        
        {/* Decorative BG */}
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-brand-50 to-transparent hidden md:block"></div>
      </div>

      {/* Results Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
        {filteredDoctors.map(doctor => (
          <div key={doctor.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all group">
            <div className="flex gap-4">
              <div className="relative">
                <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  className="w-24 h-24 rounded-xl object-cover shadow-sm"
                />
                <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border border-white shadow-sm whitespace-nowrap
                  ${doctor.availability === 'Available Now' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                  {doctor.availability}
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{doctor.name}</h3>
                    <p className="text-brand-600 text-sm font-medium mb-1">{doctor.specialty}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-amber-700">{doctor.rating}</span>
                    <span className="text-xs text-amber-600/70">({doctor.reviews})</span>
                  </div>
                </div>
                
                <div className="mt-3 space-y-1">
                   <div className="flex items-center gap-2 text-xs text-gray-500">
                     <MapPin size={14} />
                     <span>MediConnect Network</span>
                   </div>
                   <div className="flex items-center gap-2 text-xs text-gray-500">
                     <MessageSquare size={14} />
                     <span>{doctor.language}</span>
                   </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Next Available</p>
                <p className="text-sm font-semibold text-gray-700">{doctor.nextSlot}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Consultation</p>
                <p className="text-sm font-bold text-gray-900">{doctor.price}</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors">
                <Calendar size={16} />
                Book Visit
              </button>
              <button className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20">
                <Video size={16} />
                Video Call
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredDoctors.length === 0 && (
        <div className="text-center py-12">
          <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={24} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">No doctors found</h3>
          <p className="text-gray-500">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
};

export default FindDoctor;