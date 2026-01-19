import React from 'react';

const PrivacyPolicy: React.FC<{ onBack: () => void }> = ({ onBack }) => {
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
                        <LockIcon className="w-8 h-8 text-brand-green" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-brand-dark-green uppercase tracking-tight">Data Privacy Protocol</h1>
                        <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.3em] mt-1">Federal Republic of Nigeria • Education Data Standards</p>
                    </div>
                </div>

                <div className="prose prose-sm max-w-none text-gray-600 space-y-8">
                    <section>
                        <h2 className="text-lg font-black text-brand-dark-green uppercase tracking-widest mb-4">1. Data Sovereignty</h2>
                        <p className="leading-relaxed">All student and teacher data captured within the EDMP remains the sovereign property of the Federal Republic of Nigeria. Data is hosted on secure national servers and is subject to the Nigeria Data Protection Act (NDPA) 2023.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-black text-brand-dark-green uppercase tracking-widest mb-4">2. Biometric Handling</h2>
                        <p className="leading-relaxed">Biometric data (fingerprints and passport photographs) is encrypted at the point of capture. Only authorized Super Admins with Level-5 clearance can initiate identity verification requests. Raw biometric templates are never shared with third-party agencies.</p>
                    </section>

                    <section className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
                        <h3 className="text-xs font-black text-brand-dark-green uppercase tracking-widest mb-2">Audit Compliance</h3>
                        <p className="text-sm font-medium">Every access request to a student's Permanent Education ID (PEID) is logged in the National Audit Trail. Attempted unauthorized access is automatically flagged to the Federal Intelligence Bureau.</p>
                    </section>

                    <section>
                        <h2 className="text-lg font-black text-brand-dark-green uppercase tracking-widest mb-4">3. Right to Correction</h2>
                        <p className="leading-relaxed">Students and guardians have the right to request corrections to academic history or biographical data. All change requests must be verified by a State Data Officer before being committed to the national gateway.</p>
                    </section>
                </div>

                <div className="mt-12 pt-10 border-t border-gray-50 text-center">
                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">Last Updated: August 2024 • Version 2.1.0-RE</p>
                </div>
            </div>
        </div>
    );
};

const LockIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

export default PrivacyPolicy;