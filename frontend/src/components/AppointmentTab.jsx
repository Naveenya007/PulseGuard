import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Video, 
  Search, 
  Star, 
  CheckCircle, 
  Filter, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  X, 
  Download, 
  Sparkles 
} from 'lucide-react';
import { doctors, departments, samplePatient } from '../data/hospitalData';

export default function AppointmentTab({ initialDoctor, triageData }) {
  const [selectedDept, setSelectedDept] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [consultType, setConsultType] = useState('in-person'); // 'in-person' or 'telehealth'
  
  // Booking Modal State
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeDoctor, setActiveDoctor] = useState(initialDoctor || doctors[0]);
  const [selectedSlot, setSelectedSlot] = useState(activeDoctor.availableSlots[0]);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingPass, setBookingPass] = useState(null);

  const [formData, setFormData] = useState({
    patientName: samplePatient.name,
    patientPhone: '+91 98765 43210',
    patientEmail: 'alex.johnson@pulseguard-health.com',
    reasonNotes: triageData ? `AI Triage: ${triageData.urgencyLabel} — ${triageData.possibleConditions[0]?.name || ''}` : 'Routine clinical evaluation and symptoms check.'
  });

  const openBookingForDoctor = (doctor) => {
    setActiveDoctor(doctor);
    setSelectedSlot(doctor.availableSlots[0]);
    setBookingConfirmed(false);
    setIsBookingOpen(true);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    const confirmationId = 'PG-APT-' + Math.floor(100000 + Math.random() * 900000);
    setBookingPass({
      id: confirmationId,
      doctor: activeDoctor,
      slot: selectedSlot,
      consultType: consultType,
      patientName: formData.patientName,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    });
    setBookingConfirmed(true);
  };

  const filteredDoctors = doctors.filter((doc) => {
    const matchesDept = selectedDept === 'all' || doc.department === selectedDept;
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.bio.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = consultType === 'telehealth' ? doc.telehealth : true;
    return matchesDept && matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Calendar className="w-4 h-4" />
            Specialist Outpatient & Telehealth Scheduling
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Book an Appointment with a Board-Certified Specialist
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Choose from leading department chiefs with verified patient satisfaction ratings.
          </p>
        </div>

        {/* In-Person vs Telehealth Toggle */}
        <div className="inline-flex p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 self-start md:self-auto">
          <button
            onClick={() => setConsultType('in-person')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition ${
              consultType === 'in-person'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4 text-teal-600" />
            <span>Hospital Visit</span>
          </button>
          <button
            onClick={() => setConsultType('telehealth')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition ${
              consultType === 'telehealth'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            <Video className="w-4 h-4 text-indigo-500" />
            <span>Virtual Telehealth</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="relative md:col-span-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search doctor, title, condition..."
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Department Quick Filter */}
        <div className="md:col-span-2 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedDept('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 transition ${
              selectedDept === 'all'
                ? 'bg-teal-600 text-white'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            All Departments
          </button>
          {departments.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setSelectedDept(dept.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 transition ${
                selectedDept === dept.id
                  ? 'bg-teal-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {dept.name}
            </button>
          ))}
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doc) => {
          const deptObj = departments.find(d => d.id === doc.department);
          return (
            <div
              key={doc.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-5 space-y-4">
                {/* Doctor Avatar & Top Info */}
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border-2 border-teal-500/30 shadow-md">
                    <img 
                      src={doc.avatar} 
                      alt={doc.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {deptObj?.name || doc.department}
                      </span>
                      {doc.telehealth && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400 flex items-center gap-1">
                          <Video className="w-3 h-3" /> Telehealth
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-base mt-1 group-hover:text-teal-600 transition">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {doc.title}
                    </p>
                  </div>
                </div>

                {/* Credentials & Bio */}
                <div className="space-y-2 text-xs">
                  <div className="text-slate-500 dark:text-slate-400 line-clamp-2">
                    {doc.bio}
                  </div>
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300 pt-1">
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{doc.rating}</span>
                      <span className="text-slate-400 font-normal">({doc.reviewsCount})</span>
                    </div>
                    <span>•</span>
                    <div>{doc.experienceYears}+ yrs exp</div>
                    <span>•</span>
                    <div className="font-bold text-teal-600 dark:text-teal-400">{doc.fee}</div>
                  </div>
                </div>

                {/* Available Slot Tag */}
                <div className="p-2.5 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-100 dark:border-teal-900 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-teal-800 dark:text-teal-300 font-medium">
                    <Clock className="w-3.5 h-3.5 text-teal-600" />
                    <span>Next: <strong>{doc.nextAvailable}</strong></span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-4 bg-slate-50/80 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => openBookingForDoctor(doc)}
                  className="w-full py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Consultation</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Booking Modal */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-teal-700 to-cyan-800 p-6 text-white flex items-center justify-between">
              <div>
                <span className="text-xs uppercase font-bold text-teal-200 tracking-wider">Appointment Booking</span>
                <h3 className="text-xl font-bold mt-0.5">
                  {bookingConfirmed ? "Booking Confirmed!" : `Book with ${activeDoctor.name}`}
                </h3>
              </div>
              <button 
                onClick={() => setIsBookingOpen(false)}
                className="p-1 rounded-full hover:bg-white/20 text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {!bookingConfirmed ? (
              <form onSubmit={handleConfirmBooking} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                {/* Doctor Mini Card */}
                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                  <img src={activeDoctor.avatar} alt="" className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{activeDoctor.name}</h4>
                    <p className="text-xs text-slate-500">{activeDoctor.title} • {activeDoctor.fee}</p>
                  </div>
                </div>

                {/* Consultation Mode */}
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                    Consultation Format
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setConsultType('in-person')}
                      className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${
                        consultType === 'in-person'
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <MapPin className="w-4 h-4" /> Hospital Clinic
                    </button>
                    <button
                      type="button"
                      onClick={() => setConsultType('telehealth')}
                      className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 ${
                        consultType === 'telehealth'
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Video className="w-4 h-4" /> Virtual Telehealth
                    </button>
                  </div>
                </div>

                {/* Select Slot */}
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                    Select Available Time Slot
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {activeDoctor.availableSlots.map((slot, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`p-2 rounded-xl text-xs font-semibold border text-center transition ${
                          selectedSlot === slot
                            ? 'bg-teal-600 text-white border-teal-600 shadow'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-teal-300'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Patient Information */}
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                      Patient Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={formData.patientName}
                        onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                        className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                        Phone
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          value={formData.patientPhone}
                          onChange={(e) => setFormData({...formData, patientPhone: e.target.value})}
                          className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={formData.patientEmail}
                          onChange={(e) => setFormData({...formData, patientEmail: e.target.value})}
                          className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                      Reason for Visit / AI Triage Notes
                    </label>
                    <textarea
                      rows="2"
                      value={formData.reasonNotes}
                      onChange={(e) => setFormData({...formData, reasonNotes: e.target.value})}
                      className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      placeholder="Briefly state symptoms or clinical concerns..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow-md transition"
                >
                  Confirm & Reserve Appointment
                </button>
              </form>
            ) : (
              /* Confirmation Pass */
              <div className="p-6 space-y-6 text-center">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle className="w-10 h-10" />
                </div>

                <div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">Your Visit is Confirmed!</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Confirmation #{bookingPass.id} has been registered with hospital admitting.
                  </p>
                </div>

                {/* Digital Ticket */}
                <div className="p-4 bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-teal-500/50 rounded-2xl text-left space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-xs font-bold text-teal-600 uppercase">PulseGuard Health Pass</span>
                    <span className="text-[11px] font-mono font-bold text-slate-500">{bookingPass.id}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">PATIENT</span>
                      <strong className="text-slate-800 dark:text-slate-100">{bookingPass.patientName}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">PHYSICIAN</span>
                      <strong className="text-slate-800 dark:text-slate-100">{bookingPass.doctor.name}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">DATE & TIME</span>
                      <strong className="text-teal-600 dark:text-teal-400">{bookingPass.slot}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">TYPE</span>
                      <strong className="text-slate-800 dark:text-slate-100 capitalize">{bookingPass.consultType}</strong>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-[11px] text-slate-500 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-teal-600" />
                    <span>Wing C, Level 3 • Please arrive 10 minutes prior for vitals triage.</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => alert("Digital Appointment Pass saved to your device.")}
                    className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-4 h-4" /> Save Pass
                  </button>
                  <button
                    onClick={() => setIsBookingOpen(false)}
                    className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
