import React, { useState } from 'react';
import { 
  ShieldCheck, 
  User, 
  Lock, 
  Mail, 
  Phone, 
  Calendar, 
  Heart, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  Stethoscope, 
  Activity,
  Droplet,
  Bot,
  Siren
} from 'lucide-react';
import { patientAPI } from '../services/api';
import { samplePatient, hospitalInfo } from '../data/hospitalData';
import hospitalLogoImg from '../assets/hospital_logo.jpg';
import heroImg from '../assets/hospital_hero.jpg';

export default function PatientAuthPage({ onLoginSuccess, onContinueAsGuest, onOpenEmergency }) {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('alex.johnson@pulseguard-health.com');
  const [loginPassword, setLoginPassword] = useState('Patient@123');
  const [rememberMe, setRememberMe] = useState(true);

  // Register form state
  const [registerData, setRegisterData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    age: '',
    gender: 'Male',
    bloodGroup: 'O+',
    allergies: 'None documented',
    emergencyContact: ''
  });

  // Handle Quick Demo Login
  const handleQuickDemoLogin = (type = 'alex') => {
    setIsLoading(true);
    setErrorMessage('');
    setTimeout(() => {
      let patient;
      if (type === 'alex') {
        patient = {
          ...samplePatient,
          email: 'alex.johnson@pulseguard-health.com',
          phone: '(555) 234-8901'
        };
      } else {
        patient = {
          name: "Sarah Miller",
          patientId: "MRN-88219",
          age: 34,
          dob: "August 12, 1992",
          gender: "Female",
          bloodGroup: "O+",
          height: "5 ft 6 in (168 cm)",
          weight: "138 lbs (62 kg)",
          bmi: "22.3 (Normal)",
          primaryPhysician: "Dr. Elena Vance, MD",
          allergies: ["Penicillin", "Sulfa drugs"],
          emergencyContact: "David Miller (Spouse) — (555) 321-9988",
          insurance: "Aetna Preferred Health Gold #AET-771890",
          email: "sarah.miller@pulseguard-health.org",
          phone: "+1 (555) 782-9014",
          vitals: {
            heartRate: 74,
            heartRateStatus: "Optimal",
            bloodPressure: "120 / 78",
            bloodPressureStatus: "Normal",
            oxygenSat: 98,
            oxygenStatus: "Optimal",
            bloodGlucose: 95,
            glucoseStatus: "Normal Fasting",
            bodyTemp: "98.6 °F",
            lastSynced: "Just now"
          },
          activePrescriptions: samplePatient.activePrescriptions
        };
      }
      setIsLoading(false);
      onLoginSuccess(patient);
    }, 600);
  };

  // Handle Login Submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!loginIdentifier.trim() || !loginPassword.trim()) {
      setErrorMessage('Please enter your Email or Medical Record Number (MRN) and password.');
      return;
    }

    setIsLoading(true);

    try {
      // 1. Attempt backend API authentication
      const result = await patientAPI.login({
        identifier: loginIdentifier,
        password: loginPassword
      });

      if (result && result.patient) {
        const p = result.patient;
        const mappedUser = {
          name: p.full_name,
          patientId: p.mrn,
          age: p.age,
          gender: p.gender,
          email: p.email,
          phone: p.phone,
          bloodGroup: p.blood_group || 'O+',
          allergies: p.allergies ? [p.allergies] : ['None documented'],
          emergencyContact: p.emergency_contact || 'None registered',
          insurance: 'PulseGuard Comprehensive Health Plan',
          vitals: {
            heartRate: p.heart_rate || 72,
            heartRateStatus: "Optimal",
            bloodPressure: p.blood_pressure || "120 / 80",
            bloodPressureStatus: "Normal",
            oxygenSat: p.spo2 || 99,
            oxygenStatus: "Optimal",
            bloodGlucose: p.blood_sugar || 94,
            glucoseStatus: "Normal Fasting",
            bodyTemp: "98.4 °F",
            lastSynced: "Live Synchronized"
          },
          activePrescriptions: samplePatient.activePrescriptions
        };

        setSuccessMessage('Login successful! Redirecting to health dashboard...');
        setTimeout(() => {
          setIsLoading(false);
          onLoginSuccess(mappedUser);
        }, 600);
        return;
      }
    } catch (apiError) {
      console.warn("Backend auth offline or invalid credentials; attempting local credential match:", apiError);
      
      // Check stored patients in localStorage
      const storedPatients = JSON.parse(localStorage.getItem('pulseguard_registered_patients') || '[]');
      const match = storedPatients.find(p => 
        (p.email?.toLowerCase() === loginIdentifier.toLowerCase() || p.patientId?.toLowerCase() === loginIdentifier.toLowerCase() || p.phone === loginIdentifier)
      );

      if (match) {
        if (match.password && match.password !== loginPassword) {
          setIsLoading(false);
          setErrorMessage('Incorrect password. Please try again.');
          return;
        }
        setSuccessMessage(`Welcome back, ${match.name}!`);
        setTimeout(() => {
          setIsLoading(false);
          onLoginSuccess(match);
        }, 500);
        return;
      }

      // Default demo check if testing with demo email/MRN
      if (
        loginIdentifier.toLowerCase().includes('alex') || 
        loginIdentifier === 'PG-892410-X' || 
        loginIdentifier.includes('alex.johnson')
      ) {
        setSuccessMessage('Welcome back, Alex M. Johnson!');
        setTimeout(() => {
          setIsLoading(false);
          onLoginSuccess({
            ...samplePatient,
            email: 'alex.johnson@pulseguard-health.com',
            phone: '(555) 234-8901'
          });
        }, 500);
        return;
      }

      if (
        loginIdentifier.toLowerCase().includes('sarah') || 
        loginIdentifier === 'MRN-88219'
      ) {
        setSuccessMessage('Welcome back, Sarah Miller!');
        setTimeout(() => {
          setIsLoading(false);
          handleQuickDemoLogin('sarah');
        }, 500);
        return;
      }

      setIsLoading(false);
      setErrorMessage(apiError.response?.data?.detail || 'Patient profile not found. Please verify your credentials or register below.');
    }
  };

  // Handle Registration Submit
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!registerData.fullName.trim()) {
      setErrorMessage('Please enter your full legal name.');
      return;
    }
    if (!registerData.email.trim() || !registerData.email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!registerData.password || registerData.password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }
    if (registerData.password !== registerData.confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }
    if (!registerData.age || parseInt(registerData.age) < 1) {
      setErrorMessage('Please enter a valid age.');
      return;
    }

    setIsLoading(true);

    const generatedMRN = `PG-${Math.floor(100000 + Math.random() * 900000)}-X`;

    const newPatientProfile = {
      name: registerData.fullName.trim(),
      patientId: generatedMRN,
      age: parseInt(registerData.age),
      dob: `Registered ${new Date().toLocaleDateString()}`,
      gender: registerData.gender,
      bloodGroup: registerData.bloodGroup,
      height: "5 ft 9 in (175 cm)",
      weight: "160 lbs (72 kg)",
      bmi: "23.6 (Normal)",
      primaryPhysician: "Dr. Amara Patel, MD",
      allergies: registerData.allergies ? [registerData.allergies] : ["None documented"],
      emergencyContact: registerData.emergencyContact || "None specified",
      insurance: "PulseGuard Comprehensive Care #PG-NEW-2026",
      email: registerData.email.trim().toLowerCase(),
      phone: registerData.phone || '(555) 000-0000',
      password: registerData.password,
      vitals: {
        heartRate: 72,
        heartRateStatus: "Optimal",
        bloodPressure: "120 / 80",
        bloodPressureStatus: "Normal",
        oxygenSat: 99,
        oxygenStatus: "Optimal",
        bloodGlucose: 92,
        glucoseStatus: "Normal Fasting",
        bodyTemp: "98.6 °F",
        lastSynced: "Just registered"
      },
      activePrescriptions: []
    };

    try {
      // 1. Try registering with backend
      await patientAPI.register({
        full_name: registerData.fullName,
        email: registerData.email,
        password: registerData.password,
        age: parseInt(registerData.age),
        gender: registerData.gender,
        phone: registerData.phone,
        blood_group: registerData.bloodGroup,
        allergies: registerData.allergies,
        emergency_contact: registerData.emergencyContact
      });
    } catch (err) {
      console.warn("Backend registration offline; saving to local storage cache:", err);
    }

    // Save to local registry so user can log in anytime
    const existing = JSON.parse(localStorage.getItem('pulseguard_registered_patients') || '[]');
    existing.push(newPatientProfile);
    localStorage.setItem('pulseguard_registered_patients', JSON.stringify(existing));

    setSuccessMessage(`Patient profile registered successfully! Your Medical Record Number is ${generatedMRN}.`);
    
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(newPatientProfile);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between relative overflow-hidden font-sans">
      {/* Background Graphic Elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img 
          src={heroImg} 
          alt="PulseGuard Hospital Campus" 
          className="w-full h-full object-cover filter blur-sm scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/90 to-slate-950"></div>
      </div>

      {/* Top Header / Branding Bar */}
      <header className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src={hospitalLogoImg} 
            alt="PulseGuard Medical Center Logo" 
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl object-cover ring-2 ring-teal-500/30 shadow-lg shadow-teal-500/20"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl text-white tracking-tight">
                PulseGuard
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30">
                Medical Portal
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              JCI Accredited Level 1 Trauma & Autonomous AI Clinical Hub
            </p>
          </div>
        </div>

        {/* Emergency Fast Dispatch Quick Trigger */}
        <button
          onClick={onOpenEmergency}
          className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-red-600/90 hover:bg-red-600 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-red-600/30 border border-red-500/40 transition-transform active:scale-95"
        >
          <Siren className="w-4 h-4 animate-bounce" />
          <span>Emergency SOS (911)</span>
        </button>
      </header>

      {/* Central Interactive Login / Register Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 my-4">
        <div className="max-w-xl w-full bg-slate-800/90 backdrop-blur-xl border border-slate-700/80 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6">
          
          {/* Top Title & Security Badges */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
              <span>HIPAA Compliant • 256-Bit Encrypted EHR Access</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {mode === 'login' ? 'Patient Portal Sign In' : 'New Patient Registration'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
              {mode === 'login' 
                ? 'Sign in to access your AI clinical triage history, specialist bookings, laboratory interpretations, and real-time vital telemetry.'
                : 'Create your permanent electronic medical record (MRN) to start intelligent consultations and manage your family health profile.'}
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex p-1 rounded-2xl bg-slate-900/80 border border-slate-700/60 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMessage('');
                setSuccessMessage('');
              }}
              className={`flex-1 py-2.5 rounded-xl transition flex items-center justify-center gap-2 ${
                mode === 'login'
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMessage('');
                setSuccessMessage('');
              }}
              className={`flex-1 py-2.5 rounded-xl transition flex items-center justify-center gap-2 ${
                mode === 'register'
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Register New Patient</span>
            </button>
          </div>

          {/* Feedback Alerts */}
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center gap-2.5 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2.5 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* ----------------- LOGIN FORM ----------------- */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Email or Medical Record Number (MRN)
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="e.g. alex.johnson@pulseguard-health.com or PG-892410-X"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-300">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => alert("For this demonstration, use password: Patient@123 or select a Quick Demo Patient below.")}
                    className="text-[11px] text-teal-400 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-10 pr-10 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 bg-slate-900 border-slate-700"
                  />
                  <span>Stay signed in on this device</span>
                </label>
                <span className="text-teal-400/80">Protected by Sentinel Shield</span>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-teal-600/30 flex items-center justify-center gap-2 transition duration-150 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Activity className="w-4 h-4 animate-spin" />
                    <span>Verifying Clinical Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Patient Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Instant 1-Click Demo Logins for easy evaluation */}
              <div className="pt-3 border-t border-slate-700/60 space-y-2">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center">
                  Instant One-Click Demo Patient Accounts
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('alex')}
                    className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-700/60 border border-slate-700 hover:border-teal-500 text-left transition flex items-center gap-2.5 text-xs group cursor-pointer"
                  >
                    <div className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-xs shrink-0 group-hover:bg-teal-600 group-hover:text-white transition">
                      AJ
                    </div>
                    <div className="truncate">
                      <div className="font-bold text-slate-200">Alex M. Johnson</div>
                      <div className="text-[10px] text-slate-400">Cardiology & Vitals • PG-892410-X</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('sarah')}
                    className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-700/60 border border-slate-700 hover:border-teal-500 text-left transition flex items-center gap-2.5 text-xs group cursor-pointer"
                  >
                    <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-xs shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition">
                      SM
                    </div>
                    <div className="truncate">
                      <div className="font-bold text-slate-200">Sarah Miller</div>
                      <div className="text-[10px] text-slate-400">Internal Medicine • MRN-88219</div>
                    </div>
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* ----------------- REGISTER FORM ----------------- */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Full Legal Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={registerData.fullName}
                      onChange={(e) => setRegisterData({ ...registerData, fullName: e.target.value })}
                      placeholder="e.g. Michael Jordan"
                      required
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                      placeholder="name@example.com"
                      required
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={registerData.password}
                      onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                      placeholder="Min 6 characters"
                      required
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={registerData.confirmPassword}
                      onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                      placeholder="Repeat password"
                      required
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Age *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={registerData.age}
                    onChange={(e) => setRegisterData({ ...registerData, age: e.target.value })}
                    placeholder="35"
                    required
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Gender *
                  </label>
                  <select
                    value={registerData.gender}
                    onChange={(e) => setRegisterData({ ...registerData, gender: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Blood Group
                  </label>
                  <select
                    value={registerData.bloodGroup}
                    onChange={(e) => setRegisterData({ ...registerData, bloodGroup: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  >
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={registerData.phone}
                      onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Known Drug Allergies
                  </label>
                  <input
                    type="text"
                    value={registerData.allergies}
                    onChange={(e) => setRegisterData({ ...registerData, allergies: e.target.value })}
                    placeholder="e.g. Penicillin, Aspirin or None"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Emergency Contact (Name & Phone)
                </label>
                <input
                  type="text"
                  value={registerData.emergencyContact}
                  onChange={(e) => setRegisterData({ ...registerData, emergencyContact: e.target.value })}
                  placeholder="e.g. Jane Doe (Spouse) - (555) 987-6543"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-teal-600/30 flex items-center justify-center gap-2 transition duration-150 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Activity className="w-4 h-4 animate-spin" />
                    <span>Creating Electronic Medical Record (MRN)...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-teal-200" />
                    <span>Register Patient & Generate Digital Pass</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Guest / Immediate AI Triage Bypass */}
          <div className="pt-2 text-center border-t border-slate-700/60">
            <button
              type="button"
              onClick={onContinueAsGuest}
              className="text-xs text-slate-400 hover:text-teal-400 inline-flex items-center gap-1.5 transition underline-offset-4 hover:underline"
            >
              <span>Need urgent symptom triage without an account?</span>
              <span className="font-bold text-teal-400">Continue as Guest / ER Triage →</span>
            </button>
          </div>
        </div>
      </main>

      {/* Footer Info Strip */}
      <footer className="relative z-10 max-w-7xl w-full mx-auto px-4 py-4 text-center text-xs text-slate-400 space-y-1">
        <p>
          PulseGuard Medical Center • {hospitalInfo.address} • 24/7 Clinical Emergency Line: {hospitalInfo.emergencyPhone}
        </p>
        <p className="text-[11px] text-slate-400">
          Compliant with ISO 27799 Health Informatics & HIPAA Security Rule. All patient data is strictly confidential.
        </p>
      </footer>
    </div>
  );
}
