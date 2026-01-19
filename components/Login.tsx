import React, { useState } from 'react';

interface LoginProps {
    onLogin: (email: string, pass: string) => boolean;
    onBack: () => void;
}

const Logo = () => (
    <div className="flex items-center justify-center text-brand-green mb-8">
        <svg className="w-16 h-16 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="12" r="3" fill="currentColor" />
        </svg>
        <span className="text-3xl font-bold tracking-wider">EDMP</span>
    </div>
);


const Login: React.FC<LoginProps> = ({ onLogin, onBack }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const success = onLogin(email, password);
        if (!success) {
            setError('Invalid credentials or inactive account. Please try again.');
        }
    };

    return (
        <div className="min-h-screen bg-brand-light-gray flex flex-col justify-center items-center p-4">
            <div className="w-full max-w-md">
                <button 
                    onClick={onBack}
                    className="mb-8 flex items-center text-gray-400 hover:text-brand-green transition group font-bold"
                >
                    <span className="mr-2 transform group-hover:-translate-x-1 transition-transform">←</span>
                    Back to National Landing Page
                </button>
                <Logo />
                <div className="bg-white shadow-2xl rounded-2xl p-8 md:p-10 border border-gray-100">
                     <h2 className="text-2xl font-black text-center text-brand-dark-green mb-2">Administrator Access</h2>
                     <p className="text-center text-gray-500 mb-8 font-medium italic underline underline-offset-4 decoration-brand-green/30">Secure Terminal Sign-in</p>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-bold text-gray-700 uppercase tracking-widest mb-2">
                                Official Email
                            </label>
                            <div className="mt-1">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@edmp.gov.ng"
                                    className="appearance-none block w-full px-4 py-3 border-2 border-gray-100 rounded-xl shadow-sm placeholder-gray-300 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm font-medium"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password"className="block text-sm font-bold text-gray-700 uppercase tracking-widest mb-2">
                                Security Code
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="appearance-none block w-full px-4 py-3 border-2 border-gray-100 rounded-xl shadow-sm placeholder-gray-300 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl">
                                <p className="text-sm text-red-700 font-bold">{error}</p>
                            </div>
                        )}
                        
                        <div className="flex items-center justify-between">
                            <div className="text-sm">
                                <a href="#" className="font-bold text-brand-green hover:text-brand-dark-green underline decoration-brand-green/20">
                                    Lost access? Contact Ministry IT
                                </a>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-xl text-lg font-black text-white bg-brand-green hover:bg-brand-dark-green focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green transform active:scale-95 transition-all"
                            >
                                Verify & Access
                            </button>
                        </div>
                    </form>
                </div>
                 <div className="mt-8 text-center text-xs text-gray-400 font-medium uppercase tracking-widest">
                    <p>© 2024 Federal Ministry of Education. Nigeria.</p>
                </div>
            </div>
        </div>
    );
};

export default Login;