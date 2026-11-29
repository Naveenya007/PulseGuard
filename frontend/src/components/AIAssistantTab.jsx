import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  AlertTriangle, 
  ShieldAlert, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  RefreshCw, 
  Mic, 
  MicOff, 
  Volume2, 
  HeartHandshake, 
  Stethoscope,
  HelpCircle,
  Copy,
  Check,
  Activity
} from 'lucide-react';
import { symptomPresets, doctors } from '../data/hospitalData';
import { analyzeSymptoms } from '../services/aiTriageEngine';
import { triageAPI } from '../services/api';
import heroImg from '../assets/hospital_hero.jpg';

export default function AIAssistantTab({ onSelectDoctorForBooking, onOpenEmergency }) {
  const [messages, setMessages] = useState([
    {
      id: 'msg-welcome',
      sender: 'ai',
      time: 'Just now',
      text: "Hello, I am Dr. Nova AI, your intelligent clinical assistant at PulseGuard Medical Center. Describe any symptoms, pain, or health questions you have today, or choose a common symptom category below to start your triage.",
      triageData: null
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [activePreset, setActivePreset] = useState(null);
  const chatBottomRef = useRef(null);
  const chatBoxRef = useRef(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (textToSend) => {
    const query = (textToSend || inputText).trim();
    if (!query) return;

    const userMsgId = 'msg-' + Date.now();
    const newMsg = {
      id: userMsgId,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: query,
      triageData: null
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    setIsTyping(true);

    // AI clinical & conversational reasoning
    setTimeout(async () => {
      let result = analyzeSymptoms(query);
      const aiResponseId = 'msg-ai-' + Date.now();

      if (result.triageData) {
        try {
          const assessment = await triageAPI.analyze({
            symptoms: query,
            patient_name: "Patient Triage"
          });
          result = {
            ...result,
            text: assessment.assistantMessage || result.text,
            triageData: { ...result.triageData, ...assessment }
          };
        } catch (error) {
          console.warn('Backend triage unavailable; showing local assessment.', error);
          result = {
            ...result,
            text: `${result.text}\n\nThe online assessment service is unavailable, so this is a local preliminary response.`
          };
        }
      }

      const aiReply = {
        id: aiResponseId,
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: result.text,
        triageData: result.triageData
      };

      setMessages(prev => [...prev, aiReply]);
      setIsTyping(false);
    }, 850);
  };

  const handlePresetClick = (preset) => {
    setActivePreset(preset.label);
    setInputText(preset.prompt);
    
    // Smoothly scroll the chat conversation into prominent view
    chatBoxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Send the preset query immediately to the AI assistant
    handleSend(preset.prompt);

    setTimeout(() => {
      setActivePreset(null);
    }, 1500);
  };

  const toggleMic = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      if (!isListening) {
        setIsListening(true);
        setTimeout(() => {
          setInputText("I have sharp chest tightness and feeling dizzy after stairs");
          setIsListening(false);
        }, 1500);
      } else {
        setIsListening(false);
      }
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!isListening) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setInputText(transcript);
          setIsListening(false);
        };
        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);
        recognition.start();
      } catch (err) {
        setIsListening(false);
      }
    } else {
      setIsListening(false);
    }
  };

  const handleSpeakLast = () => {
    const lastMsg = [...messages].reverse().find(m => m.sender === 'ai');
    if (lastMsg && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(lastMsg.text);
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCopySummary = (triage, id) => {
    const summary = `PulseGuard AI Triage Summary:\nUrgency: ${triage.urgencyLabel}\nDept: ${triage.departmentName}\nConditions: ${triage.possibleConditions.map(c => c.name).join(', ')}`;
    navigator.clipboard.writeText(summary);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const resetChat = () => {
    setMessages([
      {
        id: 'msg-welcome-new',
        sender: 'ai',
        time: 'Just now',
        text: "New clinical assessment started. What symptoms, questions, or healthcare inquiries can I assist you with today?",
        triageData: null
      }
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Top Visual Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 dark:border-slate-800 bg-gradient-to-r from-teal-900 via-slate-900 to-teal-950 text-white p-6 sm:p-10">
        <div className="absolute inset-0 opacity-20 mix-blend-overlay">
          <img 
            src={heroImg} 
            alt="PulseGuard Medical Facility" 
            className="w-full h-full object-cover"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-semibold backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-teal-300 animate-spin" />
            <span>Autonomous Medical AI Triage • Active Diagnostic Guidance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Instant Clinical Assessment & Smart Hospital Triage
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Consult Dr. Nova AI for instant symptom evaluation, emergency threat detection, specialty department routing, and fast-track booking with our board-certified physicians.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              HIPAA & Clinical Guidelines Compliant
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
              <Stethoscope className="w-4 h-4 text-teal-400" />
              8 Core Specialties Integrated
            </span>
          </div>
        </div>
      </div>

      {/* Symptom Presets Carousel / Quick Chips */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
          <span>COMMON SYMPTOM EXPLORATIONS</span>
          <button 
            onClick={resetChat} 
            className="flex items-center gap-1 text-teal-600 dark:text-teal-400 hover:underline"
          >
            <RefreshCw className="w-3 h-3" />
            Clear Chat
          </button>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {symptomPresets.map((preset, index) => {
            const isSelected = activePreset === preset.label;
            return (
              <button
                key={index}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`shrink-0 flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border shadow-sm transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-teal-600 text-white border-teal-700 ring-2 ring-teal-400 shadow-md shadow-teal-500/30 scale-[1.02]'
                    : 'bg-white dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-slate-700/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-400'
                }`}
                title={`Click to analyze: ${preset.prompt}`}
              >
                <span className={`w-2 h-2 rounded-full ${
                  isSelected ? 'bg-white animate-ping' :
                  preset.severity === 'emergency' ? 'bg-red-500' :
                  preset.severity === 'urgent' ? 'bg-amber-500' : 'bg-emerald-500'
                }`}></span>
                <span>{preset.label}</span>
                {isSelected ? (
                  <span className="text-[10px] bg-teal-700 px-1.5 py-0.5 rounded text-teal-100 font-bold animate-pulse">
                    Analyzing...
                  </span>
                ) : (
                  <ArrowRight className="w-3 h-3 text-slate-400 opacity-60" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Chat Stream & AI Triage Output */}
      <div 
        ref={chatBoxRef}
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden flex flex-col h-[650px] scroll-mt-6"
      >
        {/* Chat Header */}
        <div className="px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20">
                <Bot className="w-5 h-5" />
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Dr. Nova AI</h3>
                <span className="px-2 py-0.5 bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300 text-[10px] font-bold rounded-full">
                  Clinical Triage Mode
                </span>
              </div>
              <p className="text-[11px] text-slate-500">Autonomous Triaging • Instant Differential Reasoning</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSpeakLast}
              className="p-2 text-slate-400 hover:text-teal-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
              title="Read latest message aloud"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex gap-3 max-w-4xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              {/* Avatar */}
              <div className="shrink-0">
                {msg.sender === 'ai' ? (
                  <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center shadow">
                    <Bot className="w-4 h-4" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-slate-800 text-white flex items-center justify-center font-bold text-xs shadow">
                    YOU
                  </div>
                )}
              </div>

              {/* Message Bubble & Cards */}
              <div className={`space-y-3 max-w-2xl ${msg.sender === 'user' ? 'items-end' : ''}`}>
                <div 
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-teal-600 text-white rounded-tr-none shadow-md shadow-teal-600/20'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-200/60 dark:border-slate-700/60'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span className={`block text-[10px] mt-1.5 ${msg.sender === 'user' ? 'text-teal-200 text-right' : 'text-slate-400'}`}>
                    {msg.time}
                  </span>
                </div>

                {/* Render Rich Clinical Triage Result if Present */}
                {msg.triageData && (
                  <div className="border border-slate-200 dark:border-slate-700 rounded-2xl bg-white dark:bg-slate-800/90 shadow-md p-5 space-y-4 animate-in fade-in zoom-in-95 duration-200">
                    {/* Urgency Badge & Copy */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${msg.triageData.badgeColor}`}>
                          {msg.triageData.urgencyLabel}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">
                          {msg.triageData.assessmentSource === 'gemini_rag'
                            ? 'Gemini + guideline RAG'
                            : msg.triageData.assessmentSource === 'rule_based_safety'
                              ? 'Emergency safety rules'
                              : 'Rule-based fallback'}
                        </span>
                      </div>
                      <button
                        onClick={() => handleCopySummary(msg.triageData, msg.id)}
                        className="text-xs text-slate-500 hover:text-teal-600 flex items-center gap-1 font-medium"
                      >
                        {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === msg.id ? 'Copied' : 'Share Triage'}</span>
                      </button>
                    </div>

                    {/* Emergency Alert Box if Critical */}
                    {msg.triageData.urgency === 'CRITICAL' && (
                      <div className="p-4 bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-900 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <ShieldAlert className="w-6 h-6 text-red-600 animate-pulse shrink-0" />
                          <div>
                            <div className="text-xs font-bold text-red-900 dark:text-red-200">High Clinical Risk Flagged</div>
                            <div className="text-[11px] text-red-700 dark:text-red-300">Do not wait for outpatient booking. ER evaluation advised immediately.</div>
                          </div>
                        </div>
                        <button
                          onClick={onOpenEmergency}
                          className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-lg shadow-sm whitespace-nowrap"
                        >
                          Trigger SOS
                        </button>
                      </div>
                    )}

                    {/* Summary */}
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      {msg.triageData.summary}
                    </p>
                    {msg.triageData.retrievedGuidelines?.length > 0 && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Retrieved references: {msg.triageData.retrievedGuidelines.join('; ')}
                      </p>
                    )}

                    {/* Possible Conditions / Probabilities */}
                    {msg.triageData.possibleConditions && msg.triageData.possibleConditions.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-teal-500" />
                          Differential Clinical Reasoning
                        </h4>
                        <div className="space-y-2">
                          {msg.triageData.possibleConditions.map((cond, i) => (
                            <div key={i} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-700/40 border border-slate-200/80 dark:border-slate-700">
                              <div className="flex justify-between items-center text-xs font-semibold text-slate-800 dark:text-slate-100">
                                <span>{cond.name}</span>
                                <span className="text-teal-600 dark:text-teal-400 font-bold">{cond.likelihood}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Recommended Specialist & Department */}
                    <div className="p-3.5 bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-950/40 dark:to-cyan-950/30 border border-teal-200 dark:border-teal-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-[11px] font-bold text-teal-800 dark:text-teal-300 uppercase">
                          Recommended Department
                        </div>
                        <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                          {msg.triageData.departmentName || "General Consultation"}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-300">
                          Primary Specialist: {doctors.find(d => d.id === msg.triageData.recommendedDoctorId)?.name || 'Specialist On-Call'}
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          const targetDoc = doctors.find(d => d.id === msg.triageData.recommendedDoctorId) || doctors[0];
                          onSelectDoctorForBooking(targetDoc, msg.triageData);
                        }}
                        className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 transition"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book Specialist Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Immediate First Aid Steps */}
                    {msg.triageData.firstAid && msg.triageData.firstAid.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <HeartHandshake className="w-3.5 h-3.5 text-emerald-500" />
                          Immediate At-Home First Aid / Care Steps
                        </h4>
                        <ul className="space-y-1.5">
                          {msg.triageData.firstAid.map((step, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                              <span className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Red Flags Caution */}
                    {msg.triageData.redFlags && msg.triageData.redFlags.length > 0 && (
                      <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl space-y-1 text-xs">
                        <div className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                          Red Flag Signs — Head straight to ER if you develop:
                        </div>
                        <ul className="list-disc list-inside text-amber-900 dark:text-amber-200 pl-1 space-y-0.5">
                          {msg.triageData.redFlags.map((flag, idx) => (
                            <li key={idx}>{flag}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Suggested Questions to Ask */}
                    {msg.triageData.suggestedQuestions && msg.triageData.suggestedQuestions.length > 0 && (
                      <div className="pt-1 text-xs">
                        <div className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1 mb-1.5">
                          <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
                          Recommended Questions to Ask Your Doctor:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.triageData.suggestedQuestions.map((q, idx) => (
                            <span key={idx} className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-200 rounded-lg text-[11px] border border-slate-200 dark:border-slate-700">
                              "{q}"
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3 items-center text-slate-400 text-xs italic animate-pulse">
              <div className="w-8 h-8 rounded-lg bg-teal-600/30 text-teal-700 flex items-center justify-center">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <span>Dr. Nova AI is reviewing clinical protocols & cross-referencing symptoms...</span>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Chat Input Bar */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }} 
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={toggleMic}
              className={`p-2.5 rounded-xl border transition ${
                isListening 
                  ? 'bg-red-500 text-white border-red-600 animate-pulse' 
                  : 'text-slate-500 hover:text-teal-600 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
              title={isListening ? "Listening..." : "Click to speak symptoms"}
            >
              {isListening ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isListening ? "Listening to your symptoms..." : "Describe symptoms (e.g. sharp chest tightness, migraine with vision aura, infant cough)..."}
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
            />

            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-3 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white font-bold transition shadow-md shadow-teal-600/20 flex items-center justify-center"
              aria-label="Send message"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>

          <p className="text-[11px] text-slate-400 text-center mt-2">
            PulseGuard AI provides clinical triage and educational recommendations. For life-threatening emergencies, dial 911 immediately.
          </p>
        </div>
      </div>
    </div>
  );
}
