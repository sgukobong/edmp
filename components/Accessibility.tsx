import React from 'react';

const Accessibility: React.FC<{ onBack: () => void }> = ({ onBack }) => {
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
                        <UserGroupIcon className="w-8 h-8 text-brand-green" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-brand-dark-green uppercase tracking-tight">Inclusive Education Standards</h1>
                        <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.3em] mt-1">Accessibility Guidelines for National Infrastructure</p>
                    </div>
                </div>

                <div className="prose prose-sm max-w-none text-gray-600 space-y-10">
                    <section>
                        <h2 className="text-lg font-black text-brand-dark-green uppercase tracking-widest mb-4">1. Digital Accessibility</h2>
                        <p className="leading-relaxed">The EDMP platform is built to WCAG 2.1 AA standards, ensuring that data officers with visual or motor impairments can efficiently manage registries. This includes high-contrast Nigerian Green motifs and full keyboard navigation support.</p>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100">
                            <h3 className="text-xs font-black text-blue-800 uppercase tracking-widest mb-3">Assistive Technologies</h3>
                            <p className="text-sm font-medium text-blue-700/80">Support for screen readers (NVDA/JAWS) and voice-to-text input is natively integrated into the registry forms to support inclusive administrative hiring.</p>
                        </div>
                        <div className="p-8 bg-brand-green/5 rounded-3xl border border-brand-green/10">
                            <h3 className="text-xs font-black text-brand-dark-green uppercase tracking-widest mb-3">Infrastructure Monitoring</h3>
                            <p className="text-sm font-medium text-brand-dark-green/80">The "Special Needs Access" flag in our Infrastructure Audit module tracks physical accessibility (ramps, wide doors, specialized WASH) in all public schools.</p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-lg font-black text-brand-dark-green uppercase tracking-widest mb-4">2. Zonal Language Support</h2>
                        <p className="leading-relaxed">Future updates will include localized interface labels in Hausa, Yoruba, Igbo, and Pidgin to ensure Data Officers in all geopolitical zones can operate the system with maximum precision.</p>
                    </section>
                </div>
            </div>
        </div>
    );
};

const UserGroupIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export default Accessibility;