import React from 'react';
import type { View, User } from '../types';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  currentUser: User;
}

const Logo = () => (
    <div className="flex items-center justify-center p-6 text-white border-b border-brand-dark-green/30">
        <svg className="w-10 h-10 mr-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
        <span className="text-xl font-black tracking-tighter uppercase leading-tight">EDMP <br/><span className="text-[10px] tracking-[0.3em] font-medium opacity-60">National Gateway</span></span>
    </div>
);

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  view: View;
  currentView: View;
  setCurrentView: (view: View) => void;
}> = ({ icon, label, view, currentView, setCurrentView }) => {
  const isActive = currentView === view;
  return (
    <li
      onClick={() => setCurrentView(view)}
      className={`
        flex items-center p-3.5 my-1 mx-4 rounded-xl cursor-pointer transition-all duration-300
        ${isActive ? 'bg-white text-brand-dark-green shadow-xl scale-[1.02] font-black' : 'text-gray-100 hover:bg-brand-dark-green hover:text-white font-bold opacity-80 hover:opacity-100'}
      `}
    >
      <span className="w-5 h-5">{icon}</span>
      <span className="ml-4 text-xs uppercase tracking-widest">{label}</span>
    </li>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, currentUser }) => {
  return (
    <div className="w-72 bg-brand-green text-white flex flex-col shadow-2xl shrink-0 z-40">
      <Logo />
      <nav className="mt-8 flex-1 overflow-y-auto">
        <ul>
          <NavItem icon={<DashboardIcon />} label="National Terminal" view="dashboard" currentView={currentView} setCurrentView={setCurrentView} />
          <NavItem icon={<MapIcon />} label="National Map" view="map" currentView={currentView} setCurrentView={setCurrentView} />
          
          <div className="px-8 py-3 text-[10px] font-black text-brand-dark-green uppercase tracking-[0.2em] mt-6">Civil Registry</div>
          <NavItem icon={<RegistryIcon />} label="Student Registry" view="student-registry" currentView={currentView} setCurrentView={setCurrentView} />
          <NavItem icon={<TeacherIcon />} label="Personnel Registry" view="teacher-registry" currentView={currentView} setCurrentView={setCurrentView} />

          <div className="px-8 py-3 text-[10px] font-black text-brand-dark-green uppercase tracking-[0.2em] mt-6">Assets & Planning</div>
          <NavItem icon={<InfraIcon />} label="Facility Audit" view="infra-registry" currentView={currentView} setCurrentView={setCurrentView} />
          <NavItem icon={<HierarchyIcon />} label="National Hierarchy" view="hierarchy" currentView={currentView} setCurrentView={setCurrentView} />
          <NavItem icon={<ReportsIcon />} label="Analytics Suite" view="reports" currentView={currentView} setCurrentView={setCurrentView} />

           <div className="my-8 border-t border-brand-dark-green/30 mx-6"></div>
           <NavItem icon={<UploadIcon />} label="Bulk Ingestion" view="bulk-upload" currentView={currentView} setCurrentView={setCurrentView} />
           <NavItem icon={<AdminIcon />} label="System Admin" view="admin" currentView={currentView} setCurrentView={setCurrentView} />
        </ul>
      </nav>
    </div>
  );
};

const DashboardIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>;
const MapIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const RegistryIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const TeacherIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const InfraIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m5-4h1m-1 4h1m-1-4h1m-1 4h1" /></svg>;
const HierarchyIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>;
const ReportsIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const UploadIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4 4m4-4v12" /></svg>;
const AdminIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>;

export default Sidebar;