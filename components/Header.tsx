import React, { useState, useRef, useEffect } from 'react';
import type { SyncStatus } from '../App';
import type { View, User, Notification } from '../types';

interface SyncIndicatorProps {
  isOnline: boolean;
  syncStatus: SyncStatus;
  pendingItems: number;
}

const SyncIndicator: React.FC<SyncIndicatorProps> = ({ isOnline, syncStatus, pendingItems }) => {
  let content = null;

  if (!isOnline) {
    content = (
      <div className="flex items-center text-sm text-yellow-600 bg-yellow-100 px-3 py-1 rounded-full">
        <OfflineIcon />
        <span className="ml-2">Offline {pendingItems > 0 ? `(${pendingItems} pending)`: ''}</span>
      </div>
    );
  } else if (syncStatus === 'syncing') {
    content = (
      <div className="flex items-center text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
        <SpinnerIcon />
        <span className="ml-2">Syncing {pendingItems} items...</span>
      </div>
    );
  } else if (syncStatus === 'success') {
    content = (
      <div className="flex items-center text-sm text-green-600 bg-green-100 px-3 py-1 rounded-full">
        <CheckIcon />
        <span className="ml-2">Sync Complete!</span>
      </div>
    );
  } else if (syncStatus === 'failed') {
     content = (
      <div className="flex items-center text-sm text-red-600 bg-red-100 px-3 py-1 rounded-full">
        <WarningIcon />
        <span className="ml-2">Sync Failed</span>
      </div>
    );
  } else if (pendingItems > 0) {
     content = (
      <div className="flex items-center text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
        <OnlineIcon />
        <span className="ml-2">{pendingItems} items pending sync</span>
      </div>
    );
  }

  return <div className="transition-opacity duration-300">{content}</div>;
};


const formatTimeAgo = (date: Date): string => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return "Just now";
};

const NotificationIcon: React.FC<{ type: Notification['type'] }> = ({ type }) => {
    const icons = {
        success: <CheckCircleIcon className="text-green-500" />,
        warning: <WarningTriangleIcon className="text-yellow-500" />,
        error: <XCircleIcon className="text-red-500" />,
        info: <InfoCircleIcon className="text-blue-500" />,
    };
    return <div className="w-6 h-6 flex-shrink-0">{icons[type]}</div>;
};

interface HeaderProps {
    isOnline: boolean;
    syncStatus: SyncStatus;
    pendingItems: number;
    setCurrentView: (view: View) => void;
    currentUser: User;
    onLogout: () => void;
    notifications: Notification[];
    onMarkAllAsRead: () => void;
}

const Header: React.FC<HeaderProps> = ({ isOnline, syncStatus, pendingItems, setCurrentView, currentUser, onLogout, notifications, onMarkAllAsRead }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setDropdownOpen(false);
        }
        if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
            setNotificationOpen(false);
        }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef, notificationRef]);


  return (
    <header className="flex items-center justify-between p-4 bg-white border-b border-brand-gray shadow-sm">
      <div className="flex items-center">
        <h1 className="text-2xl font-semibold text-brand-dark-green">Education Data & Monitoring Platform</h1>
      </div>
      <div className="flex items-center space-x-6">
        <SyncIndicator isOnline={isOnline} syncStatus={syncStatus} pendingItems={pendingItems} />
        
        {/* Notification Bell */}
        <div className="relative" ref={notificationRef}>
          <button onClick={() => setNotificationOpen(!notificationOpen)} className="relative text-gray-500 hover:text-brand-dark-green focus:outline-none">
            <BellIcon />
            {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform bg-red-600 rounded-full">{unreadCount}</span>
            )}
          </button>
           {notificationOpen && (
                 <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg z-50 ring-1 ring-black ring-opacity-5">
                    <div className="flex justify-between items-center p-3 border-b">
                        <h4 className="font-semibold text-gray-800">Notifications</h4>
                        {unreadCount > 0 && (
                            <button onClick={onMarkAllAsRead} className="text-sm text-brand-green hover:underline">Mark all as read</button>
                        )}
                    </div>
                    <ul className="max-h-96 overflow-y-auto divide-y divide-gray-100">
                        {notifications.length > 0 ? notifications.map(notif => (
                           <li key={notif.id} className={`p-3 transition-colors ${!notif.read ? 'bg-blue-50' : 'bg-white'}`}>
                               <div className="flex items-start space-x-3">
                                   <NotificationIcon type={notif.type} />
                                   <div className="flex-1">
                                       <p className="font-semibold text-sm text-gray-900">{notif.title}</p>
                                       <p className="text-sm text-gray-600">{notif.message}</p>
                                       <p className="text-xs text-gray-400 mt-1">{formatTimeAgo(notif.timestamp)}</p>
                                   </div>
                               </div>
                           </li>
                        )) : (
                            <li className="p-4 text-center text-sm text-gray-500">No new notifications.</li>
                        )}
                    </ul>
                </div>
            )}
        </div>
        
        {/* User Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
            <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center space-x-3 p-1 rounded-lg hover:bg-gray-100 transition-colors">
                <img className="w-10 h-10 rounded-full object-cover" src={currentUser.photoUrl} alt={currentUser.name} />
                <div>
                    <p className="font-semibold text-brand-black text-left">{currentUser.name}</p>
                    <p className="text-sm text-gray-500 text-left">{currentUser.role}</p>
                </div>
            </button>
            {dropdownOpen && (
                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5">
                    <button
                        onClick={() => { setCurrentView('admin'); setDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        disabled={currentUser.role === 'Data Officer'}
                    >
                        Admin Profile
                    </button>
                    <button
                        onClick={() => { onLogout(); setDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                        Logout
                    </button>
                </div>
            )}
        </div>
      </div>
    </header>
  );
};

// Icons for SyncIndicator
const SpinnerIcon = () => <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>;
const OfflineIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M17.707 2.293a1 1 0 010 1.414l-14 14a1 1 0 01-1.414-1.414l14-14a1 1 0 011.414 0zM5.586 13.414a1 1 0 010-1.414L8.172 9.414a1 1 0 011.414 0L12 11.828a1 1 0 001.414 0l.293-.293a1 1 0 000-1.414L11.414 7.414a1 1 0 00-1.414 0L7.414 10 6 8.586a1 1 0 00-1.414 0L2.293 10.879a1 1 0 000 1.414L5.586 15.5a1 1 0 001.414 0L10 12.914l.293.293a1 1 0 001.414 0l4-4a1 1 0 00-1.414-1.414L12.414 10 10 12.414a1 1 0 01-1.414 0L5.586 9.414 4.172 10.828a1 1 0 01-1.414 0L.293 8.536a1 1 0 010-1.414l3-3a1 1 0 011.414 0L6 5.586l2.586-2.586a1 1 0 011.414 0L12.293 5.293a1 1 0 010 1.414L9.414 9.586l2.879 2.879a1 1 0 001.414 0l2.293-2.293a1 1 0 000-1.414l-1-1a1 1 0 00-1.414 1.414l.293.293L12.121 12.5l-2.828-2.828a1 1 0 00-1.414 0L5.586 12 4.172 10.586l-1.293 1.293a1 1 0 000 1.414l3 3a1 1 0 001.414 0L10 13.414l.293.293a1 1 0 001.414 0l4-4a1 1 0 000-1.414l-.293-.293a1 1 0 00-1.414 0L12 11.586l-1.293-1.293a1 1 0 00-1.414 0L6.414 13.172l-1.707-1.707a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0L10 12.414l2.879 2.879a1 1 0 001.414 0l3-3a1 1 0 000-1.414L16 9.586l1.707 1.707a1 1 0 001.414-1.414l-14-14z" clipRule="evenodd" /></svg>;
const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>;
const WarningIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.22 3.001-1.742 3.001H4.42c-1.522 0-2.492-1.667-1.742-3.001l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>;
const OnlineIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>;

// Notification Icons
const BellIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>;
const CheckCircleIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-full h-full ${className}`}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const WarningTriangleIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-full h-full ${className}`}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>;
const XCircleIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-full h-full ${className}`}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const InfoCircleIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-full h-full ${className}`}><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" /></svg>;


export default Header;