import React from 'react';
import type { UserRole } from '../types';

const RoleCard: React.FC<{ role: UserRole; description: string; children: React.ReactNode }> = ({ role, description, children }) => {
    const roleColors: Record<UserRole, string> = {
        'Super Admin': 'bg-red-100 text-red-800 border-red-300',
        'Administrator': 'bg-blue-100 text-blue-800 border-blue-300',
        'Data Officer': 'bg-green-100 text-green-800 border-green-300',
    };
    
    return (
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4" style={{ borderColor: roleColors[role].split(' ')[2].replace('border-', '#') }}>
            <h3 className="text-xl font-bold text-brand-dark-green flex items-center mb-2">
                <span className={`px-3 py-1 text-sm font-semibold rounded-full mr-3 ${roleColors[role]}`}>
                    {role}
                </span>
            </h3>
            <p className="text-gray-600 mb-4">{description}</p>
            <div className="prose prose-sm max-w-none text-gray-700">
                {children}
            </div>
        </div>
    );
};

const CapabilityList: React.FC<{ title: string; items: string[]; can: boolean }> = ({ title, items, can }) => (
    <div>
        <h4 className="font-semibold">{title}</h4>
        <ul className="list-none pl-0 mt-2 space-y-1">
            {items.map((item, index) => (
                <li key={index} className="flex items-start">
                   <span className={`w-5 h-5 mr-2 mt-0.5 flex-shrink-0 ${can ? 'text-green-500' : 'text-red-500'}`}>
                        {can ? <CheckCircleIcon /> : <XCircleIcon />}
                    </span>
                    {item}
                </li>
            ))}
        </ul>
    </div>
);


const Documentation: React.FC = () => {
    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <header className="text-center">
                <h1 className="text-4xl font-extrabold text-brand-dark-green mb-2">Platform Documentation</h1>
                <p className="text-lg text-gray-600">Understanding Use Cases, Roles, and Capabilities.</p>
            </header>

            <div className="bg-white p-6 rounded-xl shadow-md">
                 <h2 className="text-2xl font-bold text-brand-dark-green mb-4">Core Use Cases</h2>
                 <ul className="list-disc list-inside space-y-2 text-gray-700">
                     <li><strong>Data Centralization:</strong> Aggregate all educational data into a single, reliable source to eliminate redundancy and conflicting information across different administrative levels.</li>
                     <li><strong>Resource Allocation:</strong> Utilize geo-mapping and enrollment data to make informed decisions about teacher deployment, new school construction, and infrastructure upgrades.</li>
                     <li><strong>Policy Formulation:</strong> Leverage real-time analytics and trend reports to develop evidence-based educational policies that address specific, verified needs.</li>
                     <li><strong>Monitoring & Evaluation:</strong> Track the impact of educational programs and interventions by monitoring key performance indicators like attendance, academic performance, and student retention.</li>
                     <li><strong>Accountability & Transparency:</strong> Provide accurate, verifiable data to government bodies, donor agencies, and the public to enhance accountability in the education sector.</li>
                 </ul>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-brand-dark-green mb-4 text-center">User Roles & Capabilities</h2>
                <div className="space-y-6">
                    <RoleCard role="Super Admin" description="Has unrestricted access to all platform features and settings. This role is responsible for overall system management and security.">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <CapabilityList title="Can Perform:" can={true} items={[
                                'View all dashboards and data lists',
                                'Register new students and teachers',
                                'Access reports and at-risk student data',
                                'Access the Administrator Panel',
                                'Force data sync and clear offline queue',
                                'View full audit logs',
                                'Add, edit, and deactivate ALL other users',
                                'Assign passwords and roles to users',
                            ]}/>
                             <CapabilityList title="Cannot Perform:" can={false} items={[
                                'This role has no restrictions.',
                            ]}/>
                        </div>
                    </RoleCard>
                    <RoleCard role="Administrator" description="Has access to all data and operational functions but cannot manage user accounts. Ideal for state or regional education officials.">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <CapabilityList title="Can Perform:" can={true} items={[
                                'View all dashboards and data lists',
                                'Register new students and teachers',
                                'Access reports and at-risk student data',
                                'Access the Administrator Panel',
                                'Force data sync and clear offline queue',
                                'View full audit logs',
                            ]}/>
                             <CapabilityList title="Cannot Perform:" can={false} items={[
                                'Add, edit, or deactivate any user accounts',
                                'Change user roles or reset passwords',
                            ]}/>
                        </div>
                    </RoleCard>
                    <RoleCard role="Data Officer" description="Primarily responsible for data entry at the school or local level. This role has restricted access to ensure focus on data collection.">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <CapabilityList title="Can Perform:" can={true} items={[
                                'View the main dashboard and Geo-Locator map',
                                'Access the Student and Teacher registries',
                                'Register new students and teachers',
                                'Work offline to queue data for synchronization',
                            ]}/>
                             <CapabilityList title="Cannot Perform:" can={false} items={[
                                'Access the Reports section',
                                'View the At-Risk Students list',
                                'Access the Administrator Panel',
                                'Manage users or system settings',
                                'View the audit log',
                            ]}/>
                        </div>
                    </RoleCard>
                </div>
            </div>
        </div>
    );
};

// Icons
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const XCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;

export default Documentation;