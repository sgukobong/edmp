import React, { useState, useRef } from 'react';
import type { BulkUploadType, BulkUploadRow, BulkUploadJob } from '../types';

const TEMPLATES: Record<BulkUploadType, { headers: string[]; example: string[] }> = {
    Schools: {
        headers: ['Name', 'State', 'LGA', 'Zone', 'Total_Students', 'Total_Teachers'],
        example: ['GSS Abuja Central', 'FCT Abuja', 'AMAC', 'North Central', '1200', '45']
    },
    Teachers: {
        headers: ['FirstName', 'Surname', 'Gender', 'School_Name', 'State', 'Qualifications', 'Years_Service'],
        example: ['Chidi', 'Okonkwo', 'Male', 'GSS Wuse', 'FCT Abuja', 'B.Ed, TRCN', '12']
    },
    Students: {
        headers: ['FirstName', 'Surname', 'DOB', 'Gender', 'School_Name', 'Class', 'GuardianName'],
        example: ['Amina', 'Yusuf', '2010-05-15', 'Female', 'GSS Garki', 'JSS 2', 'Yusuf Bello']
    },
    Infrastructure: {
        headers: ['School_Name', 'Classrooms_Total', 'Classrooms_Functional', 'Water_Source', 'Power_Grid', 'Score'],
        example: ['Barewa College', '40', '35', 'Borehole', 'Solar', '85']
    }
};

const BulkUpload: React.FC<{ onUploadSuccess: (job: BulkUploadJob) => void }> = ({ onUploadSuccess }) => {
    const [step, setStep] = useState(1);
    const [uploadType, setUploadType] = useState<BulkUploadType>('Schools');
    const [file, setFile] = useState<File | null>(null);
    const [previewData, setPreviewData] = useState<BulkUploadRow[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const downloadTemplate = () => {
        const template = TEMPLATES[uploadType];
        const csvContent = [
            template.headers.join(','),
            template.example.join(',')
        ].join('\n');
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `EDMP_Template_${uploadType}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(e.type === "dragenter" || e.type === "dragover");
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) handleFile(e.target.files[0]);
    };

    const handleFile = (selectedFile: File) => {
        setFile(selectedFile);
        setIsProcessing(true);
        // Simulate high-integrity verification protocol
        setTimeout(() => {
            const mockRows: BulkUploadRow[] = [
                { data: { name: 'GSS Kaduna', state: 'Kaduna', zone: 'North West' }, valid: true, errors: [] },
                { data: { name: 'Invalid Inst.', state: 'NullState', zone: 'South' }, valid: false, errors: ['Geopolitical mismatch: State not found in registry.'] },
                { data: { name: 'Lagos Model', state: 'Lagos', zone: 'South West' }, valid: true, errors: [] },
                { data: { name: 'Enugu Academy', state: 'Enugu', zone: 'South East' }, valid: true, errors: [] },
            ];
            setPreviewData(mockRows);
            setIsProcessing(false);
            setStep(3);
        }, 1200);
    };

    const handleSubmit = () => {
        if (!file) return;
        setIsProcessing(true);
        setTimeout(() => {
            const job: BulkUploadJob = {
                id: `JOB_${Date.now()}`,
                timestamp: new Date().toLocaleString(),
                type: uploadType,
                fileName: file.name,
                totalRows: previewData.length,
                validRows: previewData.filter(r => r.valid).length,
                status: 'completed',
                admin: 'Federal Admin',
            };
            onUploadSuccess(job);
            setIsProcessing(false);
            setFile(null);
            setPreviewData([]);
            setStep(1);
        }, 1500);
    };

    return (
        <div className="max-w-6xl mx-auto pb-20 animate-in fade-in duration-500">
            <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden">
                {/* Protocol Header */}
                <div className="bg-brand-dark-green p-10 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-brand-green/20 rounded-full blur-3xl" />
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div>
                            <div className="flex items-center space-x-3 mb-2">
                                <div className="p-2 bg-brand-green rounded-lg shadow-lg">
                                    <IngestIcon className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="text-3xl font-black tracking-tighter uppercase font-mono">National Data Ingestion Terminal</h2>
                            </div>
                            <p className="text-brand-green font-bold text-[10px] uppercase tracking-[0.3em] opacity-80">Sovereign Data Import Protocol • AES-256 Verified</p>
                        </div>
                        <div className="flex space-x-3 bg-black/20 p-2 rounded-2xl backdrop-blur-md border border-white/5">
                            {[1, 2, 3].map(i => (
                                <div key={i} className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl transition-all ${step === i ? 'bg-brand-green text-white' : 'text-white/40'}`}>
                                    <span className="text-[10px] font-black">{i}</span>
                                    <span className={`text-[8px] font-black uppercase tracking-widest hidden md:block ${step === i ? 'opacity-100' : 'opacity-40'}`}>
                                        {i === 1 ? 'Category' : i === 2 ? 'Ingestion' : 'Validation'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-12">
                    {step === 1 && (
                        <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-500">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                                <div className="space-y-8">
                                    <div className="flex items-center space-x-3 border-b border-gray-100 pb-4">
                                        <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
                                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.3em]">Sector 01: Resource Selection</h3>
                                    </div>
                                    <p className="text-gray-500 text-sm font-medium leading-relaxed">Select the targeted data sector for mass enrollment. Each sector requires a specific cryptographic template structure for successful ingestion.</p>
                                    
                                    <div className="grid grid-cols-2 gap-4">
                                        {(['Schools', 'Teachers', 'Students', 'Infrastructure'] as BulkUploadType[]).map(t => (
                                            <button 
                                                key={t}
                                                onClick={() => setUploadType(t)}
                                                className={`p-6 rounded-[2rem] border-2 transition-all text-left group ${uploadType === t ? 'border-brand-green bg-brand-green/5 shadow-xl scale-[1.02]' : 'border-gray-50 bg-white hover:border-gray-200'}`}
                                            >
                                                <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center transition-colors ${uploadType === t ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-400'}`}>
                                                    {t === 'Schools' && <SchoolIcon className="w-5 h-5" />}
                                                    {t === 'Teachers' && <TeacherIcon className="w-5 h-5" />}
                                                    {t === 'Students' && <StudentIcon className="w-5 h-5" />}
                                                    {t === 'Infrastructure' && <InfraIcon className="w-5 h-5" />}
                                                </div>
                                                <h4 className={`text-xs font-black uppercase tracking-widest ${uploadType === t ? 'text-brand-dark-green' : 'text-gray-400'}`}>{t} Sector</h4>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-gray-50 rounded-[3rem] p-10 border border-gray-100 shadow-inner relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform"><TemplateIcon className="w-32 h-32 text-brand-dark-green" /></div>
                                    <h3 className="text-[10px] font-black text-brand-green uppercase tracking-[0.4em] mb-4">Template Acquisition</h3>
                                    <h4 className="text-2xl font-black text-brand-dark-green tracking-tight mb-6">Standardized {uploadType} Ledger</h4>
                                    <div className="bg-white p-6 rounded-2xl border border-gray-200 mb-8 shadow-sm">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Required Protocol Headers</p>
                                        <div className="flex flex-wrap gap-2">
                                            {TEMPLATES[uploadType].headers.map(h => (
                                                <span key={h} className="bg-gray-50 px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold text-brand-green border border-gray-100">{h}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <button 
                                        onClick={downloadTemplate}
                                        className="w-full bg-brand-dark-green text-white px-8 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-black transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center border-b-4 border-brand-green"
                                    >
                                        <DownloadIcon className="w-4 h-4 mr-3" />
                                        Download Official CSV Example
                                    </button>
                                    <p className="mt-6 text-[9px] text-gray-400 font-medium text-center uppercase tracking-widest leading-relaxed">Ensure all fields follow the exact nomenclature defined in the National Data Dictionary.</p>
                                </div>
                            </div>

                            <div className="flex justify-end pt-8">
                                <button 
                                    onClick={() => setStep(2)}
                                    className="bg-brand-green text-white px-12 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-brand-dark-green transition-all transform hover:-translate-y-1"
                                >
                                    Proceed to Ingestion Stage →
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-12 animate-in slide-in-from-right-4 duration-500">
                            <div className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-6">
                                <div className="p-4 bg-brand-green/10 rounded-full"><UploadCloudIcon className="w-12 h-12 text-brand-green" /></div>
                                <div>
                                    <h3 className="text-3xl font-black text-brand-dark-green uppercase tracking-tight">Sector Data Ingestion</h3>
                                    <p className="text-gray-400 font-medium mt-2 tracking-wide uppercase text-[10px]">Awaiting {uploadType} Dataset Transmission</p>
                                </div>
                            </div>

                            <div 
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                                className={`
                                    max-w-4xl mx-auto border-4 border-dashed rounded-[3.5rem] p-24 text-center transition-all cursor-pointer relative overflow-hidden group
                                    ${dragActive ? 'border-brand-green bg-brand-green/5 shadow-2xl' : 'border-gray-100 bg-gray-50/50 hover:border-brand-green/30 hover:bg-brand-green/[0.02]'}
                                `}
                            >
                                {isProcessing ? (
                                    <div className="flex flex-col items-center space-y-8 animate-pulse">
                                        <div className="w-20 h-20 border-4 border-brand-green border-t-transparent rounded-full animate-spin shadow-lg" />
                                        <div>
                                            <p className="text-sm font-black text-brand-dark-green uppercase tracking-[0.3em]">Analyzing Cipher-Packet...</p>
                                            <p className="text-xs text-gray-400 mt-2 font-medium">Validating checksums against National Hierarchy v4.1</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        <div className="mx-auto w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-gray-100">
                                            <CSVIcon className="w-10 h-10 text-brand-green" />
                                        </div>
                                        <div>
                                            <p className="text-xl font-black text-brand-dark-green tracking-tight uppercase">Transmit Dataset File</p>
                                            <p className="text-xs text-gray-400 mt-2 font-bold uppercase tracking-widest">Drop CSV/XLSX or Select Manual Ingestion</p>
                                        </div>
                                    </div>
                                )}
                                <input ref={fileInputRef} type="file" className="hidden" accept=".csv,.xlsx,.xls,.json" onChange={handleFileChange} />
                            </div>

                            <div className="flex justify-between items-center max-w-4xl mx-auto border-t pt-10">
                                <button onClick={() => setStep(1)} className="px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest text-gray-400 hover:text-brand-dark-green transition-all">← Sector Realignment</button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-10 animate-in slide-in-from-right-4 duration-500">
                            <div className="flex flex-col md:flex-row justify-between items-end gap-6 bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 shadow-inner">
                                <div>
                                    <h3 className="text-[10px] font-black text-brand-green uppercase tracking-[0.4em] mb-2">Ingestion Analytics</h3>
                                    <h4 className="text-2xl font-black text-brand-dark-green tracking-tight uppercase">{file?.name} • Analysis Complete</h4>
                                </div>
                                <div className="flex space-x-6">
                                    <StatBadge label="Total Segments" value={previewData.length} />
                                    <StatBadge label="Verified (Valid)" value={previewData.filter(r => r.valid).length} success />
                                    <StatBadge label="Discrepancies" value={previewData.filter(r => !r.valid).length} error />
                                </div>
                            </div>

                            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-100">
                                        <thead className="bg-gray-50/50">
                                            <tr>
                                                <th className="px-8 py-5 text-left text-[9px] font-black text-gray-400 uppercase tracking-widest">Integrity</th>
                                                <th className="px-8 py-5 text-left text-[9px] font-black text-gray-400 uppercase tracking-widest">Entity Signature</th>
                                                <th className="px-8 py-5 text-left text-[9px] font-black text-gray-400 uppercase tracking-widest">State Command</th>
                                                <th className="px-8 py-5 text-left text-[9px] font-black text-gray-400 uppercase tracking-widest">Discrepancy Log</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {previewData.map((row, idx) => (
                                                <tr key={idx} className={row.valid ? 'hover:bg-brand-green/[0.02]' : 'bg-red-50/50'}>
                                                    <td className="px-8 py-5 whitespace-nowrap">
                                                        {row.valid ? (
                                                            <div className="flex items-center text-brand-green space-x-2">
                                                                <CheckIcon className="w-4 h-4" />
                                                                <span className="text-[8px] font-black uppercase tracking-widest">Verified</span>
                                                            </div>
                                                        ) : (
                                                            <div className="flex items-center text-red-500 space-x-2">
                                                                <WarningIcon className="w-4 h-4" />
                                                                <span className="text-[8px] font-black uppercase tracking-widest underline decoration-2 decoration-red-200">Defect</span>
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-8 py-5 text-xs font-black text-brand-dark-green uppercase tracking-tight">{row.data.name || 'N/A'}</td>
                                                    <td className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">{row.data.state || 'N/A'}</td>
                                                    <td className="px-8 py-5 text-[9px] text-red-600 font-bold italic max-w-xs">{row.errors.join(' | ')}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-10 border-t border-gray-50">
                                <button onClick={() => {setFile(null); setStep(2);}} className="px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest text-gray-400 hover:text-brand-dark-green transition-all">Clear Packet & Re-transmit</button>
                                <div className="flex space-x-4">
                                    <button onClick={handleSubmit} className="bg-brand-dark-green text-white px-12 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-black transition-all transform active:scale-95 border-b-4 border-brand-green">
                                        Commit {previewData.filter(r => r.valid).length} Verified Records
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const StatBadge = ({ label, value, success, error }: { label: string; value: number; success?: boolean; error?: boolean }) => (
    <div className={`px-6 py-4 rounded-2xl border flex flex-col items-center justify-center text-center transition-all ${success ? 'bg-green-50 border-green-100 text-brand-green' : error ? 'bg-red-50 border-red-100 text-red-600' : 'bg-white border-gray-200 text-gray-500'}`}>
        <p className="text-[8px] font-black uppercase tracking-widest mb-1 opacity-60">{label}</p>
        <p className="text-xl font-black tracking-tighter">{value}</p>
    </div>
);

// Icons
const IngestIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>;
const SchoolIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1" /></svg>;
const TeacherIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const StudentIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>;
const InfraIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1" /></svg>;
const DownloadIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
const UploadCloudIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>;
const TemplateIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>;
const CSVIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const CheckIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>;
const WarningIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;

export default BulkUpload;