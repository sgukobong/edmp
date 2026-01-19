import React, { useState, useEffect } from 'react';
import type { Teacher, PostingRecord, TrainingRecord, PromotionEntry, AcademicAllocation } from '../types';
import { addToQueue } from '../services/geminiService';
import { MOCK_LOCATION_DATA, MOCK_SCHOOLS } from '../constants';

const TeacherRegistry: React.FC<{onQueueUpdate: () => void; onRegistrationSuccess: (teacher: Teacher) => void;}> = ({ onQueueUpdate, onRegistrationSuccess }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '', middleName: '', surname: '', dob: '', gender: 'Male' as 'Male' | 'Female',
        qualifications: [] as string[], subjectsTaught: [] as string[], employmentType: 'Permanent' as Teacher['employmentType'],
        deploymentStatus: 'Active' as Teacher['deploymentStatus'],
        selectedZone: '', selectedState: '', selectedLga: '', school: '', yearsOfService: 0,
        photoPreview: null as string | null, biometricStatus: 'idle' as 'idle' | 'capturing' | 'captured',
        postingHistory: [] as PostingRecord[],
        trainingHistory: [] as TrainingRecord[],
        promotionHistory: [] as PromotionEntry[],
        academicAllocations: [] as AcademicAllocation[]
    });

    const zoneOptions = MOCK_LOCATION_DATA.map(zone => ({ value: zone.id, label: zone.name }));
    const stateOptions = MOCK_LOCATION_DATA.find(zone => zone.id === formData.selectedZone)?.states.map(state => ({ value: state.id, label: state.name })) || [];
    const lgaOptions = MOCK_LOCATION_DATA.find(zone => zone.id === formData.selectedZone)?.states.find(state => state.id === formData.selectedState)?.lgas.map(lga => ({ value: lga.id, label: lga.name })) || [];

    const availableQualifications = ['NCE', 'B.Ed', 'M.Ed', 'PhD', 'TRCN Certified', 'PGDE'];
    const availableSubjects = ['Mathematics', 'English Language', 'Physics', 'Chemistry', 'Biology', 'Civic Education', 'Agricultural Science', 'Economics', 'History'];

    const toggleMultiSelect = (field: 'qualifications' | 'subjectsTaught', value: string) => {
        const current = formData[field] as string[];
        if (current.includes(value)) {
            setFormData({ ...formData, [field]: current.filter(v => v !== value) });
        } else {
            setFormData({ ...formData, [field]: [...current, value] });
        }
    };

    const handleBiometricCapture = () => {
        setFormData({ ...formData, biometricStatus: 'capturing' });
        setTimeout(() => setFormData({ ...formData, biometricStatus: 'captured' }), 1500);
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const timestamp = Date.now();
        const newPtid = `${formData.selectedZone}-${formData.selectedState}-T-${timestamp.toString().slice(-6)}`;
        const fullName = `${formData.firstName} ${formData.middleName ? formData.middleName + ' ' : ''}${formData.surname}`.trim();
        
        const newRecord: Teacher = {
            id: `TCH_${timestamp}`, ptid: newPtid, name: fullName,
            firstName: formData.firstName, middleName: formData.middleName, surname: formData.surname,
            gender: formData.gender, dob: formData.dob, qualifications: formData.qualifications,
            employmentType: formData.employmentType, deploymentStatus: formData.deploymentStatus,
            subjectsTaught: formData.subjectsTaught,
            schoolId: MOCK_SCHOOLS.find(s => s.name === formData.school)?.id || `SCH_${timestamp}`,
            school: formData.school, yearsOfService: formData.yearsOfService,
            photoUrl: formData.photoPreview || `https://picsum.photos/seed/${timestamp}/100/100`, biometricCaptured: true,
            state: formData.selectedState, zone: formData.selectedZone, 
            registrationDate: new Date().toISOString().split('T')[0],
            postingHistory: formData.postingHistory,
            trainingHistory: formData.trainingHistory,
            promotionHistory: formData.promotionHistory,
            academicAllocations: formData.academicAllocations
        };

        if (!navigator.onLine) {
            addToQueue({ id: newRecord.id, firstName: formData.firstName, surname: formData.surname, peid: newPtid, role: 'Teacher', data: newRecord });
            onQueueUpdate();
        } 
        onRegistrationSuccess(newRecord);
        window.dispatchEvent(new CustomEvent('nav-teacher-list'));
    };

    return (
        <div className="max-w-5xl mx-auto pb-20">
            <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
                <div className="bg-brand-dark-green p-8 text-white flex justify-between items-center border-b-4 border-brand-green">
                    <div>
                        <h2 className="text-3xl font-black tracking-tight uppercase">National Personnel Registry</h2>
                        <p className="text-brand-green font-bold text-[10px] uppercase tracking-[0.2em] mt-1 opacity-80">Permanent Teacher Identification Protocol (PTID)</p>
                    </div>
                    <div className="flex space-x-2">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className={`h-2 transition-all rounded-full ${step === i ? 'w-10 bg-brand-green' : 'w-2 bg-white/20'}`} />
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
                                    <div className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 flex flex-col items-center shadow-inner group">
                                         <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Official Biometric Verification</label>
                                         <div className={`w-32 h-32 rounded-3xl mb-8 flex items-center justify-center transition-all ${formData.biometricStatus === 'captured' ? 'bg-brand-green/10 text-brand-green' : 'bg-white border-2 border-dashed border-gray-200 text-gray-200'}`}>
                                            {formData.biometricStatus === 'captured' ? <FingerprintIcon className="w-16 h-16" /> : <ShieldIcon className="w-16 h-16" />}
                                         </div>
                                         <button type="button" onClick={handleBiometricCapture} className={`w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${formData.biometricStatus === 'captured' ? 'bg-brand-green text-white shadow-lg' : 'bg-white border-2 border-gray-100 text-gray-400 hover:border-brand-green hover:text-brand-green'}`}>
                                            {formData.biometricStatus === 'idle' && 'Initialize Scanner'}
                                            {formData.biometricStatus === 'capturing' && 'Scanning Local Hub...'}
                                            {formData.biometricStatus === 'captured' && '✓ Biometrics Committed'}
                                        </button>
                                    </div>
                                </div>
                             </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                             <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] border-b pb-4">Stage 2: Qualifications & Employment</h3>
                             
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-6">
                                     <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-2">Certified Qualifications</label>
                                     <div className="flex flex-wrap gap-2">
                                         {availableQualifications.map(q => (
                                             <button key={q} type="button" onClick={() => toggleMultiSelect('qualifications', q)} className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase transition-all ${formData.qualifications.includes(q) ? 'bg-brand-green text-white shadow-md' : 'bg-gray-50 text-gray-400 border border-gray-100'}`}>
                                                 {q}
                                             </button>
                                         ))}
                                     </div>
                                </div>
                                <div className="space-y-6">
                                     <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-2">Primary Subject Specializations</label>
                                     <div className="flex flex-wrap gap-2">
                                         {availableSubjects.map(s => (
                                             <button key={s} type="button" onClick={() => toggleMultiSelect('subjectsTaught', s)} className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase transition-all ${formData.subjectsTaught.includes(s) ? 'bg-brand-dark-green text-white shadow-md' : 'bg-gray-50 text-gray-400 border border-gray-100'}`}>
                                                 {s}
                                             </button>
                                         ))}
                                     </div>
                                </div>
                             </div>

                             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-gray-50">
                                <SelectField label="Employment Basis" value={formData.employmentType} onChange={v => setFormData({ ...formData, employmentType: v as any })} options={[{ value: 'Permanent', label: 'Federal/State Permanent' }, { value: 'Contract', label: 'Contractual' }, { value: 'Volunteer', label: 'Volunteer Scheme' }]} />
                                <SelectField label="Current Status" value={formData.deploymentStatus} onChange={v => setFormData({ ...formData, deploymentStatus: v as any })} options={[{ value: 'Active', label: 'Active Service' }, { value: 'Transferred', label: 'Pending Transfer' }, { value: 'Exited', label: 'Retired/Exited' }]} />
                                <InputField label="Years of Active Service" type="number" value={formData.yearsOfService.toString()} onChange={v => setFormData({ ...formData, yearsOfService: parseInt(v) })} />
                             </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                             <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] border-b pb-4">Stage 3: Current Mapping & Allocations</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <SelectField label="Geopolitical Zone" value={formData.selectedZone} onChange={v => setFormData({ ...formData, selectedZone: v, selectedState: '', selectedLga: '', school: '' })} options={zoneOptions} />
                                    <SelectField label="State Command" value={formData.selectedState} onChange={v => setFormData({ ...formData, selectedState: v, selectedLga: '', school: '' })} options={stateOptions} disabled={!formData.selectedZone} />
                                    <SelectField label="Local Government (LGA)" value={formData.selectedLga} onChange={v => setFormData({ ...formData, selectedLga: v, school: '' })} options={lgaOptions} disabled={!formData.selectedState} />
                                </div>
                                <div className="space-y-6">
                                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-2">Assigned School Site</label>
                                    <input list="school-list" className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-brand-green font-bold text-sm shadow-inner outline-none transition-all focus:bg-white" value={formData.school} onChange={e => setFormData({ ...formData, school: e.target.value })} placeholder="Type to search school registry..." />
                                    <datalist id="school-list">{MOCK_SCHOOLS.map(s => <option key={s.id} value={s.name} />)}</datalist>
                                    
                                    <div className="p-6 bg-brand-green/5 rounded-[2rem] border border-brand-green/10 mt-6">
                                        <div className="flex items-center text-brand-dark-green font-black text-[10px] uppercase tracking-widest mb-2">
                                            <InfoIcon className="w-4 h-4 mr-2" /> Mapping Directive
                                        </div>
                                        <p className="text-xs text-gray-500 leading-relaxed font-medium">Selecting a verified school automatically inherits its jurisdictional metadata (Zone/State/LGA) for national reporting compliance.</p>
                                    </div>
                                </div>
                             </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] border-b pb-4">Stage 4: Career History Ledger</h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center px-2">
                                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Promotion Timeline</h4>
                                        <button type="button" onClick={() => setFormData({...formData, promotionHistory: [...formData.promotionHistory, {year: 2024, gradeLevel: 'GL 08', effectiveDate: ''}]})} className="text-brand-green font-black text-[10px] uppercase tracking-widest hover:underline">+ Add Grade</button>
                                    </div>
                                    <div className="space-y-3 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                                        {formData.promotionHistory.map((p, idx) => (
                                            <div key={idx} className="flex gap-2">
                                                <input type="number" className="w-20 bg-gray-50 border border-gray-100 p-2 rounded-xl font-bold text-xs" value={p.year} onChange={e => {
                                                    const updated = [...formData.promotionHistory]; updated[idx].year = parseInt(e.target.value); setFormData({...formData, promotionHistory: updated});
                                                }} />
                                                <input type="text" className="flex-1 bg-gray-50 border border-gray-100 p-2 rounded-xl font-bold text-xs" placeholder="Grade Level (e.g. GL 12)" value={p.gradeLevel} onChange={e => {
                                                    const updated = [...formData.promotionHistory]; updated[idx].gradeLevel = e.target.value; setFormData({...formData, promotionHistory: updated});
                                                }} />
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex justify-between items-center px-2">
                                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Training Records</h4>
                                        <button type="button" onClick={() => setFormData({...formData, trainingHistory: [...formData.trainingHistory, {year: 2024, programName: '', institution: '', certificationStatus: 'Completed'}]})} className="text-brand-green font-black text-[10px] uppercase tracking-widest hover:underline">+ Add Entry</button>
                                    </div>
                                    <div className="space-y-3 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                                        {formData.trainingHistory.map((t, idx) => (
                                            <div key={idx} className="bg-gray-50 p-4 rounded-2xl space-y-2 border border-gray-100 shadow-sm">
                                                <input type="text" className="w-full bg-white border border-gray-100 p-2 rounded-lg font-bold text-xs" placeholder="Training Program Name" value={t.programName} onChange={e => {
                                                    const updated = [...formData.trainingHistory]; updated[idx].programName = e.target.value; setFormData({...formData, trainingHistory: updated});
                                                }} />
                                                <input type="text" className="w-full bg-white border border-gray-100 p-2 rounded-lg font-bold text-xs" placeholder="Awarding Institution" value={t.institution} onChange={e => {
                                                    const updated = [...formData.trainingHistory]; updated[idx].institution = e.target.value; setFormData({...formData, trainingHistory: updated});
                                                }} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between pt-10 border-t border-gray-50">
                        {step > 1 && (
                            <button type="button" onClick={() => setStep(step - 1)} className="px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-400 hover:text-brand-dark-green transition-all">
                                &larr; Return to Stage {step - 1}
                            </button>
                        )}
                        <div className="ml-auto flex space-x-4">
                            {step < 4 ? (
                                <button type="button" onClick={() => setStep(step + 1)} className="bg-brand-green text-white px-12 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-brand-dark-green transition-all transform active:scale-95">
                                    Continue to Stage {step + 1} &rarr;
                                </button>
                            ) : (
                                <button type="submit" className="bg-brand-dark-green text-white px-16 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-black transition-all transform active:scale-95 border-b-4 border-brand-green">
                                    Finalize National Enrollment
                                </button>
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
        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-2">{label}</label>
        <input type={type} placeholder={placeholder} className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-brand-green outline-none font-bold text-gray-700 transition-all focus:bg-white shadow-sm" value={value} onChange={e => onChange(e.target.value)} required={required} />
    </div>
);

const SelectField: React.FC<{ label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; disabled?: boolean }> = ({ label, value, onChange, options, disabled }) => (
    <div className="w-full">
        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-2">{label}</label>
        <select className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-brand-green outline-none font-bold text-gray-700 disabled:opacity-30 appearance-none shadow-sm transition-all focus:bg-white" value={value} onChange={e => onChange(e.target.value)} disabled={disabled} required>
            <option value="">Select {label}</option>
            {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
    </div>
);

// Icons
const FingerprintIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0112 3c1.268 0 2.39.246 3.411.691M5.736 15.75a8.959 8.959 0 01-2.485-6.182c0-4.97 4.029-9 9-9s9 4.03 9 9a8.959 8.959 0 01-2.485 6.182" /></svg>;
const ShieldIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
const InfoIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;

export default TeacherRegistry;