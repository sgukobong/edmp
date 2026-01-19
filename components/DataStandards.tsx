import React from 'react';

const DataStandards: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20 animate-in fade-in duration-500">
            <button 
                onClick={onBack}
                className="flex items-center text-xs font-black text-brand-green uppercase tracking-[0.2em] hover:text-brand-dark-green transition-all"
            >
                <span className="mr-2">←</span> Back to System Terminal
            </button>

            <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl border border-gray-100">
                <div className="flex items-center mb-10 border-b pb-8">
                    <div className="p-4 bg-brand-green/10 rounded-2xl mr-6">
                        <ClipboardIcon className="w-8 h-8 text-brand-green" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-brand-dark-green uppercase tracking-tight">Technical Data Standards</h1>
                        <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.3em] mt-1">Interoperability and Identity Framework v4.1</p>
                    </div>
                </div>

                <div className="prose prose-sm max-w-none text-gray-600 space-y-10">
                    <section>
                        <h2 className="text-lg font-black text-brand-dark-green uppercase tracking-widest mb-4">1. The PEID Framework</h2>
                        <p className="leading-relaxed">The Permanent Education ID (PEID) follows a strictly defined taxonomy to ensure zero collisions across the national database. The format is as follows:</p>
                        <div className="bg-gray-900 text-brand-green p-6 rounded-2xl font-mono text-sm mt-4 shadow-inner border-l-4 border-brand-green">
                            [ZONE]-[STATE]-[LGA]-[ROLE]-[TIMESTAMP_HASH]
                            <br />
                            <span className="text-gray-500 text-xs mt-2 block">Example: NC-FCT-AMAC-S-882194</span>
                        </div>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
                            <h3 className="text-xs font-black text-brand-dark-green uppercase tracking-widest mb-3">Institutional Coding</h3>
                            <p className="text-sm font-medium">All School IDs must be registered in the National Institutional Directory. Temporary IDs generated during offline capture are reconciled against the master list during the sync phase.</p>
                        </div>
                        <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
                            <h3 className="text-xs font-black text-brand-dark-green uppercase tracking-widest mb-3">Quality Benchmarks</h3>
                            <p className="text-sm font-medium">Data integrity is measured through the "Condition Score" and "Utilization Rate" metrics. Records with missing mandatory fields are rejected by the Federal Clearinghouse.</p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-lg font-black text-brand-dark-green uppercase tracking-widest mb-4">2. Audit & Reconciliation</h2>
                        <p className="leading-relaxed">Every record update triggers an automatic "Delta Audit" to prevent data tampering. Historical records are preserved in the Progression History for a minimum of 50 years to support national longitudinal studies.</p>
                    </section>
                </div>
            </div>
        </div>
    );
};

const ClipboardIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
);

export default DataStandards;