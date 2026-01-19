import React from 'react';

const Card: React.FC<{ title: string; children: React.ReactNode; icon: React.ReactNode }> = ({ title, children, icon }) => (
    <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-bold text-brand-dark-green flex items-center mb-4">
            <span className="text-brand-green mr-3 w-8 h-8">{icon}</span>
            {title}
        </h3>
        <div className="prose prose-sm max-w-none text-gray-700">
            {children}
        </div>
    </div>
);

const Feature: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <li className="mt-4">
        <strong className="text-brand-dark-green">{title}:</strong> {children}
    </li>
);

const About: React.FC = () => {
    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <header className="text-center">
                <h1 className="text-4xl font-extrabold text-brand-dark-green mb-2">About the EDMP Project</h1>
                <p className="text-lg text-gray-600">Modernizing Educational Data Management and Decision-Making in North Central Nigeria.</p>
            </header>

            <Card title="Our Mission" icon={<MissionIcon />}>
                <p>
                    The Education Data & Monitoring Platform (EDMP) is an integrated digital solution designed to address one of the biggest challenges in Nigeria’s education sector — fragmented and unreliable data. By enabling real-time tracking of student enrollment, teacher distribution, school infrastructure, and academic performance, we provide a unified, transparent, and evidence-based foundation for educational planning and policy formulation.
                </p>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card title="Core Concept" icon={<ConceptIcon />}>
                    <p>
                        The platform creates a centralized education intelligence system that assigns a Permanent Education ID (PEID) to each student and teacher, supported by biometric verification and passport photograph capture.
                    </p>
                    <p className="mt-4">
                        In addition, every school is mapped through a Geo-Locator System that uses GPS coordinates to identify its exact location, accessibility, and catchment area. This combination of biometric and spatial data allows policymakers to visualize where schools are located, identify underserved areas, and plan resources more equitably.
                    </p>
                </Card>

                <Card title="Expected Impact" icon={<ImpactIcon />}>
                    <ul>
                        <Feature title="Data Accuracy">Eliminates duplication and "ghost" records through biometrics.</Feature>
                        <Feature title="Spatial Intelligence">Maps every school’s location to identify underserved regions.</Feature>
                        <Feature title="Resource Optimization">Enables evidence-based teacher and infrastructure distribution.</Feature>
                        <Feature title="Student Retention">Detects early dropout risks using predictive models.</Feature>
                        <Feature title="Transparency">Enhances accountability for public and donor-funded programs.</Feature>
                    </ul>
                </Card>
            </div>

            <Card title="Key Features" icon={<FeaturesIcon />}>
                 <ul>
                    <Feature title="Centralized Education Database">A unified repository for all student, teacher, and school records.</Feature>
                    <Feature title="Unique Identifier with Biometric Capture">Assigns a Permanent Education ID (PEID) linked to biometric data, ensuring every record is unique and verifiable.</Feature>
                    <Feature title="School Geo-Locator & Mapping System">Creates an interactive map of all educational institutions, displaying location, infrastructure status, and accessibility.</Feature>
                    <Feature title="Dynamic Dashboards for Policymakers">Presents up-to-date insights on enrollment, teacher distribution, and learning outcomes.</Feature>
                    <Feature title="Early-Warning System for Dropouts">Identifies at-risk students based on attendance and performance data to enable timely interventions.</Feature>
                    <Feature title="Mobile Data Collection (Online & Offline)">A lightweight mobile application for real-time data capture, with offline support.</Feature>
                </ul>
            </Card>
        </div>
    );
};

// Icons
const MissionIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const ConceptIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>;
const ImpactIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const FeaturesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;

export default About;