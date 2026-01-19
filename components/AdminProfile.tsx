import React, { useState } from 'react';
import type { User, AuditLogEntry } from '../types';
import UserManagementModal from './UserManagementModal';

interface AdminProfileProps {
    currentUser: User;
    users: User[];
    auditLogs: AuditLogEntry[];
    pendingItems: number;
    handleForceSync: () => void;
    handleClearQueue: () => void;
    onUserUpdate: (user: User) => void;
    onAddUser: (user: Omit<User, 'id'>) => void;
}

const Card: React.FC<{ title: string; children: React.ReactNode; icon?: React.ReactNode }> = ({ title, children, icon }) => (
    <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold text-brand-dark-green flex items-center mb-4">
            {icon && <span className="mr-2 w-6 h-6">{icon}</span>}
            {title}
        </h3>
        {children}
    </div>
);


const AdminProfile: React.FC<AdminProfileProps> = ({ currentUser, users, auditLogs, pendingItems, handleForceSync, handleClearQueue, onUserUpdate, onAddUser }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [userToEdit, setUserToEdit] = useState<User | null>(null);

    const handleEditUser = (user: User) => {
        setUserToEdit(user);
        setIsModalOpen(true);
    };

    const handleAddNewUser = () => {
        setUserToEdit(null);
        setIsModalOpen(true);
    };
    
    const handleToggleUserStatus = (user: User) => {
        if (user.id === currentUser.id) {
            alert("You cannot deactivate your own account.");
            return;
        }
        const newStatus = user.status === 'Active' ? 'Inactive' : 'Active';
        if (window.confirm(`Are you sure you want to set this user to ${newStatus}?`)) {
            onUserUpdate({ ...user, status: newStatus });
        }
    };
    
    return (
        <div className="space-y-6">
            <UserManagementModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={userToEdit ? onUserUpdate : onAddUser} userToEdit={userToEdit} />
            <h2 className="text-3xl font-bold text-brand-dark-green">Administrator Panel</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <div className="lg:col-span-1 space-y-6">
                    <Card title="Admin Details" icon={<UserCircleIcon />}>
                       <div className="flex flex-col items-center text-center">
                            <img className="w-24 h-24 rounded-full object-cover border-4 border-brand-green" src={currentUser.photoUrl} alt={currentUser.name} />
                            <h4 className="text-xl font-bold mt-4 text-brand-black">{currentUser.name}</h4>
                            <p className="text-gray-500">{currentUser.role}</p>
                            <span className="mt-2 px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                Active
                            </span>
                       </div>
                    </Card>
                    <Card title="System Settings" icon={<SettingsIcon />}>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                                <span className="font-medium text-gray-700">Offline Records Pending:</span>
                                <span className={`font-bold text-xl ${pendingItems > 0 ? 'text-yellow-600' : 'text-green-600'}`}>{pendingItems}</span>
                            </div>
                            <button onClick={handleForceSync} disabled={pendingItems === 0} className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-green hover:bg-brand-dark-green disabled:bg-gray-400">
                                <SyncIcon /> Force Sync
                            </button>
                            <button onClick={handleClearQueue} disabled={pendingItems === 0} className="w-full flex justify-center items-center py-2 px-4 border border-red-500 text-red-500 rounded-md shadow-sm text-sm font-medium hover:bg-red-50 disabled:border-gray-300 disabled:text-gray-400 disabled:hover:bg-transparent">
                                <TrashIcon /> Clear Queue
                            </button>
                        </div>
                    </Card>
                </div>

                <div className="lg:col-span-2 space-y-6">
                     {currentUser.role === 'Super Admin' && (
                        <Card title="User Management" icon={<UsersIcon />}>
                            <div className="flex justify-between items-center mb-4">
                                <p className="text-sm text-gray-500">Manage other system administrators and users.</p>
                                <button onClick={handleAddNewUser} className="bg-brand-green text-white py-2 px-4 rounded-md shadow-sm text-sm font-medium hover:bg-brand-dark-green">Add New User</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {users.map(user => (
                                            <tr key={user.id}>
                                                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{user.role}</td>
                                                <td className="px-4 py-3 whitespace-nowrap text-sm">
                                                    <span className={`px-2 py-0.5 rounded-full text-xs ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{user.status}</span>
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap text-sm space-x-2">
                                                    <button onClick={() => handleEditUser(user)} className="text-blue-600 hover:text-blue-900">Edit</button>
                                                    <button onClick={() => handleToggleUserStatus(user)} className={user.status === 'Active' ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'}>
                                                        {user.status === 'Active' ? 'Deactivate' : 'Activate'}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                     )}
                    <Card title="Recent Activity (Audit Log)" icon={<ClipboardListIcon />}>
                        <div className="space-y-3 max-h-96 overflow-y-auto">
                            {auditLogs.map(log => (
                                <div key={log.id} className="p-3 bg-gray-50 rounded-lg">
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm font-semibold text-brand-black">{log.action.replace('_', ' ')}</p>
                                        <p className="text-xs text-gray-400">{log.timestamp}</p>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1">{log.details}</p>
                                    <p className="text-xs text-gray-500 mt-1">User: <span className="font-medium">{log.user}</span></p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

// Icons
const UserCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const SyncIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 4l16 16" /></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const ClipboardListIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>;


export default AdminProfile;
