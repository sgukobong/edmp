import React, { useState, useMemo } from 'react';
import { MOCK_LOCATION_DATA } from '../constants';
import type { Zone, State, LGA } from '../types';

const NationalHierarchy: React.FC = () => {
    const [selectedZoneId, setSelectedZoneId] = useState<string | null>('NC');
    const [selectedStateId, setSelectedStateId] = useState<string | null>(null);

    const activeZone = useMemo(() => 
        MOCK_LOCATION_DATA.find(z => z.id === selectedZoneId), 
    [selectedZoneId]);

    const activeState = useMemo(() => 
        activeZone?.states.find(s => s.id === selectedStateId), 
    [activeZone, selectedStateId]);

    const handleZoneSelect = (id: string) => {
        setSelectedZoneId(id);
        setSelectedStateId(null);
    };

    return (
        <div className="space-y-8 pb-12 animate-in fade-in duration-500">
            {/* Command Path HUD */}
            <div className="bg-brand-dark-green p-6 rounded-[2rem] text-white shadow-2xl flex items-center justify-between border-b-4 border-brand-green">
                <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white/10 rounded-xl">
                        <HierarchyIcon className="w-6 h-6 text-brand-green" />
                    </div>
                    <div>
                        <h2 className="text-xl font-black uppercase tracking-tight">Command Jurisdiction Explorer</h2>
                        <div className="flex items-center space-x-2 text-[10px] font-mono text-brand-green mt-1">
                            <span className="opacity-50">NATIONAL</span>
                            <span className="text-white/20">/</span>
                            <span className={selectedZoneId ? 'text-white' : 'opacity-30'}>
                                {activeZone?.name.toUpperCase() || 'SELECT ZONE'}
                            </span>
                            {activeState && (
                                <>
                                    <span className="text-white/20">/</span>
                                    <span className="text-white">{activeState.name.toUpperCase()} STATE</span>
                                </>
                            )}
                        </div>
                    </div>
                </div>
                <div className="hidden md:block">
                    <span className="bg-brand-green/20 border border-brand-green/30 px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em]">
                        Verified Structure v4.1 • {MOCK_LOCATION_DATA.length} Zones
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* TIER 1: Geopolitical Zones */}
                <div className="lg:col-span-3 space-y-4">
                    <SectionLabel label="Tier 01: Geopolitical Command" />
                    <div className="space-y-3">
                        {MOCK_LOCATION_DATA.map(zone => (
                            <button
                                key={zone.id}
                                onClick={() => handleZoneSelect(zone.id)}
                                className={`w-full text-left p-5 rounded-2xl border-2 transition-all group flex justify-between items-center ${selectedZoneId === zone.id ? 'border-brand-green bg-brand-green/5 shadow-xl scale-[1.02]' : 'border-white bg-white hover:border-gray-100 shadow-sm'}`}
                            >
                                <div className="flex items-center">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 transition-colors ${selectedZoneId === zone.id ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'}`}>
                                        <ZoneIcon className="w-4 h-4" />
                                    </div>
                                    <span className={`font-black text-[10px] uppercase tracking-widest ${selectedZoneId === zone.id ? 'text-brand-dark-green' : 'text-gray-500'}`}>{zone.name}</span>
                                </div>
                                {selectedZoneId === zone.id && <div className="w-1.5 h-1.5 bg-brand-green rounded-full animate-ping" />}
                            </button>
                        ))}
                    </div>
                </div>

                {/* TIER 2: States in Selected Zone */}
                <div className="lg:col-span-4 space-y-4">
                    <SectionLabel label={selectedZoneId ? `Tier 02: ${activeZone?.name} States` : "Tier 02: State Commands"} />
                    <div className="space-y-3 bg-gray-50/50 p-4 rounded-[2.5rem] border border-gray-100 min-h-[400px]">
                        {selectedZoneId ? (
                            activeZone?.states.map(state => (
                                <button
                                    key={state.id}
                                    onClick={() => setSelectedStateId(state.id)}
                                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex justify-between items-center group ${selectedStateId === state.id ? 'border-brand-green bg-white shadow-xl translate-x-2' : 'border-transparent bg-white/50 hover:bg-white hover:shadow-md'}`}
                                >
                                    <div className="flex items-center">
                                        <NigeriaFlagIcon className="w-5 h-3 mr-4 opacity-40 group-hover:opacity-100" />
                                        <span className={`font-black text-xs uppercase tracking-tight ${selectedStateId === state.id ? 'text-brand-dark-green' : 'text-gray-600'}`}>{state.name}</span>
                                    </div>
                                    <span className="text-[9px] font-black text-gray-400 bg-gray-100 px-2 py-1 rounded-md">{state.lgas.length} LGAs</span>
                                </button>
                            ))
                        ) : (
                            <EmptyTier message="Select a Geopolitical Zone to view States." />
                        )}
                    </div>
                </div>

                {/* TIER 3: LGAs in Selected State */}
                <div className="lg:col-span-5 space-y-4">
                    <SectionLabel label={selectedStateId ? `Tier 03: ${activeState?.name} LGA Registry` : "Tier 03: Local Units"} />
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 min-h-[400px] relative overflow-hidden">
                        {selectedStateId ? (
                            <div className="space-y-6">
                                <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                                    <h4 className="text-xl font-black text-brand-dark-green tracking-tight">{activeState?.name} LGA Cluster</h4>
                                    <span className="text-[10px] font-black text-brand-green bg-brand-green/10 px-3 py-1 rounded-full uppercase tracking-widest">Verified Directory</span>
                                </div>
                                <div className="grid grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                    {activeState?.lgas.map(lga => (
                                        <div key={lga.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-brand-green transition-all group hover:shadow-lg">
                                            <div className="flex items-center justify-between mb-2">
                                                <p className="text-[10px] font-black text-brand-dark-green uppercase tracking-tight">{lga.name}</p>
                                                <MapPinIcon className="w-3 h-3 text-gray-300 group-hover:text-brand-green" />
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span className="w-1 h-1 bg-brand-green rounded-full" />
                                                <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">{lga.wards.length} Verified Wards</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-center py-20">
                                <div className="p-10 bg-gray-50 rounded-full mb-6 opacity-20"><LGAIcon className="w-20 h-20 text-brand-green" /></div>
                                <p className="font-black uppercase tracking-[0.2em] text-gray-300 text-xs px-10 leading-relaxed">Select a State Command to access specific LGA mapping data.</p>
                            </div>
                        )}
                        <div className="absolute bottom-0 right-0 p-8 opacity-5 pointer-events-none">
                            <NigeriaMapOutline className="w-48 h-48 text-brand-dark-green" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Strategic Footer */}
            <div className="bg-gray-900 p-8 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center gap-8 border-l-[12px] border-brand-green shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl -mr-32 -mt-32" />
                <div className="p-5 bg-brand-green/20 rounded-2xl backdrop-blur-md border border-brand-green/20"><SecurityIcon className="w-10 h-10 text-brand-green" /></div>
                <div className="flex-1">
                    <h4 className="text-xl font-black mb-2 tracking-tight uppercase">Sovereign Data Governance</h4>
                    <p className="text-xs font-medium leading-relaxed opacity-60 max-w-2xl italic">"The National Geopolitical Hierarchy is synchronized with the Federal Ministry of Interior's jurisdictional map. Any deviation at the LGA or Ward level must be flagged through the Federal Data Clearinghouse."</p>
                </div>
                <button className="bg-brand-green text-white px-8 py-4 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-brand-dark-green transition-all shadow-xl whitespace-nowrap active:scale-95">
                    Download Official Jurisdiction Ledger
                </button>
            </div>
        </div>
    );
};

// Sub-components
const SectionLabel = ({ label }: { label: string }) => (
    <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4 ml-2">{label}</h3>
);

const EmptyTier = ({ message }: { message: string }) => (
    <div className="flex flex-col items-center justify-center h-full p-10 text-center opacity-30 grayscale">
        <div className="w-16 h-16 bg-gray-200 rounded-full mb-4 animate-pulse" />
        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">{message}</p>
    </div>
);

// Icons
const ZoneIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m5-4h1m-1 4h1m-1-4h1m-1 4h1m-1-4h1m-1 4h1m-1-4h1m-1 4h1m-1-4h1m-1 4h1m-1-4h1m-1 4h1m-1-4h1m-1 4h1" /></svg>;
const LGAIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const MapPinIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const HierarchyIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const SecurityIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
const NigeriaFlagIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 3 2" xmlns="http://www.w3.org/2000/svg shadow-sm">
        <rect width="1" height="2" fill="#008751"/>
        <rect x="1" width="1" height="2" fill="#fff"/>
        <rect x="2" width="1" height="2" fill="#008751"/>
    </svg>
);
const NigeriaMapOutline = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor">
        <path d="M10,20 Q15,10 25,12 Q35,5 50,10 Q65,5 80,15 Q95,25 90,45 Q95,65 85,80 Q70,95 50,90 Q30,95 15,80 Q5,65 10,45 Z" />
    </svg>
);

export default NationalHierarchy;