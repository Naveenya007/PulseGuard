import React, { useState } from 'react';
import { 
  Activity, 
  Heart, 
  Droplet, 
  Thermometer, 
  Wind, 
  Pill, 
  Shield, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Download, 
  QrCode,
  UserCheck
} from 'lucide-react';
import { samplePatient } from '../data/hospitalData';

export default function PatientPortalTab({ currentUser }) {
  // Merge real logged-in user data with samplePatient defaults
  const basePatient = currentUser && currentUser.patientId !== 'GUEST'
    ? {
        ...samplePatient,
        name: currentUser.name || samplePatient.name,
        patientId: currentUser.patientId || samplePatient.patientId,
        age: currentUser.age || samplePatient.age,
        gender: currentUser.gender || samplePatient.gender,
        bloodGroup: currentUser.bloodGroup || samplePatient.bloodGroup,
        allergies: Array.isArray(currentUser.allergies) ? currentUser.allergies : [currentUser.allergies || 'None documented'],
        emergencyContact: currentUser.emergencyContact || samplePatient.emergencyContact,
        insurance: currentUser.insurance || samplePatient.insurance,
        vitals: currentUser.vitals || samplePatient.vitals,
        activePrescriptions: (currentUser.activePrescriptions && currentUser.activePrescriptions.length > 0)
          ? currentUser.activePrescriptions 
          : samplePatient.activePrescriptions
      }
    : samplePatient;
  const [patient, setPatient] = useState(basePatient);
  const [dosesTaken, setDosesTaken] = useState({});
  const [isSyncing, setIsSyncing] = useState(false);
  const [refillStatus, setRefillStatus] = useState({});

  const handleSimulateSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setPatient(prev => ({
        ...prev,
        vitals: {
          ...prev.vitals,
          heartRate: Math.floor(68 + Math.random() * 8),
          bloodPressure: `${Math.floor(116 + Math.random() * 6)} / ${Math.floor(74 + Math.random() * 6)}`,
          bloodGlucose: Math.floor(92 + Math.random() * 6),
          lastSynced: "Just now (Synced via Apple Health / Oura Ring)"
        }
      }));
      setIsSyncing(false);
    }, 1200);
  };

  const toggleDose = (rxId) => {
    setDosesTaken(prev => ({
      ...prev,
      [rxId]: !prev[rxId]
    }));
  };

  const requestRefill = (rxId) => {
    setRefillStatus(prev => ({
      ...prev,
      [rxId]: 'Request Sent to Pharmacy'
    }));
  };

  return (
    <div className="space-y-6">
      {/* Patient Overview Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-600 to-cyan-700 text-white flex items-center justify-center font-extrabold text-xl shadow-lg shadow-teal-500/20 shrink-0">
              {patient.name ? patient.name.split(' ').map(n => n[0]).join('').slice(0, 2) : 'PT'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {patient.name}
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" /> Active Patient
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1">
                <span>Record ID: <strong className="text-slate-700 dark:text-slate-200 font-mono">{patient.patientId}</strong></span>
                <span>•</span>
                <span>Age: <strong>{patient.age} yrs</strong> ({patient.dob})</span>
                <span>•</span>
                <span>Blood Type: <strong className="text-rose-600 font-bold">{patient.bloodGroup}</strong></span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => alert("Digital Patient Health ID Card exported to wallet.")}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
            >
              <QrCode className="w-4 h-4 text-teal-600" />
              <span>Digital Health ID</span>
            </button>
            <button
              onClick={handleSimulateSync}
              disabled={isSyncing}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing Sensors...' : 'Sync Wearables'}</span>
            </button>
          </div>
        </div>

        {/* Demographics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div>
            <span className="text-slate-400 block text-[11px]">PRIMARY PHYSICIAN</span>
            <strong className="text-slate-800 dark:text-slate-200">{patient.primaryPhysician}</strong>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">ALLERGIES</span>
            <strong className="text-rose-600 font-bold">{patient.allergies.join(', ')}</strong>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">INSURANCE STATUS</span>
            <strong className="text-teal-600 dark:text-teal-400">{patient.insurance}</strong>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">EMERGENCY CONTACT</span>
            <strong className="text-slate-800 dark:text-slate-200">{patient.emergencyContact}</strong>
          </div>
        </div>
      </div>

      {/* Vitals Telemetry Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-1">
          <span className="uppercase tracking-wider">LIVE BIOMETRIC TELEMETRY</span>
          <span>{patient.vitals.lastSynced}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Heart Rate */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 block font-medium">Heart Rate</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">{patient.vitals.heartRate}</span>
                <span className="text-xs text-slate-500">BPM</span>
              </div>
              <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                {patient.vitals.heartRateStatus}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/50 flex items-center justify-center text-rose-500">
              <Heart className="w-6 h-6 animate-pulse" />
            </div>
          </div>

          {/* Blood Pressure */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 block font-medium">Blood Pressure</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">{patient.vitals.bloodPressure}</span>
                <span className="text-xs text-slate-500">mmHg</span>
              </div>
              <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                {patient.vitals.bloodPressureStatus}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950/50 flex items-center justify-center text-teal-600">
              <Activity className="w-6 h-6" />
            </div>
          </div>

          {/* Oxygen Saturation */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 block font-medium">Oxygen Sat (SpO2)</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">{patient.vitals.oxygenSat}%</span>
              </div>
              <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                {patient.vitals.oxygenStatus}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-950/50 flex items-center justify-center text-cyan-600">
              <Wind className="w-6 h-6" />
            </div>
          </div>

          {/* Blood Glucose */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 block font-medium">Blood Glucose</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">{patient.vitals.bloodGlucose}</span>
                <span className="text-xs text-slate-500">mg/dL</span>
              </div>
              <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                {patient.vitals.glucoseStatus}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600">
              <Droplet className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Active Prescriptions & Adherence */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <Pill className="w-5 h-5 text-teal-600" />
              Prescriptions & Smart Medication Schedule
            </h3>
            <p className="text-xs text-slate-500">Track doses, receive safety alerts, and manage direct pharmacy refills.</p>
          </div>
          <span className="text-xs font-bold text-teal-600 bg-teal-50 dark:bg-teal-950 px-3 py-1 rounded-full">
            {Object.values(dosesTaken).filter(Boolean).length} / {patient.activePrescriptions.length} Doses Taken Today
          </span>
        </div>

        <div className="space-y-3">
          {patient.activePrescriptions.map((rx) => {
            const isTaken = dosesTaken[rx.id];
            const refillMsg = refillStatus[rx.id];

            return (
              <div
                key={rx.id}
                className={`p-4 rounded-2xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isTaken 
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800' 
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleDose(rx.id)}
                    className={`mt-0.5 p-1 rounded-lg border transition ${
                      isTaken 
                        ? 'bg-emerald-600 text-white border-emerald-600' 
                        : 'border-slate-300 dark:border-slate-600 text-transparent hover:border-teal-500'
                    }`}
                    title={isTaken ? "Mark dose uncompleted" : "Mark dose as taken"}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </button>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className={`font-bold text-sm text-slate-900 dark:text-white ${isTaken ? 'line-through text-slate-400' : ''}`}>
                        {rx.name}
                      </h4>
                      <span className="text-xs px-2 py-0.5 rounded bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-mono">
                        {rx.dosage}
                      </span>
                      <span className="text-[10px] text-teal-700 dark:text-teal-300 font-semibold">
                        ({rx.purpose})
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Instructions: <strong>{rx.frequency}</strong> • Prescribed by {rx.prescribedBy}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-teal-600" />
                        Next Dose: <strong>{rx.nextDose}</strong>
                      </span>
                      <span>•</span>
                      <span>Refills Left: <strong>{rx.refillsLeft}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  {refillMsg ? (
                    <span className="text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1.5 rounded-lg border border-teal-200">
                      ✓ {refillMsg}
                    </span>
                  ) : (
                    <button
                      onClick={() => requestRefill(rx.id)}
                      className="px-3.5 py-1.5 border border-slate-200 dark:border-slate-700 hover:border-teal-400 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition"
                    >
                      Request Refill
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
