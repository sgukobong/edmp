import React, { useState, useEffect, useMemo } from 'react';
import { MOCK_SCHOOLS, MOCK_LOCATION_DATA } from '../constants';
import type { InfrastructureAudit, School, InspectionType } from '../types';

const InfrastructureRegistry: React.FC = () => {
    const [step, setStep] = useState(0); 
    const [missionMetadata, setMissionMetadata] = useState({
        zoneId: '',
        stateId: '',
        lgaId: '',
        schoolId: '',
        inspectorName: '',
        inspectionType: 'Routine' as InspectionType,
        missionRef: `AUD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`
    });

    const [audit, setAudit] = useState<InfrastructureAudit | null>(null);

    const zones = MOCK_LOCATION_DATA;
    const states = useMemo(() => zones.find(z => z.id === missionMetadata.zoneId)?.states || [], [missionMetadata.zoneId]);
    const lgas = useMemo(() => states.find(s => s.id === missionMetadata.stateId)?.lgas || [], [missionMetadata.stateId]);
    const filteredSchools = useMemo(() => {
        return MOCK_SCHOOLS.filter(s => 
            (!missionMetadata.zoneId || s.zoneId === missionMetadata.zoneId) &&
            (!missionMetadata.stateId || s.stateId === missionMetadata.stateId) &&
            (!missionMetadata.lgaId || s.lgaId === missionMetadata.lgaId)
        );
    }, [missionMetadata.zoneId, missionMetadata.stateId, missionMetadata.lgaId]);

    const handleInitializeMission = () => {
        if (!missionMetadata.schoolId || !missionMetadata.inspectorName) {
            alert("Security Gate Violation: Target School and Inspector ID must be established.");
            return;
        }
        const school = MOCK_SCHOOLS.find(s => s.id === missionMetadata.schoolId);
        if (school) {
            setAudit({
                ...school.infrastructure,
                missionRef: missionMetadata.missionRef,
                inspectorName: missionMetadata.inspectorName,
                inspectionType: missionMetadata.inspectionType,
                lastInspection: new Date().toISOString().split('T')[0]
            });
            setStep(1);
        }
    };

    const calculateScore = (currentAudit: InfrastructureAudit) => {
        const structuralBase = (currentAudit.structural.roofIntegrity === 'Intact' ? 10 : currentAudit.structural.roofIntegrity === 'Leaking' ? 5 : 0) +
                               (currentAudit.structural.wallCondition === 'Sound' ? 10 : currentAudit.structural.wallCondition === 'Cracked' ? 5 : 0);
        
        const classroomHealth = (currentAudit.classrooms.functional / (currentAudit.classrooms.total || 1)) * 20;
        const washHealth = (currentAudit.toilets.functional / (currentAudit.toilets.total || 1)) * 15;
        const utilitiesHealth = ((currentAudit.waterSource !== 'None' ? 0.5 : 0) + (currentAudit.electricity !== 'None' ? 0.5 : 0)) * 10;
        const assetsHealth = ((currentAudit.libraries > 0 ? 0.2 : 0) + (currentAudit.laboratories > 0 ? 0.4 : 0) + (currentAudit.ictLabs > 0 ? 0.4 : 0)) * 15;
        const securityHealth = ((currentAudit.perimeterFencing ? 0.5 : 0) + (currentAudit.playground ? 0.5 : 0)) * 10;
        const accessHealth = (currentAudit.specialNeedsAccess ? 1 : 0) * 10;

        return Math.round(structuralBase + classroomHealth + washHealth + utilitiesHealth + assetsHealth + securityHealth + accessHealth);
    };

    const updateAudit = (updates: Partial<InfrastructureAudit>) => {
        if (!audit) return;
        const newAudit = { ...audit, ...updates };
        setAudit({ ...newAudit, conditionScore: calculateScore(newAudit) });
    };

    const handleFinalSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!audit) return;
        alert(`National Asset Registry Updated.\nReference: ${audit.missionRef}\nCondition Index: ${audit.conditionScore}%`);
        setStep(0);
        setAudit(null);
        setMissionMetadata({ ...missionMetadata, missionRef: `AUD-${Math.random().toString(36).substring(2, 9).toUpperCase()}` });
    };

    return (
        <div className="max-w-6xl mx-auto pb-20 animate-in fade-in duration-500">
            <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden">
                {/* Tactical HUD Header */}
                <div className="bg-brand-dark-green p-10 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-brand-green/20 rounded-full blur-3xl animate-pulse-slow" />
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                            <div className="flex items-center space-x-3 mb-2">
                                <div className="p-2 bg-brand-green rounded-lg shadow-lg">
                                    <AuditIcon className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="text-3xl font-black tracking-tighter uppercase">Infrastructure Integrity Terminal</h2>
                            </div>
                            {step > 0 ? (
                                <div className="flex items-center space-x-2 text-brand-green font-bold text-[10px] uppercase tracking-[0.2em] font-mono">
                                    <span>{missionMetadata.zoneId}</span>
                                    <span className="text-white/20">/</span>
                                    <span>{missionMetadata.stateId}</span>
                                    <span className="text-white/20">/</span>
                                    <span>{missionMetadata.lgaId}</span>
                                    <span className="ml-4 bg-brand-green/20 px-3 py-1 rounded text-brand-green">REF: {audit?.missionRef}</span>
                                </div>
                            ) : (
                                <p className="text-brand-green font-bold text-[10px] uppercase tracking-[0.3em] opacity-80">Mission Intelligence & Site Targeting</p>
                            )}
                        </div>
                        {step > 0 && (
                            <div className="flex space-x-2 bg-black/20 p-1.5 rounded-2xl backdrop-blur-md">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className={`h-2 transition-all rounded-full ${step === i ? 'w-10 bg-brand-green' : 'w-3 bg-white/10'}`} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <form onSubmit={handleFinalSubmit}>
                    {/* STAGE 0: Target Acquisition */}
                    {step === 0 && (
                        <div className="p-12 space-y-12 animate-in slide-in-from-bottom-4 duration-500">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                                <div className="lg:col-span-2 space-y-8">
                                    <div className="flex items-center space-x-3 border-b border-gray-100 pb-4">
                                        <TargetIcon className="w-5 h-5 text-brand-green" />
                                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Command Hierarchy Selection</h3>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <SelectInput 
                                            label="Geopolitical Zone" 
                                            value={missionMetadata.zoneId} 
                                            options={zones.map(z => ({ value: z.id, label: z.name }))}
                                            onChange={v => setMissionMetadata({...missionMetadata, zoneId: v, stateId: '', lgaId: '', schoolId: ''})} 
                                        />
                                        <SelectInput 
                                            label="State Command" 
                                            value={missionMetadata.stateId} 
                                            disabled={!missionMetadata.zoneId}
                                            options={states.map(s => ({ value: s.id, label: s.name }))}
                                            onChange={v => setMissionMetadata({...missionMetadata, stateId: v, lgaId: '', schoolId: ''})} 
                                        />
                                        <SelectInput 
                                            label="Local Government Authority (LGA)" 
                                            value={missionMetadata.lgaId} 
                                            disabled={!missionMetadata.stateId}
                                            options={lgas.map(l => ({ value: l.id, label: l.name }))}
                                            onChange={v => setMissionMetadata({...missionMetadata, lgaId: v, schoolId: ''})} 
                                        />
                                        <SelectInput 
                                            label="Target Institution" 
                                            value={missionMetadata.schoolId} 
                                            disabled={!missionMetadata.lgaId}
                                            options={filteredSchools.map(s => ({ value: s.id, label: s.name }))}
                                            onChange={v => setMissionMetadata({...missionMetadata, schoolId: v})} 
                                        />
                                    </div>
                                </div>

                                <div className="bg-gray-50 rounded-[2.5rem] p-8 border border-gray-100 shadow-inner space-y-8">
                                    <div className="flex items-center space-x-3 border-b border-gray-200 pb-4">
                                        <BadgeIcon className="w-5 h-5 text-brand-green" />
                                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Personnel & Directive</h3>
                                    </div>
                                    <div className="space-y-6">
                                        <TextInput 
                                            label="Lead Inspector Identity" 
                                            placeholder="Enter Official Name..."
                                            value={missionMetadata.inspectorName}
                                            onChange={v => setMissionMetadata({...missionMetadata, inspectorName: v})}
                                        />
                                        <SelectInput 
                                            label="Mission Classification" 
                                            value={missionMetadata.inspectionType} 
                                            options={[
                                                {value: 'Routine', label: 'Routine Field Audit'},
                                                {value: 'Surprise', label: 'Surprise Inspection'},
                                                {value: 'Emergency', label: 'Emergency Damage Audit'},
                                                {value: 'Infrastructure-Focus', label: 'Special Infrastructure Drive'}
                                            ]}
                                            onChange={v => setMissionMetadata({...missionMetadata, inspectionType: v as InspectionType})} 
                                        />
                                        <div className="pt-4">
                                            <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1 ml-1">Mission Ref ID</p>
                                            <div className="bg-brand-dark-green text-brand-green border border-brand-green/20 px-5 py-3 rounded-xl font-mono text-sm font-black shadow-sm">{missionMetadata.missionRef}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-center pt-8">
                                <button 
                                    type="button" 
                                    onClick={handleInitializeMission}
                                    className="bg-brand-green text-white px-20 py-6 rounded-3xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:bg-brand-dark-green transition-all transform hover:-translate-y-1 active:scale-95 border-b-8 border-black/10"
                                >
                                    Begin Physical Site Audit
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STAGE 1: Sector Alpha - Structural & Core Learning */}
                    {step === 1 && audit && (
                        <div className="p-12 space-y-12 animate-in slide-in-from-right-4 duration-500">
                            <SOPInstruction 
                                title="Sector Alpha SOP: Learning Environment"
                                instruction="Conduct physical inspection of all learning blocks. Evaluate roofing for leaks, structural walls for cracks exceeding 5mm, and floor integrity. Cross-reference classroom units against official school registry."
                            />
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                                <div className="space-y-8">
                                    <h4 className="text-[10px] font-black text-brand-green uppercase tracking-widest border-l-4 border-brand-green pl-3">Classroom Audit Matrix</h4>
                                    <div className="grid grid-cols-2 gap-6">
                                        <AuditInput label="Total Classroom Units" value={audit.classrooms.total} onChange={v => updateAudit({classrooms: {...audit.classrooms, total: v}})} />
                                        <AuditInput label="Functional (Operational)" value={audit.classrooms.functional} onChange={v => updateAudit({classrooms: {...audit.classrooms, functional: v}})} />
                                        <AuditInput label="Requires Minor Repair" value={audit.classrooms.needsRepair} onChange={v => updateAudit({classrooms: {...audit.classrooms, needsRepair: v}})} />
                                        <AuditInput label="Unusable / Structural Risk" value={audit.classrooms.unusable} onChange={v => updateAudit({classrooms: {...audit.classrooms, unusable: v}})} />
                                    </div>
                                </div>
                                <div className="space-y-8">
                                    <h4 className="text-[10px] font-black text-brand-green uppercase tracking-widest border-l-4 border-brand-green pl-3">Building Soundness</h4>
                                    <div className="space-y-6">
                                        <AuditSelect label="Roof Condition Profile" value={audit.structural.roofIntegrity} options={['Intact', 'Leaking', 'Dilapidated']} onChange={v => updateAudit({structural: {...audit.structural, roofIntegrity: v as any}})} />
                                        <AuditSelect label="Wall Stability Index" value={audit.structural.wallCondition} options={['Sound', 'Cracked', 'Critical']} onChange={v => updateAudit({structural: {...audit.structural, wallCondition: v as any}})} />
                                        <AuditInput label="Verified Functional Desks" value={audit.desks.functional} onChange={v => updateAudit({desks: {...audit.desks, functional: v}})} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STAGE 2: Sector Bravo - WASH & Utilities */}
                    {step === 2 && audit && (
                        <div className="p-12 space-y-12 animate-in slide-in-from-right-4 duration-500">
                            <SOPInstruction 
                                title="Sector Bravo SOP: WASH & Resource Grid"
                                instruction="Test primary water source for flow and cleanliness. Verify functionality of toilets, ensuring gender segregation is physically implemented with appropriate signage. Test electrical grid connectivity or solar inverter cycles."
                            />

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                                <div className="space-y-8">
                                    <h4 className="text-[10px] font-black text-brand-green uppercase tracking-widest border-l-4 border-brand-green pl-3">Sanitation Ledger</h4>
                                    <div className="grid grid-cols-2 gap-6">
                                        <AuditSelect label="Facility Type" value={audit.toilets.type} options={['Water-Closet', 'Pit', 'None']} onChange={v => updateAudit({toilets: {...audit.toilets, type: v as any}})} />
                                        <AuditInput label="Total Functional Units" value={audit.toilets.functional} onChange={v => updateAudit({toilets: {...audit.toilets, functional: v}})} />
                                        <AuditInput label="Male Toilets" value={audit.toilets.male} onChange={v => updateAudit({toilets: {...audit.toilets, male: v}})} />
                                        <AuditInput label="Female Toilets" value={audit.toilets.female} onChange={v => updateAudit({toilets: {...audit.toilets, female: v}})} />
                                        <div className="col-span-2">
                                            <label className="flex items-center space-x-3 p-5 bg-gray-50 rounded-2xl border border-gray-100 cursor-pointer hover:bg-white transition-all group">
                                                <input type="checkbox" checked={audit.toilets.genderSegregated} onChange={e => updateAudit({toilets: {...audit.toilets, genderSegregated: e.target.checked}})} className="w-6 h-6 rounded-lg border-gray-300 text-brand-green focus:ring-brand-green" />
                                                <span className="text-xs font-black text-gray-500 uppercase tracking-widest group-hover:text-brand-dark-green transition-colors">Physical Gender Segregation Verified</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-8">
                                    <h4 className="text-[10px] font-black text-brand-green uppercase tracking-widest border-l-4 border-brand-green pl-3">Grid Stability</h4>
                                    <div className="space-y-6">
                                        <AuditSelect label="Primary Water Source" value={audit.waterSource} options={['Borehole', 'Pipe', 'Well', 'None']} onChange={v => updateAudit({waterSource: v as any})} />
                                        <AuditSelect label="Power Supply Grid" value={audit.electricity} options={['National Grid', 'Solar', 'Generator', 'None']} onChange={v => updateAudit({electricity: v as any})} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STAGE 3: Sector Gamma - Advanced Assets & Workforce Support */}
                    {step === 3 && audit && (
                        <div className="p-12 space-y-12 animate-in slide-in-from-right-4 duration-500">
                            <SOPInstruction 
                                title="Sector Gamma SOP: Advanced Assets"
                                instruction="Audit specialized hubs. Confirm presence of functional computer workstations in ICT Labs. Verify science lab inventory for hazardous material storage and safety kits. Inspect Staff Rooms for appropriate workspace distribution."
                            />

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <AssetCard icon={<ICTIcon className="w-8 h-8 text-brand-green" />} label="Digital Literacy" title="ICT Hubs">
                                    <AuditInput label="Verified Hubs" value={audit.ictLabs} onChange={v => updateAudit({ictLabs: v})} />
                                </AssetCard>
                                <AssetCard icon={<LibraryIcon className="w-8 h-8 text-brand-green" />} label="Knowledge Repos" title="Libraries">
                                    <AuditInput label="Operational Units" value={audit.libraries} onChange={v => updateAudit({libraries: v})} />
                                </AssetCard>
                                <AssetCard icon={<LabIcon className="w-8 h-8 text-brand-green" />} label="Scientific Growth" title="Laboratories">
                                    <AuditInput label="Equipped Labs" value={audit.laboratories} onChange={v => updateAudit({laboratories: v})} />
                                </AssetCard>
                                <AssetCard icon={<ShieldIcon className="w-8 h-8 text-brand-green" />} label="Workforce Support" title="Staff Rooms">
                                    <AuditInput label="Staff Workspace" value={audit.staffRooms} onChange={v => updateAudit({staffRooms: v})} />
                                </AssetCard>
                            </div>
                        </div>
                    )}

                    {/* STAGE 4: Sector Delta - Security & Synthesis */}
                    {step === 4 && audit && (
                        <div className="p-12 space-y-12 animate-in slide-in-from-right-4 duration-500">
                            <SOPInstruction 
                                title="Sector Delta SOP: Final Boundary Check"
                                instruction="Confirm perimeter security protocols. Verify height and condition of fencing. Check playgrounds for environmental safety. Finalize GPS coordinate lock with +/- 5m accuracy before committing report."
                            />

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                <div className="space-y-10">
                                    <div className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 space-y-6 shadow-inner">
                                        <ToggleInput label="Verified Perimeter Fencing" checked={audit.perimeterFencing} onChange={v => updateAudit({perimeterFencing: v})} />
                                        <ToggleInput label="Operational Student Playground" checked={audit.playground} onChange={v => updateAudit({playground: v})} />
                                        <ToggleInput label="Special Needs (Ramp/WASH) Access" checked={audit.specialNeedsAccess} onChange={v => updateAudit({specialNeedsAccess: v})} />
                                    </div>

                                    <div className="p-8 bg-brand-dark-green rounded-[2.5rem] border border-white/10 flex items-center justify-between shadow-2xl group">
                                        <div>
                                            <h4 className="text-[10px] font-black text-brand-green uppercase tracking-widest mb-2">GPS Coordinate Lock</h4>
                                            <p className="text-xl font-black text-white font-mono uppercase tracking-tighter group-hover:text-brand-green transition-colors">9.0765° N / 7.4111° E</p>
                                        </div>
                                        <div className="p-4 bg-white/10 rounded-2xl border border-white/20"><LocationIcon className="w-8 h-8 text-brand-green" /></div>
                                    </div>
                                </div>

                                <div className="bg-brand-green/5 p-12 rounded-[4rem] border-4 border-dashed border-brand-green/10 text-center relative overflow-hidden group">
                                     <div className="relative z-10">
                                        <p className="text-[10px] font-black text-brand-dark-green uppercase tracking-[0.4em] mb-4 opacity-60">National Health Index</p>
                                        <div className="text-8xl font-black text-brand-green tracking-tighter mb-8 transition-transform group-hover:scale-110">{audit.conditionScore}%</div>
                                        <div className="h-4 bg-gray-200 rounded-full overflow-hidden mb-8 border border-white shadow-inner">
                                            <div className="h-full bg-brand-green transition-all duration-1000 shadow-[0_0_15px_rgba(0,135,81,0.5)]" style={{ width: `${audit.conditionScore}%` }} />
                                        </div>
                                        <p className="text-xs text-gray-500 font-bold leading-relaxed uppercase tracking-tight">Audit complete. Proceed to commit mission data to the Federal database.</p>
                                     </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Terminal Controls */}
                    {step > 0 && (
                        <div className="p-12 border-t border-gray-50 flex justify-between items-center bg-gray-50/30">
                            <button 
                                type="button" 
                                onClick={() => setStep(step - 1)} 
                                className="px-12 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-400 hover:text-brand-dark-green transition-all flex items-center group"
                            >
                                <span className="mr-3 group-hover:-translate-x-2 transition-transform">←</span>
                                {step === 1 ? 'Abort Audit' : `Back to Sector ${step - 1}`}
                            </button>
                            <div className="flex space-x-6">
                                {step < 4 ? (
                                    <button 
                                        type="button" 
                                        onClick={() => setStep(step + 1)} 
                                        className="bg-brand-green text-white px-16 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-brand-dark-green transition-all transform hover:-translate-y-1 active:scale-95 border-b-4 border-black/10"
                                    >
                                        Deploy to Next Sector →
                                    </button>
                                ) : (
                                    <button 
                                        type="submit" 
                                        className="bg-brand-dark-green text-white px-24 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-black transition-all transform hover:-translate-y-1 active:scale-95 border-b-8 border-brand-green"
                                    >
                                        Finalize National Asset Entry
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

// Sub-components
const SOPInstruction = ({ title, instruction }: { title: string; instruction: string }) => (
    <div className="p-8 bg-yellow-50 rounded-[2.5rem] border-l-8 border-yellow-400 shadow-sm relative overflow-hidden animate-in slide-in-from-left-4">
        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-yellow-400/10 rounded-full blur-3xl" />
        <h4 className="text-[10px] font-black text-yellow-800 uppercase tracking-[0.3em] mb-3 flex items-center">
            <ShieldCheckIcon className="w-4 h-4 mr-2" /> {title}
        </h4>
        <p className="text-sm font-medium text-yellow-900/70 leading-relaxed max-w-3xl italic">"{instruction}"</p>
    </div>
);

const SelectInput = ({ label, value, options, onChange, disabled }: { label: string; value: string; options: {value: string; label: string}[]; onChange: (v: string) => void; disabled?: boolean }) => (
    <div className="w-full">
        <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">{label}</label>
        <select 
            className="w-full bg-white border-2 border-gray-100 rounded-xl px-4 py-3 font-bold text-gray-700 outline-none focus:ring-4 focus:ring-brand-green/5 focus:border-brand-green transition-all appearance-none disabled:opacity-30 disabled:bg-gray-50 shadow-sm"
            value={value} 
            onChange={e => onChange(e.target.value)}
            disabled={disabled}
        >
            <option value="">Select Command Target...</option>
            {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
    </div>
);

const TextInput = ({ label, value, placeholder, onChange }: { label: string; value: string; placeholder: string; onChange: (v: string) => void }) => (
    <div className="w-full">
        <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">{label}</label>
        <input 
            type="text" 
            className="w-full bg-white border-2 border-gray-100 rounded-xl px-4 py-3 font-bold text-gray-700 outline-none focus:ring-4 focus:ring-brand-green/5 focus:border-brand-green transition-all shadow-sm"
            placeholder={placeholder}
            value={value} 
            onChange={e => onChange(e.target.value)}
        />
    </div>
);

const AuditInput = ({ label, value, onChange }: { label: string; value: number; onChange?: (v: number) => void }) => (
    <div>
        <label className="block text-[8px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1.5">{label}</label>
        <input 
            type="number" 
            className="w-full bg-gray-50 border-2 border-gray-50 px-5 py-3 rounded-xl font-black text-sm text-brand-dark-green outline-none focus:bg-white focus:border-brand-green/20 transition-all shadow-sm" 
            value={value} 
            onChange={e => onChange?.(parseInt(e.target.value) || 0)} 
        />
    </div>
);

const AuditSelect = ({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) => (
    <div>
        <label className="block text-[8px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1.5">{label}</label>
        <select className="w-full bg-gray-50 border-2 border-gray-50 px-5 py-3 rounded-xl font-black text-xs text-brand-dark-green outline-none focus:bg-white focus:border-brand-green/20 transition-all shadow-sm appearance-none" value={value} onChange={e => onChange(e.target.value)}>
            {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
    </div>
);

const AssetCard = ({ icon, label, title, children }: { icon: React.ReactNode; label: string; title: string; children: React.ReactNode }) => (
    <div className="p-8 bg-white border border-gray-100 rounded-[2.5rem] shadow-xl flex flex-col items-center text-center group hover:border-brand-green transition-all hover:shadow-2xl">
        <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-green/10 transition-all duration-500">
            {icon}
        </div>
        <h4 className="text-[10px] font-black uppercase tracking-widest mb-2 text-gray-400">{label}</h4>
        <h5 className="text-xl font-black text-brand-dark-green uppercase mb-6 tracking-tight">{title}</h5>
        <div className="w-full">{children}</div>
    </div>
);

const ToggleInput = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) => (
    <label className="flex items-center justify-between p-5 bg-white rounded-2xl border border-gray-100 cursor-pointer transition-all hover:bg-gray-50 shadow-sm group">
        <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest group-hover:text-brand-dark-green transition-colors">{label}</span>
        <div className={`w-14 h-8 rounded-full transition-all relative ${checked ? 'bg-brand-green' : 'bg-gray-200'}`}>
            <div className={`absolute top-1.5 w-5 h-5 bg-white rounded-full transition-all shadow-md ${checked ? 'left-7' : 'left-2'}`} />
        </div>
        <input type="checkbox" className="hidden" checked={checked} onChange={e => onChange(e.target.checked)} />
    </label>
);

// Icons
const AuditIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m5-4h1m-1 4h1m-1-4h1m-1 4h1m-1-4h1m-1 4h1m-1-4h1m-1 4h1m-1-4h1m-1 4h1m-1-4h1m-1 4h1m-1-4h1" /></svg>;
const TargetIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>;
const BadgeIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2" /></svg>;
const ICTIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const LibraryIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
const LabIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.675.337a4 4 0 01-2.586.346l-1.428-.286a2 2 0 00-1.022.547l-2.387 2.387a2 2 0 102.828 2.828l3.182-3.182" /></svg>;
const LocationIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const ShieldIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
const ShieldCheckIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;

export default InfrastructureRegistry;