import React, { useState, useEffect } from 'react';
import type { Student, ProgressionEntry } from '../types';
import { addToQueue } from '../services/geminiService';
import { MOCK_LOCATION_DATA, MOCK_SCHOOLS } from '../constants';

const BiometricCaptureModal: React.FC<{
    onComplete: () => void;
    onCancel: () => void;
}> = ({ onComplete, onCancel }) => {
    const [scanState, setScanState] = useState<'align' | 'scanning' | 'processing' | 'success'>('align');
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (scanState === 'scanning') {
            const interval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setScanState('processing');
                        return 100;
                    }
                    return prev + 2;
                });
            }, 30);
            return () => clearInterval(interval);
        }

        if (scanState === 'processing') {
            const timer = setTimeout(() => setScanState('success'), 1500);
            return () => clearTimeout(timer);
        }

        if (scanState === 'success') {
            const timer = setTimeout(() => onComplete(), 1000);
            return () => clearTimeout(timer);
        }
    }, [scanState, onComplete]);

    return (
        <div className="fixed inset-0 bg-brand-black/90 backdrop-blur-xl z-[110] flex justify-center items-center p-4 animate-in fade-in duration-300">
            <div className="bg-white/5 border border-white/10 rounded-[3rem] w-full max-w-md overflow-hidden shadow-2xl relative">
                <div className="p-8 text-center">
                    <div className="flex justify-between items-center mb-10">
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
                            <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">Scanner Terminal v4.0</span>
                        </div>
                        <button onClick={onCancel} className="text-white/20 hover:text-white transition-colors">
                            <XIcon className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="relative mx-auto w-48 h-48 flex items-center justify-center mb-10 group">
                        <div className={`absolute inset-0 border-4 border-dashed rounded-full border-white/10 ${scanState === 'scanning' ? 'animate-spin-slow' : ''}`} />
                        <div className={`relative z-10 transition-all duration-500 ${scanState === 'success' ? 'text-brand-green scale-110' : 'text-white/60'}`}>
                            <FingerprintIcon className="w-24 h-24" />
                            {scanState === 'scanning' && (
                                <div className="absolute top-0 left-0 w-full h-1 bg-brand-green shadow-[0_0_15px_rgba(0,135,81,0.8)] animate-scan-line z-20" />
                            )}
                        </div>
                        {scanState === 'success' && (
                            <div className="absolute inset-0 flex items-center justify-center z-30 animate-in zoom-in-50">
                                <div className="bg-brand-green text-white p-4 rounded-full shadow-2xl">
                                    <CheckIcon className="w-10 h-10" />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-2xl font-black text-white tracking-tight uppercase">
                            {scanState === 'align' && 'Position Index Finger'}
                            {scanState === 'scanning' && 'Scanning Biometrics'}
                            {scanState === 'processing' && 'Encrypting Template'}
                            {scanState === 'success' && 'Identity Secured'}
                        </h3>
                        <p className="text-white/40 text-xs font-medium px-8 leading-relaxed">
                            {scanState === 'align' && 'Place your right index finger firmly on the biometric sensor area.'}
                            {scanState === 'scanning' && 'Hold still. Capturing high-resolution minutiae map...'}
                            {scanState === 'processing' && 'Generating unique biometric hash for federal identity verification.'}
                            {scanState === 'success' && 'Biometric signature verified and locked to this enrollment record.'}
                        </p>
                    </div>

                    {scanState === 'scanning' && (
                        <div className="mt-8 px-10">
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                                <div className="h-full bg-brand-green transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(0,135,81,0.5)]" style={{ width: `${progress}%` }} />
                            </div>
                            <div className="mt-2 text-[10px] font-black text-brand-green uppercase tracking-widest">{progress}% Complete</div>
                        </div>
                    )}

                    {scanState === 'align' && (
                        <button 
                            onClick={() => setScanState('scanning')}
                            className="mt-8 bg-brand-green text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-brand-dark-green transition-all transform active:scale-95"
                        >
                            Begin Capture
                        </button>
                    )}
                </div>

                <div className="bg-white/5 p-4 border-t border-white/10 text-center">
                    <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">End-to-End Encryption • AES-256 Protocol</p>
                </div>
            </div>
        </div>
    );
};

const RegistrationSuccessModal: React.FC<{ 
    student: Student; 
    onClose: () => void; 
    onViewRegistry: () => void;
}> = ({ student, onClose, onViewRegistry }) => (
    <div className="fixed inset-0 bg-brand-black/80 backdrop-blur-md z-[100] flex justify-center items-center p-4 animate-in fade-in duration-300">
        <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden border border-white/20 transform animate-in zoom-in-95 duration-300">
            <div className="bg-brand-green p-8 text-white text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                <div className="relative z-10 flex flex-col items-center">
                    <div className="bg-white p-3 rounded-full mb-4 shadow-lg">
                        <CheckIcon className="w-10 h-10 text-brand-green" />
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tight">Record Verified</h3>
                    <p className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] mt-1">National Education Gateway • Federal Republic of Nigeria</p>
                </div>
            </div>

            <div className="p-10 flex flex-col items-center text-center">
                <div className="relative mb-6">
                    <img src={student.photoUrl} alt={student.name} className="w-32 h-32 rounded-3xl object-cover border-4 border-gray-50 shadow-xl" />
                    <div className="absolute -bottom-2 -right-2 bg-brand-green text-white p-2 rounded-xl shadow-lg border-2 border-white">
                        <FingerprintIcon className="w-5 h-5" />
                    </div>
                </div>

                <h4 className="text-2xl font-black text-brand-dark-green tracking-tight mb-1">{student.name}</h4>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">{student.school} • {student.class}</p>

                <div className="w-full bg-gray-50 border border-gray-100 p-6 rounded-3xl mb-8 relative group">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] block mb-2">Permanent Education ID (PEID)</span>
                    <div className="flex items-center justify-center space-x-3">
                        <span className="text-2xl font-mono font-black text-brand-green tracking-tighter">{student.peid}</span>
                        <button 
                            onClick={() => {
                                navigator.clipboard.writeText(student.peid);
                                alert('PEID Copied to Clipboard');
                            }}
                            className="p-2 hover:bg-brand-green/10 rounded-lg text-brand-green transition-colors"
                            title="Copy ID"
                        >
                            <CopyIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 w-full">
                    <button onClick={onClose} className="bg-gray-100 text-gray-600 px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-200 transition-all transform active:scale-95">Register Another</button>
                    <button onClick={onViewRegistry} className="bg-brand-dark-green text-white px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-brand-green transition-all transform active:scale-95 border-b-4 border-black/20">View National Directory</button>
                </div>
            </div>

            <div className="bg-gray-50 p-6 text-center border-t border-gray-100">
                <p className="text-[9px] font-black text-gray-300 uppercase tracking-[0.2em]">Sovereign Identity Protection • Encrypted with AES-256 Protocol</p>
            </div>
        </div>
    </div>
);

const StudentRegistry: React.FC<{
    onQueueUpdate: () => void; 
    onRegistrationSuccess: (student: Student) => void;
    setCurrentView?: (view: any) => void; 
}> = ({ onQueueUpdate, onRegistrationSuccess, setCurrentView }) => {
    const [step, setStep] = useState(1);
    const [successStudent, setSuccessStudent] = useState<Student | null>(null);
    const [isBiometricModalOpen, setIsBiometricModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '', middleName: '', surname: '', dob: '', gender: 'Male' as 'Male' | 'Female',
        selectedZone: '', selectedState: '', selectedLga: '', selectedWard: '', school: '', className: '',
        admissionYear: new Date().getFullYear(), guardianName: '', photoPreview: null as string | null, biometricStatus: 'idle' as 'idle' | 'capturing' | 'captured',
        initialAttendance: 100, initialPerformance: 100,
        history: [] as ProgressionEntry[]
    });

    const [newHistory, setNewHistory] = useState<ProgressionEntry>({
        year: new Date().getFullYear() - 1,
        term: 'Annual',
        school: '',
        class: '',
        attendance: 100,
        performance: 100
    });

    const zoneOptions = MOCK_LOCATION_DATA.map(zone => ({ value: zone.id, label: zone.name }));
    const stateOptions = MOCK_LOCATION_DATA.find(zone => zone.id === formData.selectedZone)?.states.map(state => ({ value: state.id, label: state.name })) || [];
    const lgaOptions = MOCK_LOCATION_DATA.find(zone => zone.id === formData.selectedZone)?.states.find(state => state.id === formData.selectedState)?.lgas.map(lga => ({ value: lga.id, label: lga.name })) || [];
    const wardOptions = MOCK_LOCATION_DATA.find(zone => zone.id === formData.selectedZone)?.states.find(state => state.id === formData.selectedState)?.lgas.find(lga => lga.id === formData.selectedLga)?.wards.map(ward => ({ value: ward.id, label: ward.name })) || [];

    const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setFormData({ ...formData, photoPreview: reader.result as string });
            reader.readAsDataURL(file);
        }
    };

    const handleBiometricComplete = () => {
        setFormData({ ...formData, biometricStatus: 'captured' });
        setIsBiometricModalOpen(false);
    };

    const addHistoryEntry = () => {
        if (!newHistory.school || !newHistory.class) {
            alert("School and Class are required for history records.");
            return;
        }
        setFormData({ ...formData, history: [...formData.history, newHistory] });
        setNewHistory({
            year: newHistory.year,
            term: 'Annual',
            school: '',
            class: '',
            attendance: 100,
            performance: 100
        });
    };

    const removeHistoryEntry = (index: number) => {
        const updated = [...formData.history];
        updated.splice(index, 1);
        setFormData({ ...formData, history: updated });
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const timestamp = Date.now();
        const newPeid = `${formData.selectedZone}-${formData.selectedState}-${formData.selectedLga}-S-${timestamp.toString().slice(-6)}`;
        
        const foundSchool = MOCK_SCHOOLS.find(s => s.name === formData.school);
        const fullName = `${formData.firstName} ${formData.middleName ? formData.middleName + ' ' : ''}${formData.surname}`.trim();
        
        const currentEntry: ProgressionEntry = { 
            year: formData.admissionYear, 
            term: 'Annual',
            school: formData.school, 
            class: formData.className,
            attendance: formData.initialAttendance,
            performance: formData.initialPerformance
        };

        const newRecord: Student = {
            id: `STU_${timestamp}`, peid: newPeid, name: fullName,
            firstName: formData.firstName, middleName: formData.middleName, surname: formData.surname,
            dob: formData.dob, gender: formData.gender, schoolId: foundSchool?.id || `SCH_T_${timestamp}`,
            school: formData.school, class: formData.className, enrollmentStatus: 'Active',
            admissionYear: formData.admissionYear, attendance: formData.initialAttendance, performance: formData.initialPerformance, riskLevel: 'low',
            photoUrl: formData.photoPreview || 'https://picsum.photos/seed/' + timestamp + '/100/100', biometricCaptured: true, 
            state: formData.selectedState, zone: formData.selectedZone, 
            registrationDate: new Date().toISOString().split('T')[0],
            guardianName: formData.guardianName, 
            progressionHistory: [...formData.history, currentEntry]
        };

        if (!navigator.onLine) {
            addToQueue({ id: newRecord.id, firstName: formData.firstName, surname: formData.surname, peid: newPeid, role: 'Student', data: newRecord });
            onQueueUpdate();
        } 
        onRegistrationSuccess(newRecord);
        setSuccessStudent(newRecord);
    };

    const resetForm = () => {
        setStep(1);
        setSuccessStudent(null);
        setFormData({
            firstName: '', middleName: '', surname: '', dob: '', gender: 'Male',
            selectedZone: '', selectedState: '', selectedLga: '', selectedWard: '', school: '', className: '',
            admissionYear: new Date().getFullYear(), guardianName: '', photoPreview: null, biometricStatus: 'idle',
            initialAttendance: 100, initialPerformance: 100, history: []
        });
    };

    return (
        <div className="max-w-4xl mx-auto pb-20">
            {isBiometricModalOpen && <BiometricCaptureModal onComplete={handleBiometricComplete} onCancel={() => setIsBiometricModalOpen(false)} />}
            {successStudent && <RegistrationSuccessModal student={successStudent} onClose={resetForm} onViewRegistry={() => window.dispatchEvent(new CustomEvent('nav-student-list'))} />}

            <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
                <div className="bg-brand-dark-green p-8 text-white flex justify-between items-center">
                    <div>
                        <h2 className="text-3xl font-black tracking-tight uppercase">National Student Registry</h2>
                        <p className="text-brand-green font-bold text-[10px] uppercase tracking-[0.2em] mt-1 opacity-80">Permanent Education Identity Protocol</p>
                    </div>
                    <div className="flex space-x-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className={`h-2 transition-all rounded-full ${step === i ? 'w-8 bg-brand-green' : 'w-2 bg-white/20'}`} />
                        ))}
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-10 space-y-10">
                    {step === 1 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] border-b pb-4">Stage 1: Identity & Biometrics</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-6">
                                    <InputField label="First Name" value={formData.firstName} onChange={v => setFormData({ ...formData, firstName: v })} />
                                    <InputField label="Middle Name (Optional)" value={formData.middleName} onChange={v => setFormData({ ...formData, middleName: v })} required={false} />
                                    <InputField label="Surname" value={formData.surname} onChange={v => setFormData({ ...formData, surname: v })} />
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputField label="Date of Birth" type="date" value={formData.dob} onChange={v => setFormData({ ...formData, dob: v })} />
                                        <SelectField label="Gender" value={formData.gender} onChange={v => setFormData({ ...formData, gender: v as any })} options={[{ value: 'Male', label: 'Male' }, { value: 'Female', label: 'Female' }]} />
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <div className="flex flex-col items-center p-6 bg-gray-50 rounded-[2rem] border border-gray-100 shadow-inner group">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Official Passport Photograph</label>
                                        <div className="w-32 h-32 rounded-3xl bg-white border-2 border-dashed border-gray-200 overflow-hidden flex items-center justify-center relative group-hover:border-brand-green transition-colors">
                                            {formData.photoPreview ? <img src={formData.photoPreview} className="w-full h-full object-cover" /> : <CameraIcon className="w-10 h-10 text-gray-200" />}
                                            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handlePhotoChange} />
                                        </div>
                                    </div>
                                    <button type="button" onClick={() => setIsBiometricModalOpen(true)} className={`w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${formData.biometricStatus === 'captured' ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-400 hover:text-brand-green hover:bg-brand-green/10'}`}>
                                        {formData.biometricStatus === 'idle' && 'Initialize Fingerprint Capture'}
                                        {formData.biometricStatus === 'captured' && '✓ Biometrics Verified (Encrypted)'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] border-b pb-4">Stage 2: Geopolitical Mapping</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <SelectField label="Geopolitical Zone" value={formData.selectedZone} onChange={v => setFormData({ ...formData, selectedZone: v, selectedState: '', selectedLga: '' })} options={zoneOptions} />
                                <SelectField label="State of Origin" value={formData.selectedState} onChange={v => setFormData({ ...formData, selectedState: v, selectedLga: '' })} options={stateOptions} disabled={!formData.selectedZone} />
                                <SelectField label="Local Government (LGA)" value={formData.selectedLga} onChange={v => setFormData({ ...formData, selectedLga: v, selectedWard: '' })} options={lgaOptions} disabled={!formData.selectedState} />
                                <SelectField label="Administrative Ward" value={formData.selectedWard} onChange={v => setFormData({ ...formData, selectedWard: v })} options={wardOptions} disabled={!formData.selectedLga} />
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div>
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] border-b pb-4">Stage 3: Institutional & Academic Placement</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Current School Identity</label>
                                        <input list="school-list" className="w-full bg-gray-50 border border-gray-100 px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-brand-green font-bold text-sm shadow-inner" value={formData.school} onChange={e => setFormData({ ...formData, school: e.target.value })} placeholder="Type to search schools..." />
                                        <datalist id="school-list">{MOCK_SCHOOLS.map(s => <option key={s.id} value={s.name} />)}</datalist>
                                    </div>
                                    <InputField label="Assigned Class/Grade" placeholder="e.g., SSS 1-A" value={formData.className} onChange={v => setFormData({ ...formData, className: v })} />
                                    <InputField label="Guardian Name" value={formData.guardianName} onChange={v => setFormData({ ...formData, guardianName: v })} />
                                    <InputField label="Admission Year" type="number" value={formData.admissionYear.toString()} onChange={v => setFormData({ ...formData, admissionYear: parseInt(v) })} />
                                    <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm">
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Current Attendance Baseline (%)</label>
                                        <input type="range" min="0" max="100" value={formData.initialAttendance} onChange={e => setFormData({...formData, initialAttendance: parseInt(e.target.value)})} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-green" />
                                        <div className="mt-2 text-right text-brand-green font-black">{formData.initialAttendance}%</div>
                                    </div>
                                    <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm">
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Baseline Performance score (%)</label>
                                        <input type="range" min="0" max="100" value={formData.initialPerformance} onChange={e => setFormData({...formData, initialPerformance: parseInt(e.target.value)})} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-green" />
                                        <div className="mt-2 text-right text-brand-green font-black">{formData.initialPerformance}%</div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-10 border-t border-gray-100">
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-8">Longitudinal History Ledger</h3>
                                
                                <div className="bg-gray-50/50 p-8 rounded-[2rem] border border-dashed border-gray-200 mb-8">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                                        <div className="md:col-span-1">
                                            <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Cycle Year</label>
                                            <input type="number" className="w-full bg-white border border-gray-200 p-3 rounded-xl font-bold text-sm shadow-sm" value={newHistory.year} onChange={e => setNewHistory({...newHistory, year: parseInt(e.target.value)})} />
                                        </div>
                                        <div className="md:col-span-1">
                                            <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Term/Interval</label>
                                            <select className="w-full bg-white border border-gray-200 p-3 rounded-xl font-bold text-sm shadow-sm" value={newHistory.term} onChange={e => setNewHistory({...newHistory, term: e.target.value as any})}>
                                                <option value="First">First Term</option>
                                                <option value="Second">Second Term</option>
                                                <option value="Third">Third Term</option>
                                                <option value="Annual">Annual/Final</option>
                                            </select>
                                        </div>
                                        <div className="md:col-span-1">
                                            <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">School Identity</label>
                                            <input type="text" className="w-full bg-white border border-gray-200 p-3 rounded-xl font-bold text-sm shadow-sm" value={newHistory.school} onChange={e => setNewHistory({...newHistory, school: e.target.value})} placeholder="School Name" />
                                        </div>
                                        <div className="md:col-span-1">
                                            <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Grade Level</label>
                                            <input type="text" className="w-full bg-white border border-gray-200 p-3 rounded-xl font-bold text-sm shadow-sm" value={newHistory.class} onChange={e => setNewHistory({...newHistory, class: e.target.value})} placeholder="e.g. JSS 3" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                        <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                            <label className="block text-[10px] font-black text-gray-400 uppercase mb-3">Historic Attendance: {newHistory.attendance}%</label>
                                            <input type="range" min="0" max="100" value={newHistory.attendance} onChange={e => setNewHistory({...newHistory, attendance: parseInt(e.target.value)})} className="w-full h-1.5 accent-brand-green bg-gray-100 rounded-lg appearance-none cursor-pointer" />
                                        </div>
                                        <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                            <label className="block text-[10px] font-black text-gray-400 uppercase mb-3">Historic Performance: {newHistory.performance}%</label>
                                            <input type="range" min="0" max="100" value={newHistory.performance} onChange={e => setNewHistory({...newHistory, performance: parseInt(e.target.value)})} className="w-full h-1.5 accent-brand-green bg-gray-100 rounded-lg appearance-none cursor-pointer" />
                                        </div>
                                    </div>
                                    <button type="button" onClick={addHistoryEntry} className="flex items-center text-xs font-black text-brand-green uppercase tracking-widest hover:text-brand-dark-green transition-colors bg-white px-6 py-3 rounded-xl border-2 border-brand-green/20 shadow-sm hover:shadow-md">
                                        <PlusIcon className="w-4 h-4 mr-2" /> Commit Entry to Ledger
                                    </button>
                                </div>

                                <div className="space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                    {formData.history.length === 0 ? (
                                        <div className="text-center py-10 bg-gray-50 rounded-2xl text-gray-400 text-xs font-bold uppercase tracking-widest border border-gray-100">No historical records committed</div>
                                    ) : (
                                        formData.history.map((entry, i) => (
                                            <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex justify-between items-center animate-in slide-in-from-left-2">
                                                <div className="flex items-center">
                                                    <div className="flex flex-col items-center justify-center w-14 h-14 bg-brand-green/10 text-brand-green rounded-xl mr-4">
                                                        <span className="font-black text-xs leading-none">{entry.year}</span>
                                                        <span className="text-[7px] font-bold uppercase mt-1 opacity-60">{entry.term}</span>
                                                    </div>
                                                    <div>
                                                        <p className="font-black text-brand-dark-green text-sm">{entry.school}</p>
                                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{entry.class} • {entry.performance}% Performance • {entry.attendance}% Att.</p>
                                                    </div>
                                                </div>
                                                <button type="button" onClick={() => removeHistoryEntry(i)} className="text-gray-300 hover:text-red-500 transition-colors p-2">
                                                    <TrashIcon className="w-5 h-5" />
                                                </button>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between pt-10 border-t border-gray-50">
                        {step > 1 && <button type="button" onClick={() => setStep(step - 1)} className="px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-400 hover:text-brand-dark-green transition-all">&larr; Return to Step {step - 1}</button>}
                        <div className="ml-auto flex space-x-4">
                            {step < 3 ? (
                                <button type="button" onClick={() => setStep(step + 1)} className="bg-brand-green text-white px-12 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-brand-dark-green transition-all transform active:scale-95">Proceed to Next Stage &rarr;</button>
                            ) : (
                                <button type="submit" className="bg-brand-dark-green text-white px-16 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-black transition-all transform active:scale-95 border-b-4 border-black/20">Finalize & Sync Record</button>
                            )}
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

const InputField: React.FC<{ label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string; required?: boolean }> = ({ label, value, onChange, type = 'text', placeholder, required = true }) => (
    <div className="w-full">
        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">{label}</label>
        <input type={type} placeholder={placeholder} className="w-full bg-gray-50 border border-gray-100 px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-brand-green outline-none font-bold text-gray-700 transition-all focus:bg-white shadow-sm" value={value} onChange={e => onChange(e.target.value)} required={required} />
    </div>
);

const SelectField: React.FC<{ label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; disabled?: boolean }> = ({ label, value, onChange, options, disabled }) => (
    <div className="w-full">
        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">{label}</label>
        <select className="w-full bg-gray-50 border border-gray-100 px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-brand-green outline-none font-bold text-gray-700 disabled:opacity-30 appearance-none shadow-sm" value={value} onChange={e => onChange(e.target.value)} disabled={disabled} required>
            <option value="">Select {label}</option>
            {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
    </div>
);

// Icons
const CopyIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>;
const CheckIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>;
const FingerprintIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0112 3c1.268 0 2.39.246 3.411.691M5.736 15.75a8.959 8.959 0 01-2.485-6.182c0-4.97 4.029-9 9-9s9 4.03 9 9a8.959 8.959 0 01-2.485 6.182" /></svg>;
const CameraIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const XIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
const PlusIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>;
const TrashIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;

export default StudentRegistry;