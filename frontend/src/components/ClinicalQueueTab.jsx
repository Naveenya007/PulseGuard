import React, { useEffect, useState } from 'react';
import {
  AlertCircle, 
  Clock, 
  Stethoscope, 
  RefreshCw
} from 'lucide-react';
import { liveTelemetry } from '../data/hospitalData';
import { triageAPI } from '../services/api';

const mapQueueRecords = (records) => records.map(record => ({
  id: record.triage_id,
  patientName: record.patient_name || 'Anonymous Patient',
  age: record.age,
  urgency: (record.urgency_level || 'ROUTINE').toUpperCase(),
  badgeColor: record.urgency_level === 'CRITICAL'
    ? 'bg-red-100 text-red-700'
    : record.urgency_level === 'URGENT'
      ? 'bg-amber-100 text-amber-700'
      : 'bg-teal-100 text-teal-700',
  time: record.created_at
    ? new Date(record.created_at).toLocaleString()
    : 'Time unavailable',
  dept: record.recommended_dept || 'Not specified',
  status: record.status || 'Triaged',
  symptoms: record.symptoms,
  aiTriage: record.reasoning_summary
}));

export default function ClinicalQueueTab() {
  const [queue, setQueue] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [queueError, setQueueError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const loadQueue = async () => {
    setIsLoading(true);
    setQueueError('');
    try {
      const records = await triageAPI.getQueue();
      setQueue(mapQueueRecords(records));
    } catch (error) {
      console.error('Unable to load the clinical triage queue.', error);
      setQueueError('Could not load triage records from the database. Check that the backend is running, then retry.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    triageAPI.getQueue()
      .then(records => {
        if (isMounted) setQueue(mapQueueRecords(records));
      })
      .catch(error => {
        console.error('Unable to load the clinical triage queue.', error);
        if (isMounted) setQueueError('Could not load triage records from the database. Check that the backend is running, then retry.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredQueue = queue.filter(item => {
    if (filter === 'ALL') return true;
    return item.urgency === filter;
  });

  const criticalCount = queue.filter(item => item.urgency === 'CRITICAL').length;

  const updateStatus = async (id, newStatus) => {
    setUpdatingId(id);
    setQueueError('');
    try {
      await triageAPI.updateStatus(id, newStatus);
      setQueue(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
    } catch (error) {
      console.error('Unable to update triage status.', error);
      setQueueError('Status update failed. Please retry; the database was not updated.');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Clinical Header */}
      <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Stethoscope className="w-4 h-4" />
            Physician & Emergency Department Command Center
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Live AI Patient Triage & Admission Queue
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time feed of patient intakes triaged by Dr. Nova AI with acuity-weighted urgency scoring.
          </p>
        </div>

        {/* Live Metrics */}
        <div className="flex items-center gap-4 text-xs">
          <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-center">
            <span className="text-[11px] text-red-600 dark:text-red-300 font-bold uppercase">Critical Acuity</span>
            <div className="text-xl font-extrabold text-red-700 dark:text-red-400">{criticalCount} Cases</div>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-center">
            <span className="text-[11px] text-slate-500 font-bold uppercase">Avg Triage Speed</span>
            <div className="text-xl font-extrabold text-teal-600">4.2 mins</div>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-center">
            <span className="text-[11px] text-slate-500 font-bold uppercase">Open Beds</span>
            <div className="text-xl font-extrabold text-slate-800 dark:text-slate-200">
              {liveTelemetry.generalBedsAvailable} Beds
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          Showing records saved in the connected database.
        </p>
        <button
          type="button"
          onClick={loadQueue}
          disabled={isLoading}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {queueError && (
        <div role="alert" className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          <span>{queueError}</span>
          <button type="button" onClick={loadQueue} className="font-bold underline">
            Retry
          </button>
        </div>
      )}

      {/* Filter Chips */}
      <div className="flex items-center gap-2">
        {['ALL', 'CRITICAL', 'URGENT', 'MODERATE', 'ROUTINE'].map((urg) => (
          <button
            key={urg}
            onClick={() => setFilter(urg)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              filter === urg
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-slate-400'
            }`}
          >
            {urg === 'ALL' ? `All Patients (${queue.length})` : urg}
          </button>
        ))}
      </div>

      {/* Queue Cards Grid */}
      {isLoading ? (
        <p className="py-8 text-center text-sm text-slate-500">Loading triage records…</p>
      ) : filteredQueue.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500">
          {queue.length === 0
            ? 'No triage records found. Submit a symptom assessment to add one to the database.'
            : 'No records match this urgency filter.'}
        </div>
      ) : <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredQueue.map((item) => (
          <div
            key={item.id}
            className={`bg-white dark:bg-slate-900 rounded-2xl border p-5 shadow-sm space-y-4 transition ${
              item.urgency === 'CRITICAL' 
                ? 'border-red-400 dark:border-red-800 ring-1 ring-red-400/20' 
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    {item.patientName}
                  </h3>
                  {item.age && <span className="text-xs text-slate-400 font-medium">({item.age} yrs)</span>}
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${item.badgeColor}`}>
                    {item.urgency}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>Triaged {item.time}</span>
                  <span>•</span>
                  <span>Routed: <strong>{item.dept}</strong></span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 px-2.5 py-1 rounded-lg border border-teal-200 dark:border-teal-900">
                  {item.status}
                </span>
              </div>
            </div>

            {/* Reported Symptoms */}
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs space-y-1">
              <span className="font-bold text-slate-500 block text-[10px] uppercase">Reported Symptoms</span>
              <p className="text-slate-800 dark:text-slate-200 font-medium">{item.symptoms}</p>
            </div>

            {/* AI Triage Synthesis */}
            <div className="p-3 bg-teal-50/50 dark:bg-teal-950/30 border border-teal-100 dark:border-teal-900 rounded-xl text-xs space-y-1">
              <span className="font-bold text-teal-800 dark:text-teal-300 block text-[10px] uppercase flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-teal-600" /> AI Diagnostic Assessment & Protocol
              </span>
              <p className="text-teal-900 dark:text-teal-200">{item.aiTriage}</p>
            </div>

            {/* Action Buttons for Attending Physician */}
            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => updateStatus(item.id, "Physician In-Room")}
                disabled={updatingId === item.id}
                className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition"
              >
                Mark In-Exam
              </button>
              <button
                onClick={() => updateStatus(item.id, "Discharged with RX")}
                disabled={updatingId === item.id}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
              >
                Discharge
              </button>
              <button
                onClick={() => setSelectedPatient(item)}
                className="px-3 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-semibold flex items-center gap-1 ml-auto"
              >
                <span>Clinical Notes</span>
              </button>
            </div>
          </div>
        ))}
      </div>}

      {/* Add Clinical Note Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Clinical Notes for {selectedPatient.patientName}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Clinical notes are not connected to the database yet. Triage records and status changes are saved.
            </p>
            <button
              type="button"
              onClick={() => setSelectedPatient(null)}
              className="w-full py-2 text-xs font-semibold border rounded-xl text-slate-600 hover:bg-slate-50"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
