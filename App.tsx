import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import MapDashboard from './components/MapDashboard';
import StudentRegistry from './components/StudentRegistry';
import TeacherRegistry from './components/TeacherRegistry';
import InfrastructureRegistry from './components/InfrastructureRegistry';
import BulkUpload from './components/BulkUpload';
import AtRiskStudents from './components/AtRiskStudents';
import Reports from './components/Reports';
import StudentList from './components/StudentList';
import TeacherList from './components/TeacherList';
import AdminProfile from './components/AdminProfile';
import NationalHierarchy from './components/NationalHierarchy';
import PrivacyPolicy from './components/PrivacyPolicy';
import Accessibility from './components/Accessibility';
import DataStandards from './components/DataStandards';
import Login from './components/Login';
import LandingPage from './components/LandingPage';
import type { View, Student, Teacher, User, AuditLogEntry, Notification } from './types';
import { syncOfflineData, getQueue, clearOfflineQueue } from './services/geminiService';
import { MOCK_STUDENTS, MOCK_TEACHERS, MOCK_SCHOOLS, MOCK_USERS, MOCK_AUDIT_LOGS, MOCK_NOTIFICATIONS } from './constants';

export type SyncStatus = 'idle' | 'syncing' | 'success' | 'failed';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>('landing');
  const [showLogin, setShowLogin] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [pendingItems, setPendingItems] = useState(getQueue().length);
  
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [teachers, setTeachers] = useState<Teacher[]>(MOCK_TEACHERS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(MOCK_AUDIT_LOGS);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [profileToShow, setProfileToShow] = useState<Student | Teacher | null>(null);

  const addNotification = useCallback((title: string, message: string, type: Notification['type']) => {
    const newNotification: Notification = { id: `NOTIF_${Date.now()}`, title, message, timestamp: new Date(), read: false, type };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);
  
  const handleMarkAllAsRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  const handleLogin = (email: string, pass: string): boolean => {
    const user = MOCK_USERS.find(u => u.email === email && u.password === pass);
    if (user && user.status === 'Active') {
      setCurrentUser(user);
      setShowLogin(false);
      setCurrentView('dashboard');
      return true;
    }
    return false;
  };

  const handleRegistrationSuccess = (record: Student | Teacher) => {
    if ('class' in record) setStudents(prev => [record, ...prev]);
    else setTeachers(prev => [record, ...prev]);
    addNotification('Record Created', `New identity generated for ${record.name}`, 'success');
  };

  const handleSync = useCallback(async () => {
    if (getQueue().length > 0) {
      setSyncStatus('syncing');
      const { success } = await syncOfflineData();
      if (success) {
        setSyncStatus('success');
        setPendingItems(0);
      } else setSyncStatus('failed');
      setTimeout(() => setSyncStatus('idle'), 5000);
    }
  }, []);

  useEffect(() => {
    const handleOnline = () => { setIsOnline(true); handleSync(); };
    const handleOffline = () => setIsOnline(false);
    
    // Custom navigation handler for deep-linking from components
    const handleNav = (e: Event) => {
        if (e.type === 'nav-student-list') setCurrentView('student-list');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('nav-student-list', handleNav);

    return () => { 
        window.removeEventListener('online', handleOnline); 
        window.removeEventListener('offline', handleOffline); 
        window.removeEventListener('nav-student-list', handleNav);
    };
  }, [handleSync]);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard setCurrentView={setCurrentView} students={students} teachers={teachers} schools={MOCK_SCHOOLS} />;
      case 'hierarchy': return <NationalHierarchy />;
      case 'map': return <MapDashboard />;
      case 'student-registry': return <StudentRegistry onQueueUpdate={() => setPendingItems(getQueue().length)} onRegistrationSuccess={handleRegistrationSuccess} setCurrentView={setCurrentView} />;
      case 'teacher-registry': return <TeacherRegistry onQueueUpdate={() => setPendingItems(getQueue().length)} onRegistrationSuccess={handleRegistrationSuccess} />;
      case 'infra-registry': return <InfrastructureRegistry />;
      case 'bulk-upload': return <BulkUpload onUploadSuccess={(job) => { addNotification('Upload Complete', `Processed ${job.validRows} records`, 'success'); setCurrentView('dashboard'); }} />;
      case 'reports': return <Reports students={students} teachers={teachers} schools={MOCK_SCHOOLS} />;
      case 'student-list': return <StudentList setCurrentView={setCurrentView} students={students} profileToShow={profileToShow} clearProfileToShow={() => setProfileToShow(null)} />;
      case 'teacher-list': return <TeacherList setCurrentView={setCurrentView} teachers={teachers} profileToShow={profileToShow} clearProfileToShow={() => setProfileToShow(null)} />;
      case 'admin': return <AdminProfile currentUser={currentUser!} users={users} auditLogs={auditLogs} pendingItems={pendingItems} handleForceSync={handleSync} handleClearQueue={() => clearOfflineQueue()} onUserUpdate={(u) => setUsers(users.map(us => us.id === u.id ? u : us))} onAddUser={(u) => setUsers([...users, { ...u, id: `U_${Date.now()}` }])} />;
      case 'privacy-policy': return <PrivacyPolicy onBack={() => setCurrentView('dashboard')} />;
      case 'accessibility': return <Accessibility onBack={() => setCurrentView('dashboard')} />;
      case 'data-standards': return <DataStandards onBack={() => setCurrentView('dashboard')} />;
      default: return <Dashboard setCurrentView={setCurrentView} students={students} teachers={teachers} schools={MOCK_SCHOOLS} />;
    }
  };

  if (!currentUser) {
      if (showLogin) return <Login onLogin={handleLogin} onBack={() => setShowLogin(false)} />;
      return <LandingPage onLoginClick={() => setShowLogin(true)} />;
  }

  return (
    <div className="flex h-screen bg-brand-light-gray font-sans text-brand-dark-gray overflow-hidden">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} currentUser={currentUser} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header isOnline={isOnline} syncStatus={syncStatus} pendingItems={pendingItems} currentUser={currentUser} onLogout={() => setCurrentUser(null)} setCurrentView={setCurrentView} notifications={notifications} onMarkAllAsRead={handleMarkAllAsRead} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-brand-light-gray p-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;