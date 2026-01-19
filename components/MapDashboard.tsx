import React, { useState } from 'react';
import { MOCK_SCHOOLS } from '../constants';
import type { School } from '../types';

const SchoolInfoCard: React.FC<{ school: School }> = ({ school }) => (
    <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100 animate-in fade-in slide-in-from-right-2">
        <h3 className="text-2xl font-black text-brand-dark-green tracking-tight uppercase leading-tight mb-1">{school.name}</h3>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">{school.lga}, {school.state} State</p>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-[8px] font-black text-gray-400 uppercase mb-1">Enrolled</p>
                <p className="text-lg font-black text-brand-dark-green">{school.students.toLocaleString()}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-[8px] font-black text-gray-400 uppercase mb-1">Personnel</p>
                <p className="text-lg font-black text-brand-dark-green">{school.teachers}</p>
            </div>
        </div>

        <div className="space-y-4">
             <h4 className="text-[10px] font-black text-brand-green uppercase tracking-widest border-b pb-2">Infrastructure Vitals</h4>
             <div className="space-y-3">
                <VitalRow label="Functional Classrooms" value={`${school.infrastructure.classrooms.functional} / ${school.infrastructure.classrooms.total}`} />
                <VitalRow label="Library Access" value={school.infrastructure.libraries > 0 ? 'Verified' : 'Deficit'} alert={school.infrastructure.libraries === 0} />
                <VitalRow label="Lab Facilities" value={`${school.infrastructure.laboratories} Units`} />
                <VitalRow label="ICT Literacy Hub" value={school.infrastructure.ictLabs > 0 ? 'Active' : 'None'} alert={school.infrastructure.ictLabs === 0} />
                <VitalRow label="Clean Water" value={school.infrastructure.waterSource} />
                <VitalRow label="Power Grid" value={school.infrastructure.electricity} />
             </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100">
             <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Asset Integrity Index</span>
                <span className="text-sm font-black text-brand-green">{school.infrastructure.conditionScore}%</span>
             </div>
             <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-brand-green" style={{ width: `${school.infrastructure.conditionScore}%` }} />
             </div>
        </div>
    </div>
);

const VitalRow = ({ label, value, alert }: { label: string, value: string, alert?: boolean }) => (
    <div className="flex justify-between items-center">
        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-tight">{label}</span>
        <span className={`text-[10px] font-black uppercase ${alert ? 'text-red-500' : 'text-brand-dark-green'}`}>{value}</span>
    </div>
);

const MapDashboard: React.FC = () => {
    const [selectedSchool, setSelectedSchool] = useState<School | null>(MOCK_SCHOOLS[0]);

    const mapDimensions = { width: 800, height: 600 };
    const latRange = { min: 7.5, max: 10 };
    const lngRange = { min: 4.5, max: 9.0 };

    const getPosition = (lat: number, lng: number) => {
        const x = ((lng - lngRange.min) / (lngRange.max - lngRange.min)) * mapDimensions.width;
        const y = ((latRange.max - lat) / (latRange.max - latRange.min)) * mapDimensions.height;
        return { x, y };
    };

    return (
        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                <div>
                    <h2 className="text-3xl font-black text-brand-dark-green tracking-tight uppercase">National School Mapping System</h2>
                    <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">Interactive GIS Infrastructure Monitor</p>
                </div>
                <div className="flex items-center space-x-4 bg-gray-50 px-6 py-3 rounded-2xl border border-gray-100">
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-brand-green rounded-full shadow-[0_0_8px_rgba(0,135,81,0.5)]" />
                        <span className="text-[10px] font-black text-gray-500 uppercase">Optimal Health</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                        <span className="text-[10px] font-black text-gray-500 uppercase">High Deficit</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-2/3">
                    <div className="relative bg-gray-100 rounded-[3rem] overflow-hidden shadow-inner border-8 border-gray-50" style={{ width: '100%', paddingBottom: '75%' }}>
                         <img src="https://i.imgur.com/gK9xQ1c.png" alt="Map of Nigeria" className="absolute top-0 left-0 w-full h-full object-cover opacity-60 mix-blend-multiply" />
                        {MOCK_SCHOOLS.map(school => {
                            const { x, y } = getPosition(school.coordinates.lat, school.coordinates.lng);
                            const isSelected = selectedSchool?.id === school.id;
                            const isDeficit = school.infrastructure.conditionScore < 70;
                            return (
                                <div
                                    key={school.id}
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 group"
                                    style={{ left: `${x / mapDimensions.width * 100}%`, top: `${y / mapDimensions.height * 100}%` }}
                                    onClick={() => setSelectedSchool(school)}
                                >
                                    <div className={`
                                        w-6 h-6 rounded-full border-4 flex items-center justify-center
                                        transition-all duration-300 shadow-2xl
                                        ${isSelected ? 'scale-150 z-30' : 'z-10'}
                                        ${isDeficit ? 'bg-red-500 border-red-200' : 'bg-brand-green border-brand-green/20'}
                                    `}>
                                        {isSelected && <div className="w-2 h-2 bg-white rounded-full animate-ping" />}
                                    </div>
                                    <span className={`
                                        absolute top-full left-1/2 -translate-x-1/2 mt-3 text-[9px] font-black uppercase whitespace-nowrap
                                        bg-brand-dark-green text-white px-3 py-1.5 rounded-xl shadow-2xl border border-white/20 tracking-widest
                                        transition-all duration-300
                                        ${isSelected ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 -translate-y-2 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0'}
                                    `}>{school.name}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="lg:w-1/3">
                    {selectedSchool ? (
                        <SchoolInfoCard school={selectedSchool} />
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full bg-gray-50 rounded-[2.5rem] p-10 border-4 border-dashed border-gray-100 text-center">
                            <LocationIcon className="w-16 h-16 text-gray-200 mb-4" />
                            <p className="text-sm font-black text-gray-400 uppercase tracking-widest leading-relaxed">Select an institutional coordinate on the map to initiate audit synthesis.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const LocationIcon = ({ className }: { className?: string }) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;

export default MapDashboard;