import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { 
    Activity, Users, Clipboard, Brain, PlusCircle, 
    LogOut, UserCheck, AlertTriangle, CheckCircle 
} from 'lucide-react';

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [patients, setPatients] = useState([]);
    
    // Form States
    const [pName, setPName] = useState('');
    const [pAge, setPAge] = useState('');
    const [pGender, setPGender] = useState('Male');
    const [pContact, setPContact] = useState('');

    // Prescription States
    const [selectedPatient, setSelectedPatient] = useState('');
    const [symptoms, setSymptoms] = useState('');
    const [diagnosis, setDiagnosis] = useState('');
    const [aiResult, setAiResult] = useState(null);
    const [aiLoading, setAiLoading] = useState(false);

    useEffect(() => {
        const loggedUser = localStorage.getItem('user');
        if (!loggedUser) {
            navigate('/');
            return;
        }
        setUser(JSON.parse(loggedUser));
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        try {
            const res = await API.get('/patients');
            setPatients(res.data);
        } catch (err) {
            console.error("Error loading patients data", err);
        }
    };

    const handleAddPatient = async (e) => {
        e.preventDefault();
        try {
            await API.post('/patients', { name: pName, age: pAge, gender: pGender, contact: pContact });
            setPName(''); setPAge(''); setPContact('');
            fetchPatients();
            alert('🟢 Patient Added Successfully into System!');
        } catch (err) {
            alert(err.response?.data?.message || 'Error adding patient');
        }
    };

    const handleGenerateAIOPrescription = async (e) => {
        e.preventDefault();
        if (!selectedPatient) return alert('Please select a patient first');
        setAiLoading(true);
        setAiResult(null);
        try {
            const res = await API.post('/prescriptions', {
                patientId: selectedPatient,
                symptoms,
                diagnosis,
                medicines: [],
                doctorNotes: "Generated via AI Assistant Portal"
            });
            setAiResult(res.data.data.aiAnalysis);
            setSymptoms(''); setDiagnosis('');
        } catch (err) {
            alert('AI Node Error or Backup Active');
        } finally {
            setAiLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    if (!user) return <div className="text-center p-10 text-white">Loading Quantum Secure Interface...</div>;

    return (
        <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans">
            
            {/* Top Premium Navbar */}
            <nav className="bg-[#1e293b]/80 border-b border-slate-700/50 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400">
                        <Activity size={20} />
                    </div>
                    <span className="font-bold text-lg tracking-wide bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                        CuraSaaS AI Command Center
                    </span>
                </div>
                
                <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-slate-200">{user.name}</p>
                        <p className="text-xs text-cyan-400 capitalize font-mono tracking-wider">{user.role} Portal</p>
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="p-2 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 rounded-xl transition-colors flex items-center gap-2 text-sm font-medium"
                    >
                        <LogOut size={16} /> <span className="hidden sm:inline">Secure Exit</span>
                    </button>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto p-6 space-y-8">
                
                {/* Executive Quick Stats Panels */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-[#1e293b]/40 border border-slate-700/50 rounded-2xl p-6 flex items-center justify-between shadow-lg">
                        <div>
                            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Total Connected Patients</p>
                            <h3 className="text-3xl font-bold mt-2 text-slate-100">{patients.length}</h3>
                        </div>
                        <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400">
                            <Users size={24} />
                        </div>
                    </div>

                    <div className="bg-[#1e293b]/40 border border-slate-700/50 rounded-2xl p-6 flex items-center justify-between shadow-lg">
                        <div>
                            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Active Workspace Core</p>
                            <h3 className="text-lg font-bold mt-2 text-emerald-400 font-mono">Operational 100%</h3>
                        </div>
                        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
                            <UserCheck size={24} />
                        </div>
                    </div>

                    <div className="bg-[#1e293b]/40 border border-slate-700/50 rounded-2xl p-6 flex items-center justify-between shadow-lg col-span-1 sm:col-span-2 lg:col-span-1">
                        <div>
                            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Google Gemini Layer</p>
                            <h3 className="text-sm font-semibold mt-2 text-cyan-400 font-mono">Model: 1.5-Flash Engaged</h3>
                        </div>
                        <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400">
                            <Brain size={24} />
                        </div>
                    </div>
                </div>

                {/* Main Operations Matrix Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left Column: Forms Matrix (Size: 5/12) */}
                    <div className="lg:col-span-5 space-y-8">
                        
                        {/* Tab 1: Patient Admission Form */}
                        {['admin', 'receptionist'].includes(user.role) && (
                            <div className="bg-[#1e293b]/60 border border-slate-700/50 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
                                <div className="flex items-center gap-2 mb-6 border-b border-slate-700/50 pb-3">
                                    <PlusCircle size={18} className="text-cyan-400" />
                                    <h2 className="text-lg font-bold">Patient Admission Terminal</h2>
                                </div>
                                <form onSubmit={handleAddPatient} className="space-y-4">
                                    <div>
                                        <label className="block text-xs text-slate-400 font-medium mb-1.5">Full Legal Name</label>
                                        <input type="text" required placeholder="John Doe" value={pName} onChange={(e)=>setPName(e.target.value)} className="w-full bg-[#0f172a]/80 border border-slate-700 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-cyan-500" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs text-slate-400 font-medium mb-1.5">Age</label>
                                            <input type="number" required placeholder="25" value={pAge} onChange={(e)=>setPAge(e.target.value)} className="w-full bg-[#0f172a]/80 border border-slate-700 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-cyan-500" />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-slate-400 font-medium mb-1.5">Gender Matrix</label>
                                            <select value={pGender} onChange={(e)=>setPGender(e.target.value)} className="w-full bg-[#0f172a]/80 border border-slate-700 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-cyan-500 text-slate-300">
                                                <option>Male</option>
                                                <option>Female</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs text-slate-400 font-medium mb-1.5">Secure Contact Number</label>
                                        <input type="text" required placeholder="+92 300 1234567" value={pContact} onChange={(e)=>setPContact(e.target.value)} className="w-full bg-[#0f172a]/80 border border-slate-700 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-cyan-500" />
                                    </div>
                                    <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2.5 px-4 rounded-xl transition-all text-sm mt-2">
                                        Register New Patient Profile
                                    </button>
                                </form>
                            </div>
                        )}

                        {/* Tab 2: Smart AI Clinical Diagnostics (Doctors only) */}
                        {user.role === 'doctor' && (
                            <div className="bg-[#1e293b]/60 border border-slate-700/50 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
                                <div className="flex items-center gap-2 mb-6 border-b border-slate-700/50 pb-3">
                                    <Brain size={18} className="text-purple-400 animate-pulse" />
                                    <h2 className="text-lg font-bold">AI Smart Diagnosis Engine</h2>
                                </div>
                                <form onSubmit={handleGenerateAIOPrescription} className="space-y-4">
                                    <div>
                                        <label className="block text-xs text-slate-400 font-medium mb-1.5">Target Patient Profile</label>
                                        <select required value={selectedPatient} onChange={(e)=>setSelectedPatient(e.target.value)} className="w-full bg-[#0f172a]/80 border border-slate-700 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-cyan-500 text-slate-300">
                                            <option value="">-- Choose Patient Account --</option>
                                            {patients.map((p) => (
                                                <option key={p._id} value={p._id}>{p.name} ({p.age} y/o)</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs text-slate-400 font-medium mb-1.5">Observed Symptoms</label>
                                        <textarea required rows="2" placeholder="e.g., High fever since 3 days, acute dry cough, chest tightness" value={symptoms} onChange={(e)=>setSymptoms(e.target.value)} className="w-full bg-[#0f172a]/80 border border-slate-700 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-cyan-500 resize-none" />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-slate-400 font-medium mb-1.5">Clinical Diagnosis</label>
                                        <input type="text" required placeholder="e.g., Suspected Viral Pneumonia" value={diagnosis} onChange={(e)=>setDiagnosis(e.target.value)} className="w-full bg-[#0f172a]/80 border border-slate-700 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-cyan-500" />
                                    </div>
                                    <button type="submit" disabled={aiLoading} className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-slate-950 font-extrabold py-2.5 px-4 rounded-xl transition-all text-sm disabled:opacity-50">
                                        {aiLoading ? "Interrogating Gemini Node..." : "Trigger AI Medical Insight"}
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Dynamic Realtime Terminal Displays (Size: 7/12) */}
                    <div className="lg:col-span-7 space-y-8">
                        
                        {/* Dynamic Subsection 1: Real-time Gemini Response Screen */}
                        {aiResult && (
                            <div className="bg-gradient-to-br from-purple-950/40 to-slate-900/90 border border-purple-500/30 rounded-2xl p-6 shadow-2xl animate-fadeIn relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-3 text-xs bg-purple-500/20 text-purple-300 rounded-bl-xl font-mono border-l border-b border-purple-500/20">
                                    ⚡ Realtime AI Stream
                                </div>
                                <div className="flex items-center gap-2 mb-4">
                                    <Brain size={20} className="text-purple-400" />
                                    <h2 className="text-md font-bold tracking-wide text-purple-300">Gemini Clinical Audit Logs</h2>
                                </div>
                                
                                <div className="space-y-4 text-sm">
                                    <div className="flex items-center gap-3">
                                        <span className="text-slate-400 font-medium">Risk Assessment Index:</span>
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
                                            aiResult.riskLevel === 'High' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                                            aiResult.riskLevel === 'Medium' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                                            'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                        }`}>{aiResult.riskLevel} Risk</span>
                                    </div>
                                    <div>
                                        <p className="text-slate-400 font-medium mb-1">Recommended Laboratory Evaluation:</p>
                                        <div className="flex flex-wrap gap-2 mt-1.5">
                                            {aiResult.suggestedTests?.map((test, index) => (
                                                <span key={index} className="bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs px-2.5 py-1 rounded-lg font-mono">{test}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="bg-[#0f172a]/80 border border-slate-800 rounded-xl p-4 mt-2">
                                        <p className="text-xs text-purple-400 font-mono uppercase tracking-wider mb-2">AI Patient Advice (Roman Urdu):</p>
                                        <p className="text-slate-200 leading-relaxed italic font-medium">"{aiResult.urduExplanation}"</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Database Master Registry Ledger */}
                        <div className="bg-[#1e293b]/40 border border-slate-700/50 rounded-2xl p-6 shadow-xl">
                            <div className="flex items-center gap-2 mb-6 border-b border-slate-700/50 pb-3">
                                <Clipboard size={18} className="text-cyan-400" />
                                <h2 className="text-lg font-bold">Global Patient Registry Ledger</h2>
                            </div>
                            
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-slate-800 text-xs text-slate-400 font-semibold uppercase tracking-wider">
                                            <th className="pb-3">Patient Profile</th>
                                            <th className="pb-3">Specs</th>
                                            <th className="pb-3">Contact</th>
                                            <th className="pb-3">Admitted By</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-800/40 text-sm">
                                        {patients.length === 0 ? (
                                            <tr>
                                                <td colSpan="4" className="text-center py-8 text-slate-500 font-mono text-xs">No Profiles Found in Database Registry Node.</td>
                                            </tr>
                                        ) : (
                                            patients.map((p) => (
                                                <tr key={p._id} className="hover:bg-slate-800/20 transition-colors">
                                                    <td className="py-3.5 font-semibold text-slate-200">{p.name}</td>
                                                    <td className="py-3.5 text-slate-300 font-mono text-xs">{p.age} y/o · <span className="text-cyan-400">{p.gender}</span></td>
                                                    <td className="py-3.5 text-slate-400 text-xs font-mono">{p.contact}</td>
                                                    <td className="py-3.5"><span className="bg-slate-800 border border-slate-700/60 text-slate-300 text-[11px] font-mono px-2 py-0.5 rounded-md capitalize">{p.createdBy?.name || 'System Operator'}</span></td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;