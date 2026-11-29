import React from 'react';
import { 
  Building2, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Phone, 
  Car, 
  CreditCard, 
  Compass, 
  HeartHandshake,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { departments, hospitalInfo } from '../data/hospitalData';

export default function HospitalDirectoryTab({ onSelectDoctorForBooking }) {
  return (
    <div className="space-y-8">
      {/* Directory Hero */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-4 h-4" />
            Hospital Campus Guide & Floor Directory
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {hospitalInfo.name}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {hospitalInfo.address} • {hospitalInfo.operatingHours}
          </p>
        </div>

        {/* Quick Quick Facts */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white">Level 1 Trauma</div>
              <div className="text-slate-500 text-[11px]">24/7 Surgical Readiness</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white">Free ER Valet</div>
              <div className="text-slate-500 text-[11px]">Structure B & EV Ports</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white">24/7 Pharmacy</div>
              <div className="text-slate-500 text-[11px]">Main Lobby Level 1</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white">All Major Insurances</div>
              <div className="text-slate-500 text-[11px]">Anthem, Aetna, Medicare</div>
            </div>
          </div>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Compass className="w-5 h-5 text-teal-600" />
          Clinical Department Directory
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-bold border ${dept.bgColor}`}>
                  {dept.name}
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {dept.description}
                </p>
                <div className="pt-2 text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
                  <div className="flex items-center gap-1 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>Location: {dept.floor}</span>
                  </div>
                  <div className="text-slate-500">
                    Lead: {dept.leadDoctor}
                  </div>
                  <div className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    Avg Wait: {dept.waitEstimate}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hospital Visiting Guidelines & Facilities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-3">
          <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-teal-600" />
            Patient Visiting Hours & Policies
          </h4>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>General Inpatient Wards:</strong> 8:00 AM – 8:30 PM daily (up to 2 visitors at bedside).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Intensive Care Unit (ICU):</strong> 24-hour access for immediate family members with designated rest rooms.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Pediatrics:</strong> 1 parent or guardian permitted 24/7 rooming-in accommodations.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-3">
          <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-teal-600" />
            Accepted Health Insurance & Billing
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            PulseGuard participates in in-network provider agreements with major national carriers including Blue Cross Blue Shield, Aetna, Cigna, UnitedHealthcare, Humana, Medicare, and Medicaid.
          </p>
          <div className="pt-2 text-xs text-teal-700 dark:text-teal-300 font-semibold">
            Financial counseling & transparent price estimates available at the Patient Concierge Desk (Lobby Floor).
          </div>
        </div>
      </div>
    </div>
  );
}
