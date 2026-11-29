import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  FileText,
  Stethoscope,
  X,
  Filter,
  CalendarDays,
  ClipboardList,
  ArrowRight
} from 'lucide-react';
import { samplePatientAppointments } from '../data/hospitalData';

export default function PatientDashboardTab({ currentUser, onSwitchTab }) {
  const [appointments] = useState(samplePatientAppointments);
  const [filter, setFilter] = useState('all'); // 'all', 'upcoming', 'completed'
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [cancelledIds, setCancelledIds] = useState([]);

  const filteredAppointments = appointments.filter(apt => {
    if (cancelledIds.includes(apt.id)) return false;
    if (filter === 'upcoming') return apt.status !== 'Completed';
    if (filter === 'completed') return apt.status === 'Completed';
    return true;
  });

  const upcomingCount = appointments.filter(a => a.status !== 'Completed' && !cancelledIds.includes(a.id)).length;
  const completedCount = appointments.filter(a => a.status === 'Completed').length;

  const handleCancel = (aptId) => {
    setCancelledIds(prev => [...prev, aptId]);
    setSelectedAppointment(null);
  };

  const getStatusIcon = (status) => {
    if (status === 'Confirmed') return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />;
    if (status === 'Pending Confirmation') return <Clock className="w-3.5 h-3.5 text-amber-600" />;
    if (status === 'Completed') return <FileText className="w-3.5 h-3.5 text-slate-500" />;
    return <AlertCircle className="w-3.5 h-3.5 text-slate-400" />;
  };

  const patientName = currentUser?.name || 'Patient';
  const patientId = currentUser?.patientId || 'GUEST';

  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 text-xs font-bold uppercase tracking-wider">
              <CalendarDays className="w-4 h-4" />
              My Consultation Dashboard
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Scheduled Consultations
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              View and manage your upcoming, pending, and past specialist appointments at PulseGuard Medical Center.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="flex items-center gap-3">
            <div className="px-4 py-2.5 rounded-2xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-900 text-center">
              <div className="text-2xl font-extrabold text-teal-700 dark:text-teal-300">{upcomingCount}</div>
              <div className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase">Upcoming</div>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
              <div className="text-2xl font-extrabold text-slate-700 dark:text-slate-300">{completedCount}</div>
              <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">Completed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs + New Booking CTA */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex p-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold shadow-sm">
          {[
            { key: 'all', label: 'All Consultations' },
            { key: 'upcoming', label: 'Upcoming' },
            { key: 'completed', label: 'Past Visits' }
          ].map(f => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-xl transition ${
                filter === f.key
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onSwitchTab('appointment')}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 flex items-center gap-2 transition"
        >
          <Calendar className="w-4 h-4" />
          <span>Book New Consultation</span>
        </button>
      </div>

      {/* Appointments List */}
      {filteredAppointments.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center shadow-sm">
          <ClipboardList className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <h3 className="font-bold text-slate-700 dark:text-slate-300 text-lg mb-1">
            No consultations found
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-4">
            {filter === 'upcoming' 
              ? "You don't have any upcoming consultations. Book one to get started!" 
              : filter === 'completed' 
              ? "No past consultations on record." 
              : "Your consultation history will appear here after you book your first specialist appointment."}
          </p>
          <button
            type="button"
            onClick={() => onSwitchTab('appointment')}
            className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md flex items-center gap-2 mx-auto transition"
          >
            <Stethoscope className="w-4 h-4" />
            <span>Find & Book a Specialist</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAppointments.map(apt => (
            <div
              key={apt.id}
              onClick={() => setSelectedAppointment(apt)}
              className={`bg-white dark:bg-slate-900 rounded-2xl border shadow-sm hover:shadow-md transition cursor-pointer group ${
                apt.status === 'Completed'
                  ? 'border-slate-200 dark:border-slate-800 opacity-75 hover:opacity-100'
                  : 'border-slate-200 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-800'
              }`}
            >
              <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Department Color Bar */}
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${apt.departmentColor} flex items-center justify-center text-white shadow-lg shrink-0`}>
                  <Stethoscope className="w-6 h-6" />
                </div>

                {/* Main Info */}
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                      {apt.doctorName}
                    </h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${apt.statusColor}`}>
                      {getStatusIcon(apt.status)}
                      {apt.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {apt.doctorTitle} • {apt.department}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300 pt-0.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-teal-600" />
                      {apt.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {apt.time}
                    </span>
                    <span className="flex items-center gap-1">
                      {apt.visitType.includes('Telehealth') ? (
                        <Video className="w-3.5 h-3.5 text-indigo-500" />
                      ) : (
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      )}
                      {apt.visitType}
                    </span>
                  </div>
                </div>

                {/* View Details Arrow */}
                <div className="hidden sm:flex items-center">
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-teal-600 transition" />
                </div>
              </div>

              {/* Reason Strip */}
              <div className="px-5 pb-4 pt-0">
                <div className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">Reason: </span>
                  {apt.reason}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Appointment Detail Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto">
            {/* Modal Header */}
            <div className={`p-6 rounded-t-3xl bg-gradient-to-r ${selectedAppointment.departmentColor} text-white relative`}>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/20 hover:bg-white/40 transition"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider opacity-80">
                  Consultation Details
                </div>
                <h3 className="text-xl font-extrabold">{selectedAppointment.doctorName}</h3>
                <p className="text-sm opacity-90">{selectedAppointment.doctorTitle}</p>
                <div className="text-xs font-mono opacity-80 pt-1">
                  Booking ID: {selectedAppointment.appointmentId}
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              {/* Status Badge */}
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${selectedAppointment.statusColor}`}>
                  {getStatusIcon(selectedAppointment.status)}
                  {selectedAppointment.status}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Est. Duration: {selectedAppointment.estimatedDuration}
                </span>
              </div>

              {/* Detail Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Date</div>
                  <div className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-teal-600" />
                    {selectedAppointment.date}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Time</div>
                  <div className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-teal-600" />
                    {selectedAppointment.time}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Visit Type</div>
                  <div className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                    {selectedAppointment.visitType.includes('Telehealth') ? (
                      <Video className="w-3.5 h-3.5 text-indigo-500" />
                    ) : (
                      <MapPin className="w-3.5 h-3.5 text-teal-600" />
                    )}
                    {selectedAppointment.visitType}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Department</div>
                  <div className="text-sm font-bold text-slate-800 dark:text-white">
                    {selectedAppointment.department}
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800">
                <div className="text-[10px] font-bold text-teal-700 dark:text-teal-400 uppercase mb-1">Location / Meeting Link</div>
                <div className="text-sm font-semibold text-teal-900 dark:text-teal-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  {selectedAppointment.location}
                </div>
              </div>

              {/* Reason */}
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase mb-1.5">Reason for Visit</div>
                <p className="text-sm text-slate-700 dark:text-slate-200">{selectedAppointment.reason}</p>
              </div>

              {/* Clinical Notes */}
              {selectedAppointment.notes && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                  <div className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase mb-1">Clinical Notes / Preparation</div>
                  <p className="text-xs text-amber-900 dark:text-amber-200">{selectedAppointment.notes}</p>
                </div>
              )}

              {/* Patient Info */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Patient</div>
                <div className="text-sm font-bold text-slate-800 dark:text-white">
                  {patientName} <span className="text-xs font-mono text-teal-600 dark:text-teal-400 ml-1">{patientId}</span>
                </div>
              </div>

              {/* Action Buttons */}
              {selectedAppointment.status !== 'Completed' && (
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => setSelectedAppointment(null)}
                    className="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Close & Confirm
                  </button>
                  <button
                    onClick={() => handleCancel(selectedAppointment.id)}
                    className="px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/50 dark:hover:bg-red-950 text-red-700 dark:text-red-300 font-bold text-xs border border-red-200 dark:border-red-900 transition"
                  >
                    Cancel Visit
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
