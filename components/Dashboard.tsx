import React, { useState, useCallback } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { MOCK_NATIONAL_STATS } from '../constants';
import { generateInsights } from '../services/geminiService';
import type { View, Student, Teacher, School } from '../types';

interface DashboardProps {
  setCurrentView: (view: View) => void;
  students: Student[];
  teachers: Teacher[];
  schools: School[];
}

const HealthIndicator: React.FC<{ name: string; score: number }> = ({ name, score }) => (
    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center justify-between">
        <span className="text-xs font-black text-gray-500 uppercase tracking-widest">{name}</span>
        <div className="flex items-center">
            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden mr-3">
                <div className={`h-full ${score > 80 ? 'bg-brand-green' : score > 60 ? 'bg-yellow-400' : 'bg-red-500'}`} style={{ width: `${score}%` }}></div>
            </div>
            <span className="text-sm font-black text-brand-dark-green">{score}%</span>
        </div>
    </div>
);

const GeminiInsights: React.FC<{students: Student[], teachers: Teacher[], schools: School[]}> = ({ students, teachers, schools }) => {
    const [insights, setInsights] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerateInsights = useCallback(async () => {
        setIsLoading(true);
        const prompt = `Perform a high-level National Education Intelligence analysis for Nigeria.
        Analyze zonal disparities using these metrics: ${JSON.stringify(MOCK_NATIONAL_STATS)}.
        Focus on the "Education Health Index" and "Deficit Index".
        Specifically compare North Central and South West zones.
        Predict infrastructure requirements for the next cycle.
        Use formal government reporting tone. Markdown only.`;
        
        const result = await generateInsights(prompt);
        setInsights(result);
        setIsLoading(false);
    }, [students, teachers, schools]);

    return (
        <div className="bg-white p-8 rounded-2xl shadow-xl border-t-8 border-brand-green">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                 <div>
                    <h3 className="text-2xl font-black text-brand-dark-green flex items-center tracking-tight">
                        <SparklesIcon className="w-8 h-8 mr-3 text-yellow-500" /> National Intelligence Engine
                    </h3>
                    <p className="text-sm text-gray-500 font-medium">Synthesizing data from 6 geopolitical zones using Gemini 3.0.</p>
                 </div>
                 <button 
                    onClick={handleGenerateInsights}
                    disabled={isLoading}
                    className="bg-brand-dark-green text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-brand-green transition disabled:bg-gray-400 flex items-center shadow-lg transform active:scale-95"
                 >
                    {isLoading ? <SpinnerIcon className="w-4 h-4 mr-2" /> : 'Run National Analysis'}
                 </button>
            </div>
           {isLoading && (
               <div className="space-y-6 animate-pulse">
                   <div className="h-4 bg-gray-100 rounded-full w-3/4"></div>
                   <div className="h-4 bg-gray-100 rounded-full w-1/2"></div>
                   <div className="h-4 bg-gray-100 rounded-full w-5/6"></div>
               </div>
           )}
           {insights && !isLoading && (
               <div className="prose prose-sm max-w-none text-gray-700 bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-inner" dangerouslySetInnerHTML={{ __html: insights.replace(/\n/g, '<br />').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>') }}></div>
           )}
           {!insights && !isLoading && (
               <div className="text-center py-16 text-gray-400 bg-gray-50 rounded-2xl border-4 border-dashed border-gray-100">
                   <p className="font-black uppercase tracking-widest text-xs">Awaiting Analysis Directive</p>
                   <p className="text-sm mt-2 font-medium">Select 'Run National Analysis' to generate zonal disparities report.</p>
               </div>
           )}
        </div>
    );
};

const Dashboard: React.FC<DashboardProps> = ({ setCurrentView, students, teachers, schools }) => {
  const COLORS = ['#008751', '#00643A', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
              <h1 className="text-4xl font-black text-brand-dark-green tracking-tighter uppercase">National Education Gateway</h1>
              <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-xs mt-1">Federal Republic of Nigeria • Data Terminal</p>
          </div>
          <div className="flex space-x-2">
               <button onClick={() => setCurrentView('reports')} className="bg-white px-6 py-2.5 rounded-xl border-2 border-gray-100 font-black text-xs uppercase tracking-widest text-gray-600 hover:border-brand-green hover:text-brand-green transition-all">Export Reports</button>
               <button onClick={() => setCurrentView('hierarchy')} className="bg-brand-green text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg hover:bg-brand-dark-green transition-all">National Hierarchy</button>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Enrollment" value="8,254,120" icon={<UsersIcon />} trend="↑ 4.2% Growth" />
        <StatCard title="Teaching Staff" value="212,450" icon={<BriefcaseIcon />} trend="↓ 1.5% Attrition" trendColor="text-red-500" />
        <StatCard title="School Sites" value="92,410" icon={<BuildingIcon />} trend="+152 Licensed" />
        <StatCard title="System Health" value="74%" icon={<ScaleIcon />} trend="Target: 85%" trendColor="text-blue-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-lg font-black text-brand-dark-green tracking-tight uppercase">Zonal Enrollment Breakdown</h3>
                    <p className="text-xs text-gray-400 font-bold">Comparative Zonal Resource Matrix</p>
                  </div>
              </div>
              <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={MOCK_NATIONAL_STATS}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" fontSize={10} fontWeight="black" tick={{fill: '#4B5563'}} axisLine={false} tickLine={false} />
                  <YAxis fontSize={10} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: '#f9fafb'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                  <Legend iconType="circle" wrapperStyle={{paddingTop: '20px', fontSize: '12px', fontWeight: 'bold'}} />
                  <Bar dataKey="Students" name="Total Students" fill="#008751" radius={[6, 6, 0, 0]} barSize={24} />
                  <Bar dataKey="Teachers" name="Teaching Staff" fill="#FFBB28" radius={[6, 6, 0, 0]} barSize={24} />
                  </BarChart>
              </ResponsiveContainer>
          </div>
          
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="text-lg font-black text-brand-dark-green tracking-tight uppercase mb-6">Education Health Index</h3>
              <div className="space-y-4">
                  {MOCK_NATIONAL_STATS.slice(0, 5).map(stat => (
                      <HealthIndicator key={stat.name} name={stat.name} score={stat.Health} />
                  ))}
              </div>
              <div className="mt-8 pt-6 border-t border-gray-100">
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest text-center">Aggregate Zonal Performance</p>
              </div>
          </div>
      </div>
      
      <GeminiInsights students={students} teachers={teachers} schools={schools}/>
    </div>
  );
};

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; trend?: string; trendColor?: string }> = ({ title, value, icon, trend, trendColor = 'text-green-500' }) => (
  <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex items-center space-x-5 hover:shadow-lg transition-shadow">
    <div className="bg-brand-green/10 p-4 rounded-2xl text-brand-green">
      {icon}
    </div>
    <div className="flex-1">
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">{title}</p>
      <p className="text-3xl font-black text-brand-dark-green tracking-tighter">{value}</p>
      {trend && <p className={`text-[10px] font-black mt-1 ${trendColor} uppercase tracking-widest`}>{trend}</p>}
    </div>
  </div>
);

const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const BriefcaseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const BuildingIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m5-4h1m-1 4h1m-1-4h1m-1 4h1" /></svg>;
const ScaleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l-6-2m6 2l3 1m-3-1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>;
const SparklesIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" /></svg>;
const SpinnerIcon: React.FC<{className?: string}> = ({className}) => <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>;

export default Dashboard;