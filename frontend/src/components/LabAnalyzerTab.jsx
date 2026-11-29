import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  UploadCloud, 
  CheckCircle, 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  Calendar, 
  Info, 
  FileSearch,
  Check,
  Download
} from 'lucide-react';
import { sampleLabReports, doctors } from '../data/hospitalData';

export default function LabAnalyzerTab({ onSelectDoctorForBooking }) {
  const [selectedReport, setSelectedReport] = useState(sampleLabReports[0]);
  const [isSimulatingUpload, setIsSimulatingUpload] = useState(false);
  const [customReportActive, setCustomReportActive] = useState(false);

  const handleSimulateCustomUpload = () => {
    setIsSimulatingUpload(true);
    setTimeout(() => {
      setIsSimulatingUpload(false);
      setCustomReportActive(true);
      setSelectedReport({
        id: "lab-custom",
        title: "Comprehensive Thyroid & Vitamin D3 Panel",
        date: "Today, Just Now",
        laboratory: "PulseGuard Instant Diagnostic Pathology",
        patientName: "Alex M. Johnson",
        summary: "Thyroid TSH is optimal at 1.85 mIU/L. 25-Hydroxy Vitamin D shows insufficiency (22 ng/mL), warranting daily supplementation.",
        triageFlag: "Vitamin Insufficiency",
        flagColor: "amber",
        markers: [
          { name: "TSH (Thyroid Stimulating Hormone)", value: "1.85 mIU/L", reference: "0.40 - 4.50", status: "normal" },
          { name: "Free T4 (Thyroxine)", value: "1.2 ng/dL", reference: "0.8 - 1.8", status: "normal" },
          { name: "25-Hydroxy Vitamin D", value: "22 ng/mL", reference: "30 - 100 ng/mL", status: "low" },
          { name: "Serum Calcium", value: "9.4 mg/dL", reference: "8.5 - 10.2", status: "normal" },
          { name: "Serum Ferritin", value: "85 ng/mL", reference: "30 - 400", status: "normal" }
        ],
        aiInsights: [
          "Thyroid endocrine function is well-regulated with normal TSH (1.85) and free T4.",
          "Vitamin D level of 22 ng/mL is categorized as suboptimal/insufficient. Consider increasing Vitamin D3 to 2,000 - 4,000 IU daily with dietary fat.",
          "Serum calcium is well within standard limits, meaning bone mineralization balance is maintained."
        ]
      });
    }, 1800);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            AI Diagnostic Report Interpreter
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Smart Lab Results & Medical Report Analysis
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Transform complex clinical lab sheets into clear, actionable health insights powered by medical AI.
          </p>
        </div>

        {/* Upload Simulation Button */}
        <div>
          <button
            onClick={handleSimulateCustomUpload}
            disabled={isSimulatingUpload}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition"
          >
            <UploadCloud className="w-4 h-4" />
            <span>{isSimulatingUpload ? "Analyzing Scanned Document..." : "Upload New Lab Report (PDF/Scan)"}</span>
          </button>
        </div>
      </div>

      {/* Report Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {sampleLabReports.map((report) => (
          <button
            key={report.id}
            onClick={() => {
              setSelectedReport(report);
              setCustomReportActive(false);
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition flex items-center gap-2 ${
              selectedReport.id === report.id
                ? 'bg-slate-900 dark:bg-teal-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-teal-300'
            }`}
          >
            <FileText className="w-4 h-4 text-teal-400" />
            <span>{report.title}</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
              report.flagColor === 'amber' ? 'bg-amber-100 text-amber-800' :
              report.flagColor === 'blue' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
            }`}>
              {report.triageFlag}
            </span>
          </button>
        ))}
        {customReportActive && (
          <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold flex items-center gap-1">
            <Check className="w-3.5 h-3.5" /> Uploaded Custom Report
          </span>
        )}
      </div>

      {/* Selected Report Inspection Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden">
        {/* Report Meta Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{selectedReport.title}</h3>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                selectedReport.flagColor === 'amber' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                selectedReport.flagColor === 'blue' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
              }`}>
                {selectedReport.triageFlag}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Sample Collected: <strong>{selectedReport.date}</strong> • Facility: <strong>{selectedReport.laboratory}</strong> • Patient: <strong>{selectedReport.patientName}</strong>
            </p>
          </div>

          <button 
            onClick={() => alert("Downloading certified electronic pathology report PDF...")}
            className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 self-start sm:self-auto"
          >
            <Download className="w-4 h-4 text-teal-600" />
            <span>Download Official PDF</span>
          </button>
        </div>

        {/* AI Plain-Language Breakdown Banner */}
        <div className="p-6 bg-gradient-to-r from-teal-50/80 via-white to-cyan-50/80 dark:from-teal-950/30 dark:via-slate-900 dark:to-cyan-950/30 border-b border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-teal-600 text-white shrink-0 mt-0.5 shadow-md shadow-teal-600/30">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">
                Dr. Nova AI — Clinical Diagnostic Synthesis
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {selectedReport.summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            {selectedReport.aiInsights.map((insight, idx) => (
              <div 
                key={idx} 
                className="p-3 bg-white dark:bg-slate-800/80 rounded-xl border border-teal-100 dark:border-teal-900/60 shadow-sm flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200"
              >
                <CheckCircle className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>{insight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Biomarkers Table */}
        <div className="p-6 space-y-4">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <FileSearch className="w-4 h-4 text-slate-400" />
            Quantitative Biomarkers & Reference Ranges
          </h4>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-4 py-3">Biomarker / Assay</th>
                  <th className="px-4 py-3">Patient Result</th>
                  <th className="px-4 py-3">Standard Reference</th>
                  <th className="px-4 py-3">Clinical Evaluation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {selectedReport.markers.map((marker, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition">
                    <td className="px-4 py-3 text-slate-900 dark:text-white font-semibold">
                      {marker.name}
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-slate-800 dark:text-slate-200">
                      {marker.value}
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      {marker.reference}
                    </td>
                    <td className="px-4 py-3">
                      {marker.status === 'normal' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 text-[11px] font-bold">
                          <CheckCircle className="w-3 h-3 text-emerald-500" /> Normal
                        </span>
                      )}
                      {(marker.status === 'high' || marker.status === 'elevated') && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 text-[11px] font-bold">
                          <ArrowUpRight className="w-3 h-3 text-amber-600" /> {marker.status === 'high' ? 'High' : 'Elevated'}
                        </span>
                      )}
                      {marker.status === 'low' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 text-[11px] font-bold">
                          <ArrowDownRight className="w-3 h-3 text-blue-600" /> Suboptimal
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Follow-up Specialist Callout */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <Info className="w-4 h-4 text-teal-600 shrink-0" />
              <span>Questions about these numbers? Schedule a 15-minute consultation to tailor your preventative plan.</span>
            </div>
            <button
              onClick={() => {
                const targetDoctor = doctors.find(d => d.department === 'internal') || doctors[0];
                onSelectDoctorForBooking(targetDoctor, {
                  urgencyLabel: "Lab Review",
                  departmentName: "Internal Medicine & Prevention",
                  possibleConditions: [{ name: selectedReport.title }]
                });
              }}
              className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg shadow-sm whitespace-nowrap self-start sm:self-auto"
            >
              Consult Dr. Amara Patel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
