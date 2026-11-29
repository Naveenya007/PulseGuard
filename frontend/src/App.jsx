import React, { useState } from 'react';
import Navbar from './components/Navbar';
import EmergencyModal from './components/EmergencyModal';
import PatientAuthPage from './components/PatientAuthPage';
import AIAssistantTab from './components/AIAssistantTab';
import AppointmentTab from './components/AppointmentTab';
import LabAnalyzerTab from './components/LabAnalyzerTab';
import PatientPortalTab from './components/PatientPortalTab';
import PatientDashboardTab from './components/PatientDashboardTab';
import ClinicalQueueTab from './components/ClinicalQueueTab';
import HospitalDirectoryTab from './components/HospitalDirectoryTab';
import { hospitalInfo } from './data/hospitalData';

export default function App() {
  const [activeTab, setActiveTab] = useState('triage');
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState({ doctor: null, triageData: null });

  // Auth / session state — null means not logged in, shows auth page
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthPage, setShowAuthPage] = useState(true);

  const handleSelectDoctorForBooking = (doctor, triageData) => {
    setBookingPrefill({ doctor, triageData });
    setActiveTab('appointment');
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setShowAuthPage(false);
    setActiveTab('triage');
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setShowAuthPage(true);
  };

  const handleContinueAsGuest = () => {
    // Allow quick access as an anonymous guest for ER triage
    setCurrentUser({
      name: 'Guest Patient',
      patientId: 'GUEST',
      age: null,
      gender: null,
      bloodGroup: 'Unknown',
      allergies: ['Unknown'],
      emergencyContact: 'None',
      insurance: 'Walk-In / Self-Pay',
      vitals: {
        heartRate: '--',
        heartRateStatus: 'Not synced',
        bloodPressure: '-- / --',
        bloodPressureStatus: 'Not synced',
        oxygenSat: '--',
        oxygenStatus: 'Not synced',
        bloodGlucose: '--',
        glucoseStatus: 'Not synced',
        bodyTemp: '--',
        lastSynced: 'Sign in to sync vitals'
      },
      activePrescriptions: []
    });
    setShowAuthPage(false);
    setActiveTab('triage');
  };

  // Show Auth page (Login / Register) as the first screen
  if (showAuthPage) {
    return (
      <>
        <PatientAuthPage
          onLoginSuccess={handleLoginSuccess}
          onContinueAsGuest={handleContinueAsGuest}
          onOpenEmergency={() => setIsEmergencyOpen(true)}
        />
        <EmergencyModal
          isOpen={isEmergencyOpen}
          onClose={() => setIsEmergencyOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        currentUser={currentUser}
        onSignOut={handleSignOut}
        onOpenAuth={() => setShowAuthPage(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Logged-in greeting banner for named patients */}
        {currentUser && currentUser.patientId !== 'GUEST' && (
          <div className="mb-6 px-4 py-3 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900 flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                {currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <span className="font-bold text-teal-800 dark:text-teal-200">
                  Welcome back, {currentUser.name.split(' ')[0]}!
                </span>
                <span className="ml-2 text-xs text-teal-600 dark:text-teal-400 font-mono">
                  {currentUser.patientId}
                </span>
              </div>
            </div>
            <span className="text-xs text-teal-600 dark:text-teal-400 hidden sm:block">
              Your clinical session is active & secured by Sentinel Shield.
            </span>
          </div>
        )}

        {activeTab === 'triage' && (
          <AIAssistantTab
            onSelectDoctorForBooking={handleSelectDoctorForBooking}
            onOpenEmergency={() => setIsEmergencyOpen(true)}
          />
        )}

        {activeTab === 'appointment' && (
          <AppointmentTab
            initialDoctor={bookingPrefill.doctor}
            triageData={bookingPrefill.triageData}
          />
        )}

        {activeTab === 'records' && (
          <LabAnalyzerTab
            onSelectDoctorForBooking={handleSelectDoctorForBooking}
          />
        )}

        {activeTab === 'portal' && (
          <PatientPortalTab currentUser={currentUser} />
        )}

        {activeTab === 'dashboard' && (
          <PatientDashboardTab 
            currentUser={currentUser}
            onSwitchTab={setActiveTab}
          />
        )}

        {activeTab === 'queue' && (
          <ClinicalQueueTab />
        )}

        {activeTab === 'hospital' && (
          <HospitalDirectoryTab
            onSelectDoctorForBooking={handleSelectDoctorForBooking}
          />
        )}
      </main>

      {/* Emergency SOS Modal */}
      <EmergencyModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-12 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white font-bold">
                  PG
                </div>
                <span className="font-extrabold text-lg text-white">PulseGuard AI</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Autonomous Hospital Assistant & Clinical Intelligence System. Delivering precision medical triage, appointment fast-tracking, and digital patient records.
              </p>
              <div className="text-xs text-emerald-400 flex items-center gap-1.5 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Emergency Trauma Bays: Active 24/7
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Quick Navigation</h4>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => setActiveTab('triage')} className="hover:text-teal-400 transition">Dr. Nova AI Triage Assistant</button></li>
                <li><button onClick={() => setActiveTab('dashboard')} className="hover:text-teal-400 transition">Scheduled Consultations Dashboard</button></li>
                <li><button onClick={() => setActiveTab('appointment')} className="hover:text-teal-400 transition">Specialist Appointment Booking</button></li>
                <li><button onClick={() => setActiveTab('records')} className="hover:text-teal-400 transition">AI Diagnostic Lab Interpreter</button></li>
                <li><button onClick={() => setActiveTab('portal')} className="hover:text-teal-400 transition">Patient Vitals & Smart Rx</button></li>
                <li><button onClick={() => setActiveTab('queue')} className="hover:text-teal-400 transition">Physician Clinical Queue</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Emergency & Contact</h4>
              <div className="space-y-2 text-xs text-slate-400">
                <p>Hospital Dispatch: <strong className="text-white">{hospitalInfo.phone}</strong></p>
                <p>Emergency Trauma: <strong className="text-red-400">{hospitalInfo.emergencyPhone}</strong></p>
                <p>Address: <span className="text-slate-300">{hospitalInfo.address}</span></p>
                <p>Level 1 Trauma Facility • Magnet Recognized</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Clinical Notice</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                PulseGuard AI provides automated triage decision support and patient education. It does not substitute for licensed emergency medical evaluation. In acute life-threatening emergencies, immediately dial 108 / 112 or visit the nearest emergency department.
              </p>
              <div className="pt-3 text-[11px] text-slate-500 flex items-center gap-1">
                <span>© 2026 PulseGuard Medical Center.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
