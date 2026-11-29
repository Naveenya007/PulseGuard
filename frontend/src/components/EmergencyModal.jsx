import React, { useState, useEffect } from 'react';
import { Siren, PhoneCall, Navigation, Clock, ShieldAlert, X, CheckCircle, Ambulance, Activity } from 'lucide-react';
import { hospitalInfo, liveTelemetry } from '../data/hospitalData';

export default function EmergencyModal({ isOpen, onClose }) {
  const [dispatchStatus, setDispatchStatus] = useState('idle'); // idle, dispatching, dispatched
  const [etaSeconds, setEtaSeconds] = useState(360); // 6 minutes

  useEffect(() => {
    let timer;
    if (dispatchStatus === 'dispatched' && etaSeconds > 0) {
      timer = setInterval(() => {
        setEtaSeconds(prev => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [dispatchStatus, etaSeconds]);

  if (!isOpen) return null;

  const handleSimulateDispatch = () => {
    setDispatchStatus('dispatching');
    setTimeout(() => {
      setDispatchStatus('dispatched');
    }, 1500);
  };

  const formatEta = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border-2 border-red-500 overflow-hidden">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-full animate-bounce">
              <Siren className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">EMERGENCY SOS RESPONSE</h2>
              <p className="text-xs text-red-100">PulseGuard Trauma & Acute Critical Care Center</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/20 transition-colors text-white"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[85vh] overflow-y-auto">
          {/* Life Threat Warning */}
          <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-red-900 dark:text-red-200">
            <ShieldAlert className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
            <div className="text-sm">
              <span className="font-bold">Life-Threatening Symptoms?</span> If you or someone with you has crushing chest pain, difficulty breathing, slurred speech, sudden paralysis, or uncontrollable bleeding, call Emergency Services immediately.
            </div>
          </div>

          {/* Quick Call Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a 
              href="tel:108"
              className="flex items-center justify-center gap-3 py-4 px-6 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-600/30 transition transform hover:-translate-y-0.5"
            >
              <PhoneCall className="w-5 h-5 animate-pulse" />
              <span>Call 108 / 112 (Ambulance Helpline)</span>
            </a>
            <a 
              href="tel:18005557857"
              className="flex items-center justify-center gap-3 py-4 px-6 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl transition transform hover:-translate-y-0.5"
            >
              <Activity className="w-5 h-5 text-teal-400" />
              <span>Hospital Hotline: 1800-555-PULSE</span>
            </a>
          </div>

          {/* Live Hospital Emergency Stats */}
          <div className="grid grid-cols-3 gap-3 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 text-center">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">ER Wait Time</div>
              <div className="text-xl font-bold text-red-600 dark:text-red-400">{liveTelemetry.erWaitMinutes} mins</div>
              <div className="text-[11px] text-slate-500">Triage queue: {liveTelemetry.erTriageQueue} patients</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">ICU Beds Ready</div>
              <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{liveTelemetry.icuBedsAvailable} / {liveTelemetry.icuBedsTotal}</div>
              <div className="text-[11px] text-slate-500">Trauma Bay ready</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Ambulances Ready</div>
              <div className="text-xl font-bold text-teal-600 dark:text-teal-400">{liveTelemetry.activeAmbulancesReady} units</div>
              <div className="text-[11px] text-slate-500">Paramedic crews active</div>
            </div>
          </div>

          {/* Ambulance Dispatch Simulation */}
          <div className="p-5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-800/30">
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-2">
              <Ambulance className="w-5 h-5 text-red-600" />
              PulseGuard Rapid Paramedic Dispatch
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              Trigger GPS-connected ambulance dispatch with onboard cardiac telemetry and mobile physician uplink.
            </p>

            {dispatchStatus === 'idle' && (
              <button 
                onClick={handleSimulateDispatch}
                className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold rounded-lg shadow transition flex items-center justify-center gap-2 text-sm"
              >
                <Ambulance className="w-4 h-4" />
                Dispatch Closest Paramedic Unit to My Location
              </button>
            )}

            {dispatchStatus === 'dispatching' && (
              <div className="py-4 text-center space-y-2">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-red-500 border-t-transparent"></div>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Transmitting GPS coordinates to dispatch tower...</p>
              </div>
            )}

            {dispatchStatus === 'dispatched' && (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                    <CheckCircle className="w-5 h-5" />
                    Ambulance Unit #41 En Route!
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-600 text-white text-xs font-semibold rounded-full animate-pulse">
                    Live GPS
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span>Estimated Arrival Time:</span>
                  <span className="text-base font-extrabold text-slate-900 dark:text-white font-mono">{formatEta(etaSeconds)}</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full transition-all duration-1000"
                    style={{ width: `${Math.min(100, ((360 - etaSeconds) / 360) * 100)}%` }}
                  ></div>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Paramedics on board: Paramedic Tyler S. & EMT Sarah K. • Hospital receiving bay notified.
                </p>
              </div>
            )}
          </div>

          {/* Hospital Address & Directions */}
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-1.5">
              <Navigation className="w-4 h-4 text-teal-600" />
              <span>{hospitalInfo.address}</span>
            </div>
            <a 
              href={`https://maps.google.com/?q=${encodeURIComponent(hospitalInfo.name + ' ' + hospitalInfo.address)}`} 
              target="_blank" 
              rel="noreferrer"
              className="text-teal-600 dark:text-teal-400 hover:underline font-semibold"
            >
              Open GPS Navigation &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
