import React, { useState, useEffect, useMemo } from 'react';
import type { Teacher, Student, View } from '../types';

const HistoryModal: React.FC<{ teacher: Teacher; onClose: () => void }> = ({ teacher, onClose }) => {
    const [activeTab, setActiveTab] = useState<'overview' | 'service' | 'academic'>('overview');

    return (
        <div className="fixed inset-0 bg-brand-black/90 backdrop-blur-xl z-[100] flex justify-center items-center p-4 animate-in fade-in duration-300">
            <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-3xl overflow-hidden border border-white/20 transform animate-in zoom-in-95 flex flex-col max-h-[90vh]">
                <div className="bg-brand-dark-green p-10 text-white flex justify-between items-start border-b-8 border-brand-green">
                    <div className="flex items-center">
                        <div className="relative mr-8">
                            <img src={teacher.photoUrl} className="w-28 h-28 rounded-[2rem] object-cover border-4 border-white shadow-2xl" alt={teacher.name} />
                            <div className="absolute -bottom-2 -right-2 bg-brand-green text-white p-2 rounded-xl border-2 border-white shadow-lg">
                                <SecurityCheckIcon className="w-5 h-5" />
                            </div>
                        </div>
                        <div>
                            <div className="bg-brand-green/20 text-brand-green px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest inline-block mb-3 border border-brand-green/30">Verified Personnel</div>
                            <h2 className="text-4xl font-black tracking-tighter uppercase">{teacher.name}</h2>
                            <p className="text-brand-green font-mono font-bold text-sm tracking-widest mt-1 opacity-80">{teacher.ptid}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-white/20 hover:text-white transition-colors p-2"><XIcon className="w-8 h-8" /></button>
                </div>

                <div className="flex border-b border-gray-100 bg-gray-50/50 px-10">
                    <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} label="Vital Stats" />
                    <TabButton active={activeTab === 'service'} onClick={() => setActiveTab('service')} label="Service Ledger" />
                    <TabButton active={activeTab === 'academic'} onClick={() => setActiveTab('academic')} label="Academic Load" />
                </div>

                <div className="p-10 overflow-y-auto flex-1 custom-scrollbar">
                    {activeTab === 'overview' && (
                        <div className="space-y-10 animate-in slide-in-from-bottom-2 duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <StatBox label="Employment" value={teacher.employmentType} sub="Tenure Basis" />
                                <StatBox label="Service Status" value={teacher.deploymentStatus} sub="Current Posting" highlight={teacher.deploymentStatus === 'Active'} />
                                <StatBox label="Tenure" value={`${teacher.yearsOfService} Yrs`} sub="National Seniority" />
                            </div>

                            <div className="space-y-6">
                                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] border-b pb-3">Professional Qualifications</h4>
                                <div className="flex flex-wrap gap-3">
                                    {teacher.qualifications.map(q => (
                                        <span key={q} className="bg-gray-50 text-brand-dark-green px-4 py-2 rounded-xl text-[10px] font-black uppercase border border-gray-100 shadow-sm">{q}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-brand-green/5 p-8 rounded-[2.5rem] border border-brand-green/10 flex items-center space-x-8">
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg"><LocationIcon className="w-8 h-8 text-brand-green" /></div>
                                <div>
                                    <p className="text-[9px] font-black text-brand-dark-green uppercase tracking-widest mb-1 opacity-60">Verified Primary Command</p>
                                    <h5 className="text-xl font-black text-brand-dark-green tracking-tight">{teacher.school}</h5>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{teacher.state} State • {teacher.zone} Zone</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'service' && (
                        <div className="space-y-10 animate-in slide-in-from-bottom-2 duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div>
                                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] border-b pb-4 mb-6">Promotion Timeline</h4>
                                    <div className="space-y-4">
                                        {teacher.promotionHistory?.length ? teacher.promotionHistory.map((p, i) => (
                                            <div key={i} className="flex items-center p-4 bg-gray-50 rounded-2xl border border-gray-100 group hover:bg-white hover:shadow-md transition-all">
                                                <div className="w-10 h-10 bg-brand-green/10 text-brand-green rounded-xl flex items-center justify-center font-black text-xs mr-4">{p.year}</div>
                                                <span className="font-black text-brand-dark-green text-sm uppercase tracking-tight">{p.gradeLevel}</span>
                                            </div>
                                        )) : <p className="text-xs text-gray-400 font-medium italic">No historical promotions recorded.</p>}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] border-b pb-4 mb-6">Credential Trainings</h4>
                                    <div className="space-y-4">
                                        {teacher.trainingHistory?.length ? teacher.trainingHistory.map((t, i) => (
                                            <div key={i} className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                                <p className="text-xs font-black text-brand-dark-green uppercase tracking-tight">{t.programName}</p>
                                                <div className="flex justify-between items-center mt-2">
                                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t.institution}</span>
                                                    <span className="text-[9px] font-black text-brand-green uppercase">{t.year}</span>
                                                </div>
                                            </div>
                                        )) : <p className="text-xs text-gray-400 font-medium italic">No training certifications found.</p>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'academic' && (
                        <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] border-b pb-4">Allocated Subject Load</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {teacher.subjectsTaught.map(s => (
                                    <div key={s} className="bg-brand-dark-green text-white p-5 rounded-[2rem] shadow-lg flex justify-between items-center group">
                                        <span className="font-black text-xs uppercase tracking-widest">{s}</span>
                                        <BadgeCheckIcon className="w-5 h-5 text-brand-green group-hover:scale-125 transition-transform" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-8 bg-gray-50 border-t flex justify-between items-center">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">National Personnel Ledger v4.1 • End-to-End Encryption Enabled</p>
                    <button onClick={onClose} className="bg-brand-dark-green text-white px-10 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-brand-green transition-all transform active:scale-95">
                        Exit Dossier
                    </button>
                </div>
            </div>
        </div>
    );
};

const TabButton = ({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) => (
    <button onClick={onClick} className={`px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] transition-all border-b-4 ${active ? 'border-brand-green text-brand-dark-green' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>
        {label}
    </button>
);

const StatBox = ({ label, value, sub, highlight }: { label: string; value: string; sub: string; highlight?: boolean }) => (
    <div className="p-6 bg-gray-50 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-center">
        <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">{label}</p>
        <p className={`text-xl font-black tracking-tight uppercase ${highlight ? 'text-brand-green' : 'text-brand-dark-green'}`}>{value}</p>
        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-1 opacity-60">{sub}</p>
    </div>
);

interface TeacherListProps {
    setCurrentView: (view: View) => void;
    teachers: Teacher[];
    profileToShow: Student | Teacher | null;
    clearProfileToShow: () => void;
}

const TeacherList: React.FC<TeacherListProps> = ({ setCurrentView, teachers, profileToShow, clearProfileToShow }) => {
    const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        if (profileToShow && 'deploymentStatus' in profileToShow) {
            setSelectedTeacher(profileToShow);
            clearProfileToShow();
        }
    }, [profileToShow, clearProfileToShow]);

    const filteredTeachers = useMemo(() => {
        const query = searchQuery.toLowerCase();
        return teachers.filter(teacher => 
            teacher.name.toLowerCase().includes(query) ||
            teacher.school.toLowerCase().includes(query) ||
            teacher.ptid.toLowerCase().includes(query)
        );
    }, [teachers, searchQuery]);

    return (
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
            {selectedTeacher && <HistoryModal teacher={selectedTeacher} onClose={() => setSelectedTeacher(null)} />}
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                <div>
                    <h2 className="text-4xl font-black text-brand-dark-green tracking-tight uppercase">National Personnel Registry</h2>
                    <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">Verified Monitoring of Educational Distribution</p>
                </div>
                <div className="flex w-full md:w-auto items-center space-x-3">
                    <div className="relative flex-1 md:w-96 group">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-green transition-colors">
                            <SearchIcon className="h-5 w-5" />
                        </div>
                        <input
                            type="text"
                            placeholder="Filter by name, PTID, or School..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="block w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl leading-5 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-brand-green/5 focus:bg-white focus:border-brand-green transition-all shadow-inner font-bold text-sm"
                        />
                    </div>
                    <button onClick={() => setCurrentView('dashboard')} className="bg-white py-4 px-8 border-2 border-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:border-brand-green hover:text-brand-green transition-all shadow-sm">
                        &larr; Terminal
                    </button>
                </div>
            </div>

            <div className="overflow-hidden border border-gray-100 rounded-[2rem] shadow-inner">
                <table className="min-w-full divide-y divide-gray-100">
                    <thead className="bg-gray-50/80">
                        <tr>
                            <th className="px-8 py-5 text-left text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">Full Personnel Identity</th>
                            <th className="px-8 py-5 text-left text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">Institutional Command</th>
                            <th className="px-8 py-5 text-left text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">Disciplines</th>
                            <th className="px-8 py-5 text-left text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">Status</th>
                            <th className="px-8 py-5 text-right text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">Audit</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {filteredTeachers.map((teacher) => (
                            <tr key={teacher.id} className="hover:bg-brand-green/[0.02] cursor-pointer group transition-all" onClick={() => setSelectedTeacher(teacher)}>
                                <td className="px-8 py-6 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 h-14 w-14 relative">
                                            <img className="h-14 w-14 rounded-2xl object-cover shadow-lg border border-gray-100 group-hover:scale-110 transition-transform" src={teacher.photoUrl} alt="" />
                                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-brand-green border-2 border-white rounded-full"></div>
                                        </div>
                                        <div className="ml-5">
                                            <div className="text-sm font-black text-brand-dark-green group-hover:text-brand-green transition-colors uppercase tracking-tight">{teacher.name}</div>
                                            <div className="text-[10px] text-gray-400 font-mono mt-1 font-bold">{teacher.ptid}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6 whitespace-nowrap">
                                    <div className="text-xs font-black text-gray-700 uppercase tracking-tight">{teacher.school}</div>
                                    <div className="text-[9px] text-gray-400 uppercase tracking-widest font-bold mt-1">{teacher.state} State</div>
                                </td>
                                <td className="px-8 py-6 whitespace-nowrap">
                                    <div className="flex gap-1">
                                        {teacher.subjectsTaught.slice(0, 2).map(s => (
                                            <span key={s} className="px-3 py-1 bg-gray-50 rounded-lg text-[8px] font-black text-gray-400 border border-gray-100 uppercase tracking-widest">{s}</span>
                                        ))}
                                        {teacher.subjectsTaught.length > 2 && <span className="text-[8px] font-black text-brand-green ml-1">+{teacher.subjectsTaught.length - 2} More</span>}
                                    </div>
                                </td>
                                <td className="px-8 py-6 whitespace-nowrap">
                                    <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest shadow-sm ${teacher.deploymentStatus === 'Active' ? 'bg-brand-green/10 text-brand-green' : 'bg-yellow-50 text-yellow-600'}`}>
                                        {teacher.deploymentStatus}
                                    </span>
                                </td>
                                <td className="px-8 py-6 whitespace-nowrap text-right">
                                    <span className="text-[10px] font-black text-brand-green uppercase tracking-widest group-hover:underline decoration-2 underline-offset-4">Open Dossier</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Icons
const SearchIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const XIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>;
const SecurityCheckIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
const LocationIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const BadgeCheckIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;

export default TeacherList;