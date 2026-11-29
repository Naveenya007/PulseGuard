import React, { useState } from 'react';
import { 
  Bot, 
  Calendar, 
  FileText, 
  Activity, 
  Users, 
  Building2, 
  Siren, 
  Clock, 
  Menu, 
  X, 
  ShieldCheck, 
  Globe,
  User,
  LogOut,
  CalendarDays
} from 'lucide-react';
import { liveTelemetry, hospitalInfo } from '../data/hospitalData';
import hospitalLogoImg from '../assets/hospital_logo.jpg';

export default function Navbar({ activeTab, setActiveTab, onOpenEmergency, currentUser, onSignOut, onOpenAuth }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('English');

  const navItems = [
    { id: 'triage', label: 'AI Assistant & Triage', icon: Bot, badge: 'Smart' },
    { id: 'dashboard', label: 'Consultations', icon: CalendarDays, badge: 'My Visits' },
    { id: 'appointment', label: 'Book Specialist', icon: Calendar },
    { id: 'records', label: 'AI Lab & Reports', icon: FileText, badge: 'Analysis' },
    { id: 'portal', label: 'My Vitals & Rx', icon: Activity },
    { id: 'queue', label: 'Clinical Staff View', icon: Users },
    { id: 'hospital', label: 'Hospital Directory', icon: Building2 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      {/* Top Notification Strip */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-slate-300 text-xs px-4 py-1.5 hidden md:flex items-center justify-between border-b border-teal-900/40">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-teal-300 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
            {hospitalInfo.accreditation}
          </span>
          <span className="text-slate-500">•</span>
          <span className="flex items-center gap-1 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            Live ER Wait Time: <strong className="text-emerald-400 ml-1">{liveTelemetry.erWaitMinutes} mins</strong>
          </span>
          <span className="text-slate-500">•</span>
          <span>
            Doctors On-Duty: <strong className="text-teal-300">{liveTelemetry.activeDoctorsOnDuty} Specialists</strong>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-slate-400">
            <Globe className="w-3.5 h-3.5" />
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent text-slate-300 text-xs cursor-pointer focus:outline-none"
            >
              <option value="English" className="text-slate-900">EN (English)</option>
              <option value="Español" className="text-slate-900">ES (Español)</option>
              <option value="Hindi" className="text-slate-900">HI (हिन्दी)</option>
              <option value="Français" className="text-slate-900">FR (Français)</option>
            </select>
          </div>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">
            24/7 Hotline: <strong className="text-white hover:text-teal-300 cursor-pointer">{hospitalInfo.phone}</strong>
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveTab('triage')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden shadow-md shadow-teal-500/20 border border-teal-200 dark:border-teal-700/50 flex items-center justify-center bg-teal-50">
                <img 
                  src={hospitalLogoImg} 
                  alt="PulseGuard Logo" 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300" 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full animate-ping"></span>
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-teal-600 transition">
                  PulseGuard<span className="text-teal-600">AI</span>
                </h1>
                <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 rounded">
                  Hospital AI
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                Autonomous Healthcare & Clinical Intelligence
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-teal-600 rounded-full"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Patient Account, Emergency SOS Button & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Authenticated Patient Chip */}
            {currentUser ? (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div 
                  onClick={() => setActiveTab('portal')}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-slate-700/60 transition cursor-pointer border border-slate-200 dark:border-slate-700"
                  title="View My Vitals & Patient Records"
                >
                  <div className="w-7 h-7 rounded-lg bg-teal-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                    {currentUser.name ? currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2) : 'PT'}
                  </div>
                  <div className="hidden xl:block text-left">
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-tight truncate max-w-[120px]">
                      {currentUser.name}
                    </div>
                    <div className="text-[10px] text-teal-600 dark:text-teal-400 font-mono font-medium">
                      {currentUser.patientId}
                    </div>
                  </div>
                </div>

                <button
                  onClick={onSignOut}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 border border-transparent hover:border-red-200 dark:hover:border-red-900 transition"
                  title="Sign Out of Patient Account"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs transition border border-slate-200 dark:border-slate-700"
              >
                <User className="w-4 h-4 text-teal-600" />
                <span>Sign In</span>
              </button>
            )}

            <button
              onClick={onOpenEmergency}
              className="flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-500/25 transition transform hover:scale-102 active:scale-98 animate-pulse-subtle"
            >
              <Siren className="w-4 h-4 animate-bounce" />
              <span className="tracking-wide">EMERGENCY SOS</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 space-y-2">
          {currentUser && (
            <div className="p-3 mb-2 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-600 text-white font-bold text-xs flex items-center justify-center">
                  {currentUser.name ? currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2) : 'PT'}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100">{currentUser.name}</div>
                  <div className="text-[10px] text-teal-600 dark:text-teal-400 font-mono">{currentUser.patientId}</div>
                </div>
              </div>
              <button
                onClick={() => {
                  onSignOut();
                  setMobileMenuOpen(false);
                }}
                className="text-xs text-red-600 font-bold px-2 py-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40"
              >
                Sign Out
              </button>
            </div>
          )}

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? 'bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
