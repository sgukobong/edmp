import React, { useState, useEffect, useMemo } from 'react';
import type { Student, Teacher, View, ProgressionEntry } from '../types';

const AcademicUpdateModal: React.FC<{
    student: Student;
    onUpdate: (updatedStudent: Student) => void;
    onClose: () => void;
}> = ({ student, onUpdate, onClose }) => {
    const [attendance, setAttendance] = useState(student.attendance);
    const [performance, setPerformance] = useState(student.performance);
    const [term, setTerm] = useState<ProgressionEntry['term']>('Annual');
    const [shouldPromote, setShouldPromote] = useState(false);
    const [nextClass, setNextClass] = useState('');

    const calculateRisk = (att: number, perf: number): 'low' | 'medium' | 'high' => {
        if (att < 75 || perf < 50) return 'high';
        if (att < 85 || perf < 65) return 'medium';
        return 'low';
    };

    const handleSave = () => {
        const riskLevel = calculateRisk(attendance, performance);
        
        const currentEntry: ProgressionEntry = {
            year: new Date().getFullYear(),
            term: term,
            school: student.school,
            class: student.class,
            attendance,
            performance
        };

        const updatedStudent: Student = { 
            ...student, 
            attendance, 
            performance, 
            riskLevel,
            progressionHistory: [...student.progressionHistory, currentEntry]
        };

        if (shouldPromote && nextClass) {
            updatedStudent.class = nextClass;
            updatedStudent.attendance = 100;
            updatedStudent.performance = 100;
        }

        onUpdate(updatedStudent);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-brand-black/90 backdrop-blur-xl z-[60] flex justify-center items-center p-4">
            <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden border border-white/20">
                <div className="bg-brand-dark-green p-8 text-white flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-black uppercase tracking-tight">Update Academic Data</h3>
                        <p className="text-[10px] font-bold text-brand-green uppercase tracking-[0.2em] mt-1">Sovereign Performance Gateway</p>
                    </div>
                    <button onClick={onClose} className="text-white/40 hover:text-white transition-colors"><XIcon className="w-6 h-6" /></button>
                </div>
                
                <div className="p-10 space-y-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-2">Academic Cycle</label>
                                <div className="text-sm font-black text-brand-dark-green">{new Date().getFullYear()}</div>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-2">Term Interval</label>
                                <select className="w-full bg-transparent border-none p-0 text-sm font-black text-brand-green focus:ring-0 cursor-pointer" value={term} onChange={e => setTerm(e.target.value as any)}>
                                    <option value="First">First Term</option>
                                    <option value="Second">Second Term</option>
                                    <option value="Third">Third Term</option>
                                    <option value="Annual">Annual/Final</option>
                                </select>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <div className="flex justify-between items-center mb-4">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Attendance for {term} (%)</label>
                                <span className={`text-sm font-black ${attendance < 75 ? 'text-red-600' : 'text-brand-green'}`}>{attendance}%</span>
                            </div>
                            <input type="range" min="0" max="100" value={attendance} onChange={e => setAttendance(parseInt(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-green" />
                        </div>

                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <div className="flex justify-between items-center mb-4">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Performance Score (%)</label>
                                <span className={`text-sm font-black ${performance < 60 ? 'text-red-600' : 'text-brand-green'}`}>{performance}%</span>
                            </div>
                            <input type="range" min="0" max="100" value={performance} onChange={e => setPerformance(parseInt(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-green" />
                        </div>
                    </div>

                    <div className="border-t pt-8 space-y-4">
                        <label className="flex items-center space-x-3 cursor-pointer p-4 bg-brand-green/5 rounded-2xl border border-brand-green/10 transition-colors hover:bg-brand-green/10">
                            <input type="checkbox" checked={shouldPromote} onChange={e => setShouldPromote(e.target.checked)} className="w-5 h-5 rounded border-gray-300 text-brand-green focus:ring-brand-green" />
                            <span className="text-xs font-black text-brand-dark-green uppercase tracking-widest">Enable Class Promotion Protocol</span>
                        </label>

                        {shouldPromote && (
                            <div className="animate-in slide-in-from-top-2">
                                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-2">Assigned Next Grade Level</label>
                                <input type="text" value={nextClass} onChange={e => setNextClass(e.target.value)} placeholder="e.g., SSS 2-B" className="w-full bg-gray-50 border border-gray-200 px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-brand-green font-bold text-sm shadow-inner" />
                            </div>
                        )}
                    </div>

                    <div className="flex space-x-4 pt-4">
                        <button onClick={onClose} className="flex-1 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-400 hover:bg-gray-50 transition-all border-2 border-transparent">Cancel</button>
                        <button onClick={handleSave} className="flex-1 bg-brand-dark-green text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-brand-green transition-all transform active:scale-95">Commit Record</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const HistoryModal: React.FC<{ student: Student; onClose: () => void; onUpdate: (s: Student) => void }> = ({ student, onClose, onUpdate }) => {
    const [isUpdating, setIsUpdating] = useState(false);

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4">
            {isUpdating && <AcademicUpdateModal student={student} onUpdate={onUpdate} onClose={() => setIsUpdating(false)} />}
            
            <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]">
                <div className="flex justify-between items-center p-8 border-b bg-gray-50/50 flex-shrink-0">
                    <div>
                        <h3 className="text-xl font-bold text-brand-dark-green">Unified Academic Dossier</h3>
                        <p className="text-[10px] text-gray-400 font-medium uppercase tracking-[0.2em] mt-0.5">National Integrated Intelligence Map</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-10 overflow-y-auto custom-scrollbar">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-8">
                        <div className="relative">
                            <img className="w-40 h-40 rounded-[2rem] object-cover border-4 border-white shadow-xl" src={student.photoUrl} alt={student.name} />
                            <div className="absolute -bottom-2 -right-2 bg-brand-green text-white p-2 rounded-xl shadow-lg border-2 border-white">
                                <SecurityCheckIcon className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-center sm:text-left mt-8 sm:mt-0 flex-1">
                            <div className="inline-block bg-brand-green text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-3 shadow-sm">
                                {student.riskLevel === 'low' ? 'Low Risk Student' : student.riskLevel === 'medium' ? 'Attention Required' : 'Critical Early Warning'}
                            </div>
                            <h2 className="text-3xl font-black text-brand-dark-green tracking-tight">{student.name}</h2>
                            <div className="mt-4 flex items-center justify-center sm:justify-start space-x-3">
                                <span className="text-brand-green font-mono text-lg font-black tracking-widest">{student.peid}</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
                        <MetricCircle label="Attendance" value={student.attendance} />
                        <MetricCircle label="Performance" value={student.performance} color="blue" />
                        <div className="md:col-span-2 bg-gray-50/80 p-6 rounded-3xl border border-gray-100 flex flex-col justify-center">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Current Enrollment</span>
                            <p className="text-brand-dark-green font-bold text-sm leading-tight">{student.school}</p>
                            <p className="text-xs text-gray-500 mt-1 font-black">{student.class}</p>
                        </div>
                    </div>

                    <div className="mt-12">
                        <div className="flex justify-between items-center mb-6">
                            <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest border-b-2 border-brand-green/20 pb-2">National Progression History</h4>
                            <button onClick={() => setIsUpdating(true)} className="bg-brand-green text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-dark-green transition-all shadow-md">
                                Update Data
                            </button>
                        </div>
                        
                        <div className="space-y-4">
                            {student.progressionHistory.length > 0 ? (
                                [...student.progressionHistory].reverse().map((record, index) => (
                                    <div key={index} className="relative pl-8 border-l-2 border-gray-100 pb-6 group">
                                        <div className="absolute left-[-9px] top-0 w-4 h-4 bg-white border-2 border-brand-green rounded-full group-hover:bg-brand-green transition-colors"></div>
                                        <div className="flex flex-col md:flex-row md:items-center justify-between p-5 bg-gray-50/50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-lg transition-all">
                                            <div>
                                                <p className="font-black text-brand-dark-green text-sm tracking-tight">{record.school}</p>
                                                <div className="flex items-center space-x-3 mt-1">
                                                    <span className="text-[10px] font-bold text-gray-400 uppercase">{record.class}</span>
                                                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                                    <span className="text-[10px] font-bold text-brand-green uppercase">{record.year} • {record.term} Cycle</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-6 mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
                                                <div className="text-center">
                                                    <p className="text-[9px] font-black text-gray-300 uppercase">Attendance</p>
                                                    <p className="text-xs font-black text-brand-green">{record.attendance || '100'}%</p>
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-[9px] font-black text-gray-300 uppercase">Grade</p>
                                                    <p className="text-xs font-black text-brand-dark-green">{record.performance || '100'}%</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-400 text-sm italic py-4 text-center">Initial entry record only.</p>
                            )}
                        </div>
                    </div>
                </div>
                
                <div className="p-8 bg-gray-50 border-t flex justify-between items-center flex-shrink-0">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Protocol: National Academic Ledger v4.1</p>
                    <button onClick={onClose} className="bg-brand-dark-green text-white px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-brand-green transition-all transform active:scale-95">
                        Exit Dossier
                    </button>
                </div>
            </div>
        </div>
    );
};

const MetricCircle: React.FC<{ label: string; value: number; color?: 'green' | 'blue' }> = ({ label, value, color = 'green' }) => (
    <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
        <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-2">{label}</span>
        <div className={`text-2xl font-black ${color === 'green' ? 'text-brand-green' : 'text-blue-600'} tracking-tighter`}>{value}%</div>
    </div>
);

interface StudentListProps {
    setCurrentView: (view: View) => void;
    students: Student[];
    profileToShow: Student | Teacher | null;
    clearProfileToShow: () => void;
}

const StudentList: React.FC<StudentListProps> = ({ setCurrentView, students: initialStudents, profileToShow, clearProfileToShow }) => {
    const [students, setStudents] = useState<Student[]>(initialStudents);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        setStudents(initialStudents);
    }, [initialStudents]);

    useEffect(() => {
        if (profileToShow && 'class' in profileToShow) {
            setSelectedStudent(profileToShow as Student);
            clearProfileToShow();
        }
    }, [profileToShow, clearProfileToShow]);

    const handleUpdateStudent = (updatedStudent: Student) => {
        setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
        setSelectedStudent(updatedStudent);
    };

    const filteredStudents = useMemo(() => {
        const query = searchQuery.toLowerCase();
        return students.filter(student => 
            student.name.toLowerCase().includes(query) ||
            student.school.toLowerCase().includes(query) ||
            student.peid.toLowerCase().includes(query) ||
            student.class.toLowerCase().includes(query)
        );
    }, [students, searchQuery]);

    return (
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            {selectedStudent && <HistoryModal student={selectedStudent} onClose={() => setSelectedStudent(null)} onUpdate={handleUpdateStudent} />}
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
                <div>
                    <h2 className="text-3xl font-black text-brand-dark-green tracking-tight">National Student Directory</h2>
                    <p className="text-gray-500 font-medium italic">Verified enrollment monitoring and academic identity tracking.</p>
                </div>
                <div className="flex w-full md:w-auto items-center space-x-3">
                    <div className="relative flex-1 md:w-96">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <SearchIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search Name, PEID, or Institution..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="block w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl leading-5 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all shadow-inner font-medium"
                        />
                    </div>
                    <button onClick={() => setCurrentView('dashboard')} className="bg-white py-3 px-6 border-2 border-gray-100 rounded-2xl text-sm font-bold text-gray-600 hover:border-brand-green hover:text-brand-green transition-all whitespace-nowrap shadow-sm">
                        &larr; Dashboard
                    </button>
                </div>
            </div>

            <div className="overflow-hidden border border-gray-100 rounded-2xl shadow-inner">
                <table className="min-w-full divide-y divide-gray-100">
                    <thead className="bg-gray-50/50">
                        <tr>
                            <th scope="col" className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Full Legal Identity</th>
                            <th scope="col" className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Permanent ID (PEID)</th>
                            <th scope="col" className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Assigned Institution</th>
                            <th scope="col" className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Grade Level</th>
                            <th scope="col" className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Status</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student) => (
                                <tr 
                                    key={student.id} 
                                    className="hover:bg-brand-green/[0.02] cursor-pointer group transition-all"
                                    onClick={() => setSelectedStudent(student)}
                                    role="button"
                                    aria-label={`View profile for ${student.name}`}
                                >
                                    <td className="px-6 py-5 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-12 w-12 relative">
                                                <img className="h-12 w-12 rounded-xl object-cover shadow-sm border border-gray-100 group-hover:scale-105 transition-transform" src={student.photoUrl} alt={student.name} />
                                                <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${student.riskLevel === 'low' ? 'bg-brand-green' : student.riskLevel === 'medium' ? 'bg-yellow-400' : 'bg-red-500'} border-2 border-white rounded-full`}></div>
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-black text-brand-dark-green group-hover:text-brand-green transition-colors leading-tight">{student.name}</div>
                                                <div className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Verified Profile</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 whitespace-nowrap">
                                        <span className="inline-flex items-center bg-gray-50 border border-gray-200 px-3 py-1 rounded-lg text-brand-green font-mono text-xs font-black tracking-wider group-hover:bg-brand-green/5 group-hover:border-brand-green/30 transition-all">
                                            {student.peid}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 whitespace-nowrap">
                                        <div className="text-sm font-bold text-gray-700">{student.school}</div>
                                        <div className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">{student.state} State</div>
                                    </td>
                                    <td className="px-6 py-5 whitespace-nowrap">
                                        <span className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold text-gray-600 border border-gray-200">
                                            {student.class}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 whitespace-nowrap text-sm font-medium">
                                        <span className="bg-brand-green/10 text-brand-green text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border border-brand-green/20 group-hover:bg-brand-green group-hover:text-white transition-all shadow-sm">
                                            View Dossier
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="px-6 py-20 text-center text-gray-400 font-bold">No Records Found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Icons
const XIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
const SearchIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const SecurityCheckIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;

export default StudentList;