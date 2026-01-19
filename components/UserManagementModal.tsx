import React, { useState, useEffect } from 'react';
import type { User, UserRole, UserStatus } from '../types';

interface UserManagementModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (user: User | Omit<User, 'id'>) => void;
    userToEdit?: User | null;
}

const InputField: React.FC<{ label: string; id: string; type: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean; placeholder?: string; }> = ({ label, id, type, value, onChange, required = true, placeholder }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
        <input type={type} id={id} name={id} value={value} onChange={onChange} required={required} placeholder={placeholder || ''} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm" />
    </div>
);

const SelectField: React.FC<{ label: string; id: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: { value: string; label: string }[]; }> = ({ label, id, value, onChange, options }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
        <select id={id} name={id} value={value} onChange={onChange} required className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white text-brand-black border-gray-300 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm rounded-md">
            {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
    </div>
);

const UserManagementModal: React.FC<UserManagementModalProps> = ({ isOpen, onClose, onSave, userToEdit }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<UserRole>('Data Officer');
    const [status, setStatus] = useState<UserStatus>('Active');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    
    const isEditMode = !!userToEdit;

    useEffect(() => {
        if (userToEdit) {
            setName(userToEdit.name);
            setEmail(userToEdit.email);
            setRole(userToEdit.role);
            setStatus(userToEdit.status);
        } else {
            // Reset form for new user
            setName('');
            setEmail('');
            setRole('Data Officer');
            setStatus('Active');
        }
        // Always reset password fields when modal opens/changes user
        setPassword('');
        setConfirmPassword('');
        setPasswordError('');
    }, [userToEdit, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setPasswordError('');

        // Validation
        if (password !== confirmPassword) {
            setPasswordError('Passwords do not match.');
            return;
        }
        if (!isEditMode && !password) {
            setPasswordError('Password is required for new users.');
            return;
        }

        const baseData = {
            name,
            email,
            role,
            status,
        };

        if (isEditMode && userToEdit) {
            const updatedUser: User = {
                ...userToEdit,
                ...baseData,
            };
            if (password) {
                updatedUser.password = password;
            }
            onSave(updatedUser);
        } else {
            const newUser: Omit<User, 'id'> = {
                ...baseData,
                password: password,
                photoUrl: `https://picsum.photos/seed/${email}/100/100`,
            };
            onSave(newUser);
        }
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                <form onSubmit={handleSubmit}>
                    <div className="flex justify-between items-center p-4 border-b">
                        <h3 className="text-lg font-semibold text-brand-dark-green">{isEditMode ? 'Edit User' : 'Add New User'}</h3>
                        <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl font-bold">&times;</button>
                    </div>
                    <div className="p-6 space-y-4">
                        <InputField label="Full Name" id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
                        <InputField label="Email Address" id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                         <div className="border-t pt-4 space-y-4">
                            <InputField 
                                label={isEditMode ? "Reset Password" : "Password"}
                                id="password"
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required={!isEditMode}
                                placeholder={isEditMode ? "Leave blank to keep current" : "Set user password"}
                            />
                            <InputField 
                                label="Confirm Password"
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={e => setConfirmPassword(e.target.value)}
                                required={password !== ''}
                                placeholder="Confirm new password"
                            />
                             {passwordError && <p className="text-sm text-red-600">{passwordError}</p>}
                        </div>
                        <div className="border-t pt-4 space-y-4">
                            <SelectField 
                                label="Role" 
                                id="role" 
                                value={role} 
                                onChange={(e) => setRole(e.target.value as UserRole)} 
                                options={[
                                    { value: 'Data Officer', label: 'Data Officer' },
                                    { value: 'Administrator', label: 'Administrator' },
                                    { value: 'Super Admin', label: 'Super Admin' },
                                ]}
                            />
                             <SelectField 
                                label="Status" 
                                id="status" 
                                value={status} 
                                onChange={(e) => setStatus(e.target.value as UserStatus)} 
                                options={[
                                    { value: 'Active', label: 'Active' },
                                    { value: 'Inactive', label: 'Inactive' },
                                ]}
                            />
                        </div>
                    </div>
                    <div className="p-4 bg-gray-50 flex justify-end space-x-3 rounded-b-lg">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300">Cancel</button>
                        <button type="submit" className="bg-brand-green text-white px-4 py-2 rounded-lg font-semibold hover:bg-brand-dark-green">Save User</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserManagementModal;