import React, { useState, useMemo, useRef, useEffect } from 'react';
import { MOCK_LOCATION_DATA } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { School, Student, Teacher } from '../types';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

type Level = 'national' | 'zone' | 'state' | 'lga' | 'school';

interface Selection {
    zone?: string;
    state?: string;
    lga?: string;
    schoolId?: string;
}

interface ReportsProps {
    students: Student[];
    teachers: Teacher[];
    schools: School[];
}

const Reports: React.FC<ReportsProps> = ({ students, teachers, schools }) => {
    const [selection, setSelection] = useState<Selection>({});
    const [activeStudent, setActiveStudent] = useState<Student | null>(null);
    const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
    const exportRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (exportRef.current && !exportRef.current.contains(event.target as Node)) {
                setIsExportMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const currentLevel: Level = useMemo(() => {
        if (selection.schoolId) return 'school';
        if (selection.lga) return 'lga';
        if (selection.state) return 'state';
        if (selection.zone) return 'zone';
        return 'national';
    }, [selection]);

    const filteredSchools = useMemo(() => {
        return schools.filter(s => {
            if (selection.zone && s.zoneId !== selection.zone) return false;
            if (selection.state && s.stateId !== selection.state) return false;
            if (selection.lga && s.lgaId !== selection.lga) return false;
            if (selection.schoolId && s.id !== selection.schoolId) return false;
            return true;
        });
    }, [selection, schools]);

    const filteredStudents = useMemo(() => {
        const schoolIds = filteredSchools.map(s => s.id);
        return students.filter(s => schoolIds.includes(s.schoolId));
    }, [filteredSchools, students]);

    const filteredTeachers = useMemo(() => {
        const schoolIds = filteredSchools.map(s => s.id);
        return teachers.filter(t => schoolIds.includes(t.schoolId));
    }, [filteredSchools, teachers]);

    const analyticsSummary = useMemo(() => {
        const totalStudents = filteredStudents.length;
        const totalTeachers = filteredTeachers.length;
        const str = totalTeachers > 0 ? totalStudents / totalTeachers : 0;
        const avgHealth = filteredSchools.length > 0 
            ? filteredSchools.reduce((acc, s) => acc + s.infrastructure.conditionScore, 0) / filteredSchools.length 
            : 0;

        return { totalStudents, totalTeachers, str: Math.round(str), avgHealth: Math.round(avgHealth) };
    }, [filteredStudents, filteredTeachers, filteredSchools]);

    const chartData = useMemo(() => {
        if (currentLevel === 'national') {
            return MOCK_LOCATION_DATA.map(z => ({
                name: z.name,
                students: students.filter(s => s.zone === z.name).length,
                teachers: teachers.filter(t => t.zone === z.name).length,
                id: z.id
            }));
        }
        if (currentLevel === 'zone') {
            const zoneObj = MOCK_LOCATION_DATA.find(z => z.id === selection.zone);
            return zoneObj?.states.map(st => ({
                name: st.name,
                students: students.filter(s => s.state === st.name).length,
                teachers: teachers.filter(t => t.state === st.name).length,
                id: st.id
            })) || [];
        }
        return filteredSchools.map(s => ({
            name: s.name,
            students: s.students,
            teachers: s.teachers,
            id: s.id
        }));
    }, [currentLevel, selection, filteredSchools, students, teachers]);

    const levelName = currentLevel === 'national' ? 'Federal' : (selection.schoolId ? filteredSchools[0]?.name : (selection.lga || selection.state || selection.zone));

    const handleDownloadJSON = () => {
        const data = {
            level: currentLevel,
            name: levelName,
            summary: analyticsSummary,
            entities: chartData,
            timestamp: new Date().toISOString(),
            protocol: 'EDMP-v4.1-JSON-SECURE'
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `EDMP_Data_Package_${levelName?.replace(/\s+/g, '_')}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setIsExportMenuOpen(false);
    };

    const handleDownloadCSV = () => {
        let csvContent = "data:text/csv;charset=utf-8,";
        const headers = currentLevel === 'school' 
            ? ["Full Legal Identity", "PEID", "Grade Level", "Attendance (%)", "Performance Score (%)", "School", "LGA", "State"]
            : ["Administrative Unit", "Total Enrollment", "Teaching Staff", "Student-Teacher Ratio", "Regional Health Index"];
        
        csvContent += headers.join(",") + "\r\n";

        if (currentLevel === 'school') {
            filteredStudents.forEach(s => {
                const studentSchool = schools.find(sch => sch.id === s.schoolId);
                csvContent += `"${s.name}","${s.peid}","${s.class}","${s.attendance}","${s.performance}","${s.school}","${studentSchool?.lga || 'N/A'}","${s.state}"\r\n`;
            });
        } else {
            chartData.forEach(item => {
                const str = Math.round(item.students / (item.teachers || 1));
                csvContent += `"${item.name}","${item.students}","${item.teachers}","${str}:1","N/A"\r\n`;
            });
        }

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `EDMP_Data_Export_${levelName?.replace(/\s+/g, '_')}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setIsExportMenuOpen(false);
    };

    const handleDownloadPDF = () => {
        const doc = new jsPDF();
        const timestamp = new Date().toLocaleString();
        
        doc.setFillColor(0, 135, 81);
        doc.rect(0, 0, 210, 40, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text('EDMP NATIONAL GATEWAY', 14, 20);
        doc.setFontSize(10);
        doc.text('FEDERAL REPUBLIC OF NIGERIA • OFFICIAL DATA DIRECTIVE', 14, 30);
        
        doc.setTextColor(80, 80, 80);
        doc.setFontSize(14);
        doc.text(`Strategic Intelligence Report: ${levelName}`, 14, 50);
        doc.setFontSize(9);
        doc.text(`Generated: ${timestamp}`, 14, 56);
        
        doc.setDrawColor(230, 230, 230);
        doc.line(14, 62, 196, 62);
        
        const vitals = [
            ['Total Enrollment', analyticsSummary.totalStudents.toLocaleString()],
            ['Active Workforce', analyticsSummary.totalTeachers.toLocaleString()],
            ['Student-Teacher Ratio', `${analyticsSummary.str}:1`],
            ['Infrastructure Health', `${analyticsSummary.avgHealth}%`]
        ];
        
        autoTable(doc, {
            startY: 68,
            head: [['Indicator', 'Current Verified Value']],
            body: vitals,
            theme: 'striped',
            headStyles: { fillColor: [0, 100, 58], fontSize: 10 },
            styles: { fontSize: 9 }
        });

        const tableHeader = currentLevel === 'school' 
            ? [['Student Name', 'PEID', 'Grade', 'Attendance', 'Performance']]
            : [['Entity Name', 'Students', 'Teachers', 'STR']];

        const tableBody = currentLevel === 'school'
            ? filteredStudents.map(s => [s.name, s.peid, s.class, `${s.attendance}%`, `${s.performance}%`])
            : chartData.map(item => [
                item.name, 
                item.students.toLocaleString(), 
                item.teachers.toLocaleString(), 
                `${Math.round(item.students / (item.teachers || 1))}:1`
              ]);

        doc.setFontSize(12);
        doc.setTextColor(0, 100, 58);
        doc.text(currentLevel === 'school' ? 'National Student Registry Detail' : 'Regional Component Breakdown', 14, (doc as any).lastAutoTable.finalY + 15);

        autoTable(doc, {
            startY: (doc as any).lastAutoTable.finalY + 20,
            head: tableHeader,
            body: tableBody,
            theme: 'grid',
            headStyles: { fillColor: [0, 135, 81] },
            styles: { fontSize: 8 }
        });

        const pageCount = (doc as any).internal.getNumberOfPages();
        for(let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(150);
            doc.text(`Protocol: National Academic Ledger v4.1 • Confidential Government Document • Page ${i} of ${pageCount}`, 105, 285, { align: 'center' });
        }

        doc.save(`EDMP_Report_${levelName?.replace(/\s+/g, '_')}.pdf`);
        setIsExportMenuOpen(false);
    };

    return (
        <div className="space-y-8 pb-12 max-w-7xl mx-auto">
            {activeStudent && <StudentDossierModal student={activeStudent} onClose={() => setActiveStudent(null)} />}

            {/* Path Breadcrumbs & Actions */}
            <div className="flex flex-col md:flex-row justify-between items-center bg-white px-8 py-4 rounded-2xl shadow-lg border border-gray-100 gap-4">
                <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] overflow-x-auto flex-1">
                    <button onClick={() => setSelection({})} className={`${!selection.zone ? 'text-brand-green' : 'text-gray-400 hover:text-brand-green'} transition-colors`}>National</button>
                    {selection.zone && (
                        <>
                            <span className="text-gray-200">/</span>
                            <button onClick={() => setSelection({ zone: selection.zone })} className={`${selection.zone && !selection.state ? 'text-brand-green' : 'text-gray-400 hover:text-brand-green'}`}>{selection.zone}</button>
                        </>
                    )}
                    {selection.state && (
                        <>
                            <span className="text-gray-200">/</span>
                            <button onClick={() => setSelection({ zone: selection.zone, state: selection.state })} className={`${selection.state && !selection.lga ? 'text-brand-green' : 'text-gray-400 hover:text-brand-green'}`}>{selection.state}</button>
                        </>
                    )}
                    {selection.lga && (
                        <>
                            <span className="text-gray-200">/</span>
                            <button onClick={() => setSelection({ ...selection, schoolId: undefined })} className={`${selection.lga && !selection.schoolId ? 'text-brand-green' : 'text-gray-400 hover:text-brand-green'}`}>{selection.lga}</button>
                        </>
                    )}
                    {selection.schoolId && (
                        <>
                            <span className="text-gray-200">/</span>
                            <span className="text-brand-green">{filteredSchools[0]?.name}</span>
                        </>
                    )}
                </div>

                <div className="relative" ref={exportRef}>
                    <button 
                        onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
                        className="flex items-center bg-brand-dark-green text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-green transition-all shadow-md group"
                    >
                        <ExportIcon className="w-4 h-4 mr-2" />
                        Export National Intelligence
                        <ChevronDownIcon className={`w-3 h-3 ml-2 transition-transform ${isExportMenuOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {isExportMenuOpen && (
                        <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl z-[50] ring-1 ring-black ring-opacity-5 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="p-2 space-y-1">
                                <button onClick={handleDownloadPDF} className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest text-gray-600 hover:bg-brand-green/5 hover:text-brand-green rounded-xl transition-all flex items-center group">
                                    <div className="p-1.5 bg-red-50 text-red-600 rounded-lg mr-3 group-hover:bg-red-600 group-hover:text-white transition-colors">
                                        <PDFIcon className="w-4 h-4" />
                                    </div>
                                    Federal PDF Protocol
                                </button>
                                <button onClick={handleDownloadCSV} className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest text-gray-600 hover:bg-brand-green/5 hover:text-brand-green rounded-xl transition-all flex items-center group">
                                    <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg mr-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        <CSVIcon className="w-4 h-4" />
                                    </div>
                                    Raw Dataset (CSV)
                                </button>
                                <button onClick={handleDownloadJSON} className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest text-gray-600 hover:bg-brand-green/5 hover:text-brand-green rounded-xl transition-all flex items-center group">
                                    <div className="p-1.5 bg-purple-50 text-purple-600 rounded-lg mr-3 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                        <CodeIcon className="w-4 h-4" />
                                    </div>
                                    JSON Data Package
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Top Level Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <SummaryCard title="Enrollment" value={analyticsSummary.totalStudents.toLocaleString()} icon={<UsersIcon />} />
                <SummaryCard title="Workforce" value={analyticsSummary.totalTeachers.toLocaleString()} icon={<TeacherIcon />} />
                <SummaryCard title="S-T Ratio" value={`${analyticsSummary.str}:1`} icon={<RatioIcon />} alert={analyticsSummary.str > 40} />
                <SummaryCard title="Infra Health" value={`${analyticsSummary.avgHealth}%`} icon={<HealthIcon />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Visual Intelligence */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
                        <h3 className="text-lg font-black text-brand-dark-green uppercase tracking-tight mb-8">
                            {currentLevel === 'national' && 'Zonal Distribution Matrix'}
                            {currentLevel === 'zone' && `State Distribution: ${selection.zone}`}
                            {currentLevel === 'state' && `Institutional Mapping: ${selection.state}`}
                            {currentLevel === 'lga' && `LGA Local Cluster: ${selection.lga}`}
                            {currentLevel === 'school' && `School Identity: ${filteredSchools[0]?.name}`}
                        </h3>
                        
                        {currentLevel !== 'school' ? (
                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData} onClick={(data: any) => {
                                        if (!data || !data.activePayload) return;
                                        const payload = data.activePayload[0].payload;
                                        if (currentLevel === 'national') setSelection({ zone: payload.id });
                                        else if (currentLevel === 'zone') setSelection({ ...selection, state: payload.id });
                                        else if (currentLevel === 'state') setSelection({ ...selection, lga: payload.id });
                                    }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="name" fontSize={9} font-black="true" />
                                        <YAxis fontSize={9} font-bold="true" />
                                        <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                                        <Bar dataKey="students" name="Students" fill="#008751" radius={[4, 4, 0, 0]} barSize={20} />
                                        <Bar dataKey="teachers" name="Teachers" fill="#FFBB28" radius={[4, 4, 0, 0]} barSize={20} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        ) : (
                            <div className="space-y-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b pb-2">Infrastructure Audit Snapshot</p>
                                        <div className="space-y-3">
                                            <InfraProgress label="Classroom Capacity" value={filteredSchools[0]?.infrastructure.classrooms.functional} total={filteredSchools[0]?.infrastructure.classrooms.total} />
                                            <InfraProgress label="Water Source" status={filteredSchools[0]?.infrastructure.waterSource} />
                                            <InfraProgress label="Power Grid" status={filteredSchools[0]?.infrastructure.electricity} />
                                            <InfraProgress label="Sanitation" value={filteredSchools[0]?.infrastructure.toilets.total} type={filteredSchools[0]?.infrastructure.toilets.type} />
                                        </div>
                                    </div>
                                    <div className="bg-brand-green/5 p-6 rounded-3xl border border-brand-green/10 flex flex-col items-center justify-center text-center">
                                        <div className="text-5xl font-black text-brand-green mb-2">{filteredSchools[0]?.infrastructure.conditionScore}%</div>
                                        <p className="text-[10px] font-black text-brand-dark-green uppercase tracking-widest">Sovereign Asset Integrity Score</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Drill-down List */}
                    <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
                        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                            <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest">
                                {currentLevel === 'national' && 'Select Geopolitical Zone'}
                                {currentLevel === 'zone' && 'Select State Registry'}
                                {currentLevel === 'state' && 'Select LGA Registry'}
                                {currentLevel === 'lga' && 'School Distribution'}
                                {currentLevel === 'school' && 'Student Enrollment Register'}
                            </h4>
                            <div className="text-[10px] font-bold text-brand-green bg-brand-green/10 px-3 py-1 rounded-full uppercase">
                                {currentLevel === 'school' ? `${filteredStudents.length} Verified Records` : 'Deep Search Enabled'}
                            </div>
                        </div>
                        
                        <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                            {currentLevel === 'school' ? (
                                <table className="min-w-full divide-y divide-gray-50">
                                    <thead className="bg-gray-50/50">
                                        <tr>
                                            <th className="px-8 py-4 text-left text-[9px] font-black text-gray-400 uppercase tracking-widest">Full Name</th>
                                            <th className="px-8 py-4 text-left text-[9px] font-black text-gray-400 uppercase tracking-widest">ID (PEID)</th>
                                            <th className="px-8 py-4 text-left text-[9px] font-black text-gray-400 uppercase tracking-widest">Attendance</th>
                                            <th className="px-8 py-4 text-left text-[9px] font-black text-gray-400 uppercase tracking-widest">Performance</th>
                                            <th className="px-8 py-4 text-right text-[9px] font-black text-gray-400 uppercase tracking-widest">Profile</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {filteredStudents.map(student => (
                                            <tr key={student.id} className="hover:bg-brand-green/[0.02] transition-colors group">
                                                <td className="px-8 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <img className="h-8 w-8 rounded-lg object-cover mr-3 shadow-sm border border-gray-100" src={student.photoUrl} alt="" />
                                                        <span className="text-xs font-bold text-gray-700 group-hover:text-brand-green transition-colors">{student.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-4 text-[10px] font-mono font-bold text-gray-400">{student.peid}</td>
                                                <td className="px-8 py-4">
                                                    <div className="flex items-center">
                                                        <div className="w-12 h-1.5 bg-gray-100 rounded-full mr-2">
                                                            <div className={`h-full rounded-full ${student.attendance > 85 ? 'bg-brand-green' : 'bg-yellow-400'}`} style={{ width: `${student.attendance}%` }} />
                                                        </div>
                                                        <span className="text-[10px] font-black text-gray-500">{student.attendance}%</span>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-4 text-xs font-black text-brand-dark-green">{student.performance}%</td>
                                                <td className="px-8 py-4 text-right">
                                                    <button onClick={() => setActiveStudent(student)} className="text-[10px] font-black text-brand-green uppercase tracking-widest hover:underline decoration-2 underline-offset-4">View Dossier</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-100">
                                    {chartData.map(item => (
                                        <button 
                                            key={item.id} 
                                            onClick={() => {
                                                if (currentLevel === 'national') setSelection({ zone: item.id });
                                                else if (currentLevel === 'zone') setSelection({ ...selection, state: item.id });
                                                else if (currentLevel === 'state') setSelection({ ...selection, lga: item.id });
                                                else if (currentLevel === 'lga') setSelection({ ...selection, schoolId: item.id });
                                            }}
                                            className="bg-white p-6 flex justify-between items-center hover:bg-gray-50 transition-all text-left group"
                                        >
                                            <div>
                                                <p className="text-xs font-black text-brand-dark-green uppercase tracking-tight group-hover:text-brand-green transition-colors">{item.name}</p>
                                                <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">{item.students.toLocaleString()} Students • {item.teachers.toLocaleString()} Teachers</p>
                                            </div>
                                            <ChevronRightIcon className="w-4 h-4 text-gray-300 group-hover:text-brand-green transform group-hover:translate-x-1 transition-all" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Side Intelligence Panel */}
                <div className="space-y-8">
                    <div className="bg-brand-dark-green p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-brand-green/20 rounded-full blur-3xl group-hover:bg-brand-green/30 transition-all duration-700" />
                        <h4 className="text-[10px] font-black text-brand-green uppercase tracking-[0.3em] mb-4">Regional Policy directive</h4>
                        <p className="text-sm font-medium leading-relaxed opacity-80 mb-6">
                            {analyticsSummary.str > 45 
                                ? "CRITICAL: Student-Teacher ratio exceeds national capacity benchmarks. Deployment of additional NCE-certified personnel is mandated."
                                : "STATUS: Workforce distribution is currently within the acceptable 40:1 national variance. Maintenance of infrastructure assets is the primary directive."
                            }
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Risk Monitoring (EWS)</h4>
                        <div className="space-y-6">
                             <RiskFactor label="Dropout Propensity" value="12.4%" level="medium" />
                             <RiskFactor label="Asset Depreciation" value="Low" level="low" />
                             <RiskFactor label="Staff Attrition" value="High" level="high" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Sub-components
const SummaryCard = ({ title, value, icon, alert }: { title: string; value: string; icon: React.ReactNode; alert?: boolean }) => (
    <div className={`p-6 rounded-[2rem] border-2 transition-all flex items-center space-x-4 ${alert ? 'bg-red-50 border-red-100 shadow-lg scale-105' : 'bg-white border-gray-50 shadow-md hover:shadow-xl'}`}>
        <div className={`p-3 rounded-2xl ${alert ? 'bg-red-600 text-white' : 'bg-brand-green/10 text-brand-green'}`}>
            {icon}
        </div>
        <div>
            <p className="text-[8px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">{title}</p>
            <p className={`text-xl font-black ${alert ? 'text-red-600' : 'text-brand-dark-green'} tracking-tighter`}>{value}</p>
        </div>
    </div>
);

const InfraProgress = ({ label, value, total, status, type }: { label: string; value?: number; total?: number; status?: string; type?: string }) => (
    <div className="space-y-1">
        <div className="flex justify-between items-center">
            <span className="text-[8px] font-black text-gray-400 uppercase">{label}</span>
            <span className="text-[9px] font-black text-brand-dark-green">{status || type || `${value}/${total}`}</span>
        </div>
        {value !== undefined && total !== undefined && (
            <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-brand-green" style={{ width: `${(value / total) * 100}%` }} />
            </div>
        )}
    </div>
);

const RiskFactor = ({ label, value, level }: { label: string; value: string; level: 'low' | 'medium' | 'high' }) => (
    <div className="flex justify-between items-center border-b border-gray-50 pb-3">
        <span className="text-[10px] font-bold text-gray-500 uppercase">{label}</span>
        <div className="flex items-center space-x-2">
            <span className={`w-1.5 h-1.5 rounded-full ${level === 'low' ? 'bg-brand-green' : level === 'medium' ? 'bg-yellow-400' : 'bg-red-600'}`} />
            <span className="text-[10px] font-black text-brand-dark-green">{value}</span>
        </div>
    </div>
);

const StudentDossierModal: React.FC<{ student: Student; onClose: () => void }> = ({ student, onClose }) => (
    <div className="fixed inset-0 bg-brand-black/90 backdrop-blur-xl z-[100] flex justify-center items-center p-4 animate-in fade-in duration-300">
        <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden border border-white/20 transform animate-in zoom-in-95">
            <div className="bg-brand-dark-green p-10 text-white flex justify-between items-start">
                <div className="flex items-center">
                    <div className="relative mr-8">
                        <img src={student.photoUrl} className="w-24 h-24 rounded-3xl object-cover border-4 border-white shadow-2xl" />
                        <div className="absolute -bottom-2 -right-2 bg-brand-green text-white p-1.5 rounded-xl border-2 border-white">
                            <SecurityIcon className="w-4 h-4" />
                        </div>
                    </div>
                    <div>
                        <div className="bg-brand-green/20 text-brand-green px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest inline-block mb-2 border border-brand-green/20">Verified Identity</div>
                        <h2 className="text-3xl font-black tracking-tight">{student.name}</h2>
                        <p className="text-brand-green font-mono font-bold text-xs tracking-widest mt-1">{student.peid}</p>
                    </div>
                </div>
                <button onClick={onClose} className="text-white/20 hover:text-white transition-colors p-2"><XIcon className="w-6 h-6" /></button>
            </div>
            <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                    <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b pb-2">Academic Vitals</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                            <p className="text-[8px] font-black text-gray-400 uppercase mb-1">Attendance</p>
                            <p className="text-xl font-black text-brand-green">{student.attendance}%</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                            <p className="text-[8px] font-black text-gray-400 uppercase mb-1">Performance</p>
                            <p className="text-xl font-black text-brand-dark-green">{student.performance}%</p>
                        </div>
                    </div>
                </div>
                <div className="space-y-6">
                    <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b pb-2">Institutional Mapping</h3>
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                        <p className="text-sm font-bold text-gray-700">{student.school}</p>
                        <p className="text-[10px] font-black text-brand-green uppercase mt-1">{student.class}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// Icons
const UsersIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const TeacherIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const RatioIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const HealthIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m5-4h1m-1 4h1m-1-4h1m-1-4h1m-1-4h1m-1-4h1m-1-4h1m-1-4h1m-1-4h1m-1-4h1m-1-4h1" /></svg>;
const ChevronRightIcon = ({ className }: { className?: string }) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>;
const SecurityIcon = ({ className }: { className?: string }) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
const XIcon = ({ className }: { className?: string }) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
const ChevronDownIcon = ({ className }: { className?: string }) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>;
const ExportIcon = ({ className }: { className?: string }) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4 4m4-4v12" /></svg>;
const PDFIcon = ({ className }: { className?: string }) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>;
const CSVIcon = ({ className }: { className?: string }) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const CodeIcon = ({ className }: { className?: string }) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>;

export default Reports;