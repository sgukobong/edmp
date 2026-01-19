import React from 'react';

interface LandingPageProps {
    onLoginClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick }) => {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden">
            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
                    <div className="flex items-center">
                        <Logo className="w-10 h-10 text-brand-green" />
                        <span className="ml-3 text-2xl font-black text-brand-dark-green tracking-tighter">EDMP <span className="text-gray-400 font-light">NATIONAL</span></span>
                    </div>
                    <div className="hidden md:flex space-x-8 text-sm font-bold text-gray-600 uppercase tracking-widest">
                        <a href="#problem" className="hover:text-brand-green transition">The Challenge</a>
                        <a href="#features" className="hover:text-brand-green transition">Capabilities</a>
                        <a href="#impact" className="hover:text-brand-green transition">National Impact</a>
                    </div>
                    <button 
                        onClick={onLoginClick}
                        className="bg-brand-green text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-brand-dark-green transition-all transform hover:scale-105"
                    >
                        Administrator Login
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative pt-40 pb-20 md:pt-56 md:pb-32 overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-1/2 h-full opacity-5 pointer-events-none">
                    <NigeriaMapOutline />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="md:w-3/4">
                        <div className="inline-block bg-brand-green/10 text-brand-dark-green px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-brand-green/20">
                            Federal Republic of Nigeria
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-brand-dark-green leading-tight mb-8">
                            The Digital Foundation for <span className="text-brand-green">Nigeria's Education</span> Sovereignty.
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl leading-relaxed mb-10">
                            Centralizing enrollment, verified monitoring, and predictive analytics across 36 states and the FCT to ensure every Nigerian child is accounted for.
                        </p>
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                            <button onClick={onLoginClick} className="bg-brand-dark-green text-white px-10 py-4 rounded-xl font-bold text-lg shadow-2xl hover:bg-black transition-all">
                                Request System Access
                            </button>
                            <button className="border-2 border-gray-200 text-gray-600 px-10 py-4 rounded-xl font-bold text-lg hover:border-brand-green hover:text-brand-green transition-all">
                                Platform Overview
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Problem Section */}
            <section id="problem" className="py-24 bg-brand-light-gray">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-sm font-black text-brand-green uppercase tracking-[0.2em] mb-4">The Challenge</h2>
                            <h3 className="text-4xl font-bold text-brand-dark-green leading-tight mb-6">Overcoming Fragmented Data and Systematic Inefficiencies.</h3>
                            <p className="text-lg text-gray-600 mb-8">For decades, educational planning in Nigeria has been hindered by unreliable records, "ghost" entries, and severe infrastructure visibility gaps.</p>
                            <div className="space-y-6">
                                <ProblemItem title="Data Inaccuracy" desc="Fragmented manual records leading to over/under-funding in critical regions." />
                                <ProblemItem title="Resource Wastage" desc="Misallocation of teachers and infrastructure due to lack of spatial intelligence." />
                                <ProblemItem title="Low Retention" desc="Absence of early detection systems to catch students at risk of dropping out." />
                            </div>
                        </div>
                        <div className="bg-white p-2 rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                             <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=2000&auto=format&fit=crop" alt="Students in a Nigerian Classroom" className="rounded-2xl w-full h-[500px] object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-sm font-black text-brand-green uppercase tracking-[0.2em] mb-4">Core Capabilities</h2>
                        <h3 className="text-4xl font-bold text-brand-dark-green">Unified National Infrastructure.</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        <FeatureCard 
                            icon={<IDIcon />}
                            title="Permanent Education ID"
                            desc="Every student and teacher receives a unique, lifelong PEID mapped to their zone and state."
                        />
                        <FeatureCard 
                            icon={<FingerprintIcon />}
                            title="Biometric Verification"
                            desc="Multi-modal biometric capture eliminates fraud and ensures the physical presence of personnel."
                        />
                        <FeatureCard 
                            icon={<MapIcon />}
                            title="Geo-Spatial Mapping"
                            desc="Real-time interactive mapping of all schools to identify infrastructure and facility deficits."
                        />
                        <FeatureCard 
                            icon={<WarningIcon />}
                            title="Early-Warning System"
                            desc="AI-driven algorithms identify at-risk students based on attendance and performance trends."
                        />
                        <FeatureCard 
                            icon={<AIIcon />}
                            title="Gemini AI Insights"
                            desc="Advanced policy recommendations generated by analyzing multi-dimensional national datasets."
                        />
                        <FeatureCard 
                            icon={<CloudIcon />}
                            title="Offline Resilience"
                            desc="Full functionality in low-connectivity regions with automatic cloud sync once back online."
                        />
                    </div>
                </div>
            </section>

            {/* Impact Section */}
            <section id="impact" className="py-24 bg-brand-dark-green text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-sm font-black text-brand-green uppercase tracking-[0.2em] mb-4">National Impact</h2>
                            <h3 className="text-4xl font-bold mb-8">Data-Driven Policy for a Brighter Future.</h3>
                            <div className="grid grid-cols-2 gap-8">
                                <ImpactStat value="36+" label="States Covered" />
                                <ImpactStat value="100%" label="Verified Records" />
                                <ImpactStat value="40%" label="Reduced Wastage" />
                                <ImpactStat value="Real-time" label="Monitoring" />
                            </div>
                        </div>
                        <div className="space-y-8">
                            <ImpactPoint title="Empowered Federal Oversight" desc="The Ministry of Education gains a single lens into national school health and teacher distribution." />
                            <ImpactPoint title="State-Level Autonomy" desc="States manage their specific hierarchies while contributing to the national data pool." />
                            <ImpactPoint title="Donor Confidence" desc="High-integrity data encourages international development partners to invest with certainty." />
                        </div>
                    </div>
                </div>
            </section>

            {/* Governance Section */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-gray-100 pb-20">
                    <div className="bg-brand-light-gray rounded-[2rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between">
                        <div className="mb-10 md:mb-0 md:mr-10">
                            <h3 className="text-3xl font-bold text-brand-dark-green mb-4">Enterprise Governance & Security</h3>
                            <p className="text-lg text-gray-600 max-w-xl">Built on government-grade architecture with strict role-based access, automated audit logs, and military-grade encryption.</p>
                        </div>
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-16 h-16 rounded-full border-4 border-white bg-brand-green flex items-center justify-center text-white font-black text-xl shadow-xl">
                                    <SecurityCheckIcon />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl md:text-5xl font-black text-brand-dark-green mb-8">Ready to transform the educational landscape?</h2>
                    <p className="text-xl text-gray-500 mb-12 leading-relaxed">Join the National Education Data Initiative. Secure your agency's access and start making evidence-based decisions today.</p>
                    <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                        <button onClick={onLoginClick} className="bg-brand-green text-white px-12 py-5 rounded-2xl font-black text-xl shadow-2xl hover:bg-brand-dark-green transition-all transform hover:-translate-y-1">
                            Login to Platform
                        </button>
                        <button className="border-2 border-brand-dark-green text-brand-dark-green px-12 py-5 rounded-2xl font-black text-xl hover:bg-brand-dark-green hover:text-white transition-all">
                            Partner With Us
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-50 py-12 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 font-medium">
                    <div className="flex items-center mb-6 md:mb-0">
                        <Logo className="w-6 h-6 mr-2 opacity-50" />
                        <span>© 2024 EDMP Project. Federal Republic of Nigeria.</span>
                    </div>
                    <div className="flex space-x-8">
                        <a href="#" className="hover:text-brand-green">Privacy Policy</a>
                        <a href="#" className="hover:text-brand-green">Accessibility</a>
                        <a href="#" className="hover:text-brand-green">Data Standards</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

// Sub-components
const ProblemItem: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
    <div className="flex items-start">
        <div className="w-1.5 h-1.5 rounded-full bg-brand-green mt-2.5 mr-4 flex-shrink-0"></div>
        <div>
            <h4 className="font-bold text-brand-dark-green mb-1">{title}</h4>
            <p className="text-gray-500">{desc}</p>
        </div>
    </div>
);

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all group hover:-translate-y-2">
        <div className="w-14 h-14 bg-brand-green/10 text-brand-green rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-green group-hover:text-white transition-colors">
            {icon}
        </div>
        <h4 className="text-xl font-bold text-brand-dark-green mb-4">{title}</h4>
        <p className="text-gray-500 leading-relaxed">{desc}</p>
    </div>
);

const ImpactStat: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <div>
        <div className="text-3xl font-black text-brand-green mb-1">{value}</div>
        <div className="text-sm font-bold opacity-60 uppercase tracking-widest">{label}</div>
    </div>
);

const ImpactPoint: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
    <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
        <h4 className="font-bold text-brand-green mb-2">{title}</h4>
        <p className="opacity-70">{desc}</p>
    </div>
);

// Icons
const Logo: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
);

const IDIcon = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2" /></svg>;
const FingerprintIcon = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0112 3c1.268 0 2.39.246 3.411.691M5.736 15.75a8.959 8.959 0 01-2.485-6.182c0-4.97 4.029-9 9-9s9 4.03 9 9a8.959 8.959 0 01-2.485 6.182" /></svg>;
const MapIcon = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const WarningIcon = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
const AIIcon = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const CloudIcon = () => <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>;
const SecurityCheckIcon = () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;

const NigeriaMapOutline = () => (
    <svg className="w-full h-full" viewBox="0 0 100 100" fill="currentColor">
        <path d="M10,20 Q15,10 25,12 Q35,5 50,10 Q65,5 80,15 Q95,25 90,45 Q95,65 85,80 Q70,95 50,90 Q30,95 15,80 Q5,65 10,45 Z" />
    </svg>
);

export default LandingPage;