import React, { useState, useEffect } from 'react';

function App() {
  // Active Role State
  const [activeRole, setActiveRole] = useState('admin');
  
  // 1. LocalStorage for Patients
  const [patients, setPatients] = useState(() => {
    const savedPatients = localStorage.getItem('curasaas_patients');
    return savedPatients ? JSON.parse(savedPatients) : [
      { id: "P-1042", name: "Zubair Khan", age: 45, status: "Stable", diagnosis: "Hypertension", assignedDoctor: "Dr. Asif", billing: "Paid" },
      { id: "P-1043", name: "Ayesha Malik", age: 29, status: "Critical", diagnosis: "Acute Appendicitis", assignedDoctor: "Dr. Sarah", billing: "Pending" },
      { id: "P-1044", name: "Kamran Ahmed", age: 34, status: "Observation", diagnosis: "Type 2 Diabetes", assignedDoctor: "Dr. Asif", billing: "Paid" }
    ];
  });

  // 2. LocalStorage for Appointments
  const [appointments, setAppointments] = useState(() => {
    const savedAppointments = localStorage.getItem('curasaas_appointments');
    return savedAppointments ? JSON.parse(savedAppointments) : [
      { id: "A-501", patient: "Zubair Khan", time: "05:30 PM", type: "Checkup", doctor: "Dr. Asif" },
      { id: "A-502", patient: "Ayesha Malik", time: "06:15 PM", type: "Consultation", doctor: "Dr. Sarah" }
    ];
  });
  
  const [aiAnalysis, setAiAnalysis] = useState("System Active. Select any patient card or check roles to view Gemini analytical reports.");
  
  // Form states for Receptionist (Patient Admission)
  const [formName, setFormName] = useState('');
  const [formAge, setFormAge] = useState('');
  const [formDiag, setFormDiag] = useState('');

  // Form states for Appointment Booking
  const [apptPatient, setApptPatient] = useState('');
  const [apptTime, setApptTime] = useState('');
  const [apptType, setApptType] = useState('Checkup');
  const [apptDoctor, setApptDoctor] = useState('Dr. Asif');

  // Sync Patients to localStorage
  useEffect(() => {
    localStorage.setItem('curasaas_patients', JSON.stringify(patients));
  }, [patients]);

  // Sync Appointments to localStorage
  useEffect(() => {
    localStorage.setItem('curasaas_appointments', JSON.stringify(appointments));
  }, [appointments]);

  // Handle New Patient Registration
  const handleRegister = (e) => {
    e.preventDefault();
    if (!formName || !formAge) return;
    const newId = `P-${Math.floor(1000 + Math.random() * 9000)}`;
    const newP = {
      id: newId,
      name: formName,
      age: parseInt(formAge),
      status: "Stable",
      diagnosis: formDiag || "General Checkup",
      assignedDoctor: apptDoctor,
      billing: "Pending"
    };
    
    setPatients([newP, ...patients]);
    setAiAnalysis(`RECEPTIONIST NOTICE: New patient ${formName} successfully registered in system ledger.`);
    setFormName(''); setFormAge(''); setFormDiag('');
  };

  // Handle New Appointment Booking
  const handleBookAppointment = (e) => {
    e.preventDefault();
    if (!apptPatient || !apptTime) return;

    const newAppt = {
      id: `A-${Math.floor(500 + Math.random() * 499)}`,
      patient: apptPatient,
      time: apptTime,
      type: apptType,
      doctor: apptDoctor
    };

    setAppointments([newAppt, ...appointments]);
    setAiAnalysis(`APPOINTMENT BOOKED: Slot secured for ${apptPatient} at ${apptTime} with ${apptDoctor}. Syncing to core nodes...`);
    setApptPatient(''); setApptTime('');
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans antialiased selection:bg-teal-500 selection:text-white">
      
      {/* Top Main Navbar */}
      <nav className="border-b border-slate-800/80 bg-[#1e293b]/20 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-teal-500/10 rounded-xl border border-teal-500/20 text-teal-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">CuraSaaS Multi-Role AI</span>
            <span className="ml-2 text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded-full uppercase font-bold">RBAC Core</span>
          </div>
        </div>

        {/* Dynamic Role Switcher Tabs */}
        <div className="flex bg-slate-950/60 p-1.5 rounded-2xl border border-slate-800/60 gap-1 overflow-x-auto max-w-full">
          {['admin', 'doctor', 'receptionist', 'patient'].map((role) => (
            <button
              key={role}
              onClick={() => {
                setActiveRole(role);
                setAiAnalysis(`Switched workspace context to [${role.toUpperCase()} TERMINAL]. Access parameters updating via secure token layer...`);
              }}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all uppercase tracking-wider cursor-pointer ${
                activeRole === role 
                  ? 'bg-teal-500 text-slate-950 shadow-md shadow-teal-500/10' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-slate-400 font-medium">Active Terminal Session</p>
            <p className="text-sm font-bold text-slate-200 capitalize">Officer Umar ({activeRole})</p>
          </div>
        </div>
      </nav>

      {/* Main Container Layout */}
      <main className="p-6 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side Workspace */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 1. ADMIN TERMINAL VIEW */}
          {activeRole === 'admin' && (
            <div className="bg-[#1e293b]/40 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">🛡️ System Administration Console</h2>
                <p className="text-sm text-slate-400 mt-0.5">Global audit logging, security metrics, and deployment status.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-950/40 p-4 border border-slate-800/60 rounded-xl">
                  <div className="text-xs text-slate-400 font-medium">Database Sync Node</div>
                  <div className="text-lg font-bold text-emerald-400 mt-1">LocalStorage Active</div>
                </div>
                <div className="bg-slate-950/40 p-4 border border-slate-800/60 rounded-xl">
                  <div className="text-xs text-slate-400 font-medium">Total Active Cases</div>
                  <div className="text-lg font-bold text-teal-400 mt-1">{patients.length} Registered</div>
                </div>
                <div className="bg-slate-950/40 p-4 border border-slate-800/60 rounded-xl">
                  <div className="text-xs text-slate-400 font-medium">Total Appointments</div>
                  <div className="text-lg font-bold text-cyan-400 mt-1">{appointments.length} Slots</div>
                </div>
              </div>
              
              <div className="border border-slate-800/60 rounded-xl overflow-hidden">
                <div className="bg-slate-900/40 px-4 py-3 text-xs font-bold tracking-wide text-slate-400 uppercase border-b border-slate-800">System Clinical Audit Log</div>
                <div className="divide-y divide-slate-800/40">
                  {patients.map(p => (
                    <div key={p.id} className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-sm hover:bg-slate-800/10 cursor-pointer" onClick={() => setAiAnalysis(`ADMIN SECURE INQUIRY: Fetching ledger data for ${p.name}. Billing status is currently flagged as [${p.billing}]. No security anomalies detected.`)}>
                      <span className="font-mono text-teal-400 text-xs">{p.id}</span>
                      <span className="font-bold text-slate-200">{p.name}</span>
                      <span className="text-slate-400">Assigned: {p.assignedDoctor}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${p.billing === 'Paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>{p.billing}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => {
                  if(confirm("Kya aap saara data clear karke default state par laana chahte hain?")) {
                    localStorage.clear();
                    window.location.reload();
                  }
                }}
                className="text-xs text-red-400/70 hover:text-red-400 transition-colors underline cursor-pointer"
              >
                Reset All Local Storage Data
              </button>
            </div>
          )}

          {/* 2. DOCTOR TERMINAL VIEW */}
          {activeRole === 'doctor' && (
            <div className="bg-[#1e293b]/40 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">🩺 Clinical Consultation Workspace</h2>
                <p className="text-sm text-slate-400 mt-0.5">Manage active diagnostics and live persistent schedules.</p>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Your Confirmed Appointments Today (Persistent)</label>
                {appointments.map(appt => (
                  <div 
                    key={appt.id}
                    onClick={() => setAiAnalysis(`SCHEDULED SLOT INFO:\nID: ${appt.id}\nPatient: ${appt.patient}\nTime Set: ${appt.time}\nType: ${appt.type}\nAssigned: ${appt.doctor}\n\nGemini Status: Node ready for immediate checkup pipeline.`)}
                    className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl flex justify-between items-center hover:border-cyan-500/50 transition-all cursor-pointer"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">{appt.time}</span>
                      <h4 className="font-bold text-slate-200 text-sm mt-2">{appt.patient}</h4>
                      <p className="text-xs text-slate-400">{appt.type} — {appt.doctor}</p>
                    </div>
                    <span className="text-[11px] bg-teal-500/10 text-teal-400 px-2 py-1 border border-teal-500/20 rounded-lg">Active Slot</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. RECEPTIONIST VIEW */}
          {activeRole === 'receptionist' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Box A: Register New Patient */}
              <div className="bg-[#1e293b]/40 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-100">📝 New Admission</h3>
                  <p className="text-xs text-slate-400">Admit incoming client profiles</p>
                </div>
                <form onSubmit={handleRegister} className="space-y-3 bg-slate-950/30 p-4 border border-slate-800/80 rounded-xl">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Full Name</label>
                    <input type="text" value={formName} onChange={e => setFormName(e.target.value)} placeholder="e.g. Bilal Shah" className="w-full px-3 py-2 bg-slate-950 border border-slate-700/60 rounded-xl text-xs focus:outline-none focus:border-teal-500" required />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Age</label>
                    <input type="number" value={formAge} onChange={e => setFormAge(e.target.value)} placeholder="34" className="w-full px-3 py-2 bg-slate-950 border border-slate-700/60 rounded-xl text-xs focus:outline-none focus:border-teal-500" required />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Symptom Core</label>
                    <input type="text" value={formDiag} onChange={e => setFormDiag(e.target.value)} placeholder="e.g. Fever" className="w-full px-3 py-2 bg-slate-950 border border-slate-700/60 rounded-xl text-xs focus:outline-none focus:border-teal-500" />
                  </div>
                  <button type="submit" className="w-full py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer">
                    Admit Patient
                  </button>
                </form>
              </div>

              {/* Box B: Book Appointment */}
              <div className="bg-[#1e293b]/40 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-100">📅 Schedule Slot</h3>
                  <p className="text-xs text-slate-400">Persistent appointment registration</p>
                </div>
                <form onSubmit={handleBookAppointment} className="space-y-3 bg-slate-950/30 p-4 border border-slate-800/80 rounded-xl">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Patient Name</label>
                    <input type="text" value={apptPatient} onChange={e => setApptPatient(e.target.value)} placeholder="e.g. Zubair Khan" className="w-full px-3 py-2 bg-slate-950 border border-slate-700/60 rounded-xl text-xs focus:outline-none focus:border-teal-500" required />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Time Slot</label>
                    <input type="text" value={apptTime} onChange={e => setApptTime(e.target.value)} placeholder="e.g. 07:45 PM" className="w-full px-3 py-2 bg-slate-950 border border-slate-700/60 rounded-xl text-xs focus:outline-none focus:border-teal-500" required />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Type</label>
                      <select value={apptType} onChange={e => setApptType(e.target.value)} className="w-full px-2 py-2 bg-slate-950 border border-slate-700/60 rounded-xl text-xs text-slate-300 focus:outline-none">
                        <option value="Checkup">Checkup</option>
                        <option value="Consultation">Consultation</option>
                        <option value="Emergency">Emergency</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Doctor</label>
                      <select value={apptDoctor} onChange={e => setApptDoctor(e.target.value)} className="w-full px-2 py-2 bg-slate-950 border border-slate-700/60 rounded-xl text-xs text-slate-300 focus:outline-none">
                        <option value="Dr. Asif">Dr. Asif</option>
                        <option value="Dr. Sarah">Dr. Sarah</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer">
                    Book & Sync Slot
                  </button>
                </form>
              </div>

            </div>
          )}

          {/* 4. PATIENT PORTAL VIEW */}
          {activeRole === 'patient' && (
            <div className="bg-[#1e293b]/40 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">👤 Personal Patient Health Locker</h2>
                <p className="text-sm text-slate-400 mt-0.5">Secure patient summary node.</p>
              </div>
              <div className="bg-slate-950/40 p-5 border border-slate-800/60 rounded-2xl space-y-4">
                <div className="flex justify-between border-b border-slate-800/60 pb-3">
                  <span className="text-slate-400 text-sm">Account Node Profile</span>
                  <span className="text-teal-400 font-bold text-sm">Zubair Khan (Active Case)</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs pt-1">
                  <div>
                    <span className="text-slate-500 uppercase tracking-wide font-medium">Assigned Caregiver</span>
                    <p className="text-slate-200 font-bold text-sm mt-0.5">Dr. Asif (Internal Medicine)</p>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase tracking-wide font-medium">Token Dues</span>
                    <p className="text-emerald-400 font-bold text-sm mt-0.5">Cleared / Paid ✔️</p>
                  </div>
                </div>
                <button onClick={() => setAiAnalysis("PATIENT HUB SECURE TELEMETRY:\n\nYour vital metrics are connected via local database simulation. Blood Pressure index tracked at 130/85. AI engine tracks compliance correlation rating at 94%. Keep up standard prescription intervals.")} className="w-full py-2.5 bg-slate-900 border border-slate-700/80 hover:border-teal-500 text-slate-200 rounded-xl text-xs font-bold transition-all cursor-pointer">
                  Generate My Patient Health AI Summary
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Right Side Cloud Hub: Gemini AI Engine Box */}
        <div className="space-y-6">
          <div className="bg-[#1e293b]/40 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between h-full min-h-[440px]">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-cyan-500/10 rounded-lg text-cyan-400 border border-cyan-500/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
                </div>
                <h2 className="text-lg font-bold text-slate-100">Integrated Gemini AI Layer</h2>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Role-Based Access Control (RBAC) processing container. Select a contextual node to query automated intelligence feedback strings.
              </p>
              
              <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-4 font-mono text-xs leading-relaxed text-cyan-400 min-h-[250px] max-h-[320px] overflow-y-auto whitespace-pre-wrap shadow-inner">
                <div className="text-slate-500 mb-2">// COGNITIVE ANALYTICAL REPORT ENGINE</div>
                {aiAnalysis}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/60 mt-4 flex items-center justify-between text-[11px] text-slate-500">
              <span className="capitalize">Role Module: {activeRole} view</span>
              <span className="text-emerald-500 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Gemini Node Online
              </span>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;