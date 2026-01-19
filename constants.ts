import type { Zone, School, Student, Teacher, User, AuditLogEntry, Notification } from './types';

export const MOCK_LOCATION_DATA: Zone[] = [
    {
        id: 'NC',
        name: 'North Central',
        states: [
            { id: 'FCT', name: 'FCT Abuja', lgas: [
                { id: 'AMAC', name: 'AMAC', wards: [{id: 'W1', name: 'Wuse'}, {id: 'W2', name: 'Garki'}] },
                { id: 'BWA', name: 'Bwari', wards: [{id: 'W3', name: 'Kuje'}] }
            ]},
            { id: 'KOG', name: 'Kogi', lgas: [{ id: 'LOK', name: 'Lokoja', wards: [] }] }
        ]
    },
    { id: 'NW', name: 'North West', states: [{ id: 'KAN', name: 'Kano', lgas: [{id: 'KN1', name: 'Kano Municipal', wards: []}] }] },
    { id: 'SW', name: 'South West', states: [{ id: 'LAG', name: 'Lagos', lgas: [{id: 'IKE', name: 'Ikeja', wards: []}] }] }
];

export const MOCK_SCHOOLS: School[] = [
  { 
    id: 'SCH001', name: 'GSS Wuse', lgaId: 'AMAC', stateId: 'FCT', zoneId: 'NC', wardId: 'W1', lga: 'AMAC', state: 'FCT Abuja', 
    coordinates: { lat: 9.06, lng: 7.49 }, students: 1200, teachers: 32,
    infrastructure: {
        schoolId: 'SCH001', lastInspection: '2024-05-10',
        classrooms: { total: 25, functional: 20, needsRepair: 3, unusable: 2 },
        structural: { roofIntegrity: 'Intact', wallCondition: 'Sound' },
        desks: { total: 1000, functional: 800, gap: 400 },
        toilets: { total: 12, functional: 8, type: 'Water-Closet', male: 4, female: 6, staff: 2, genderSegregated: true },
        waterSource: 'Borehole', electricity: 'Solar', ictLabs: 1, libraries: 1, laboratories: 2, staffRooms: 4, 
        perimeterFencing: true, playground: true, specialNeedsAccess: true, conditionScore: 78
    }
  },
  { 
    id: 'SCH002', name: 'Barewa College', lgaId: 'KN1', stateId: 'KAN', zoneId: 'NW', wardId: 'WD2', lga: 'Kano Municipal', state: 'Kano', 
    coordinates: { lat: 11.08, lng: 7.72 }, students: 1800, teachers: 45,
    infrastructure: {
        schoolId: 'SCH002', lastInspection: '2024-02-15',
        classrooms: { total: 40, functional: 35, needsRepair: 4, unusable: 1 },
        structural: { roofIntegrity: 'Leaking', wallCondition: 'Cracked' },
        desks: { total: 1600, functional: 1500, gap: 300 },
        toilets: { total: 18, functional: 14, type: 'Pit', male: 7, female: 8, staff: 3, genderSegregated: true },
        waterSource: 'Well', electricity: 'Generator', ictLabs: 2, libraries: 1, laboratories: 3, staffRooms: 6,
        perimeterFencing: true, playground: false, specialNeedsAccess: false, conditionScore: 85
    }
  }
];

export const MOCK_STUDENTS: Student[] = [
    { 
        id: 'STU001', peid: 'NC-FCT-AMAC-S-2401', name: 'Emeka Obi', dob: '2008-05-12', gender: 'Male',
        schoolId: 'SCH001', school: 'GSS Wuse', class: 'SSS 3', enrollmentStatus: 'Active', admissionYear: 2021,
        attendance: 88, performance: 76, riskLevel: 'low', photoUrl: 'https://picsum.photos/seed/emeka/100/100', 
        biometricCaptured: true, state: 'FCT Abuja', zone: 'North Central', registrationDate: '2024-01-15',
        progressionHistory: [] 
    },
];

export const MOCK_TEACHERS: Teacher[] = [
  { 
    id: 'TCH001', ptid: 'NC-FCT-AMAC-T-1502', name: 'Mrs. Folake', gender: 'Female', dob: '1985-03-22', 
    qualifications: ['B.Ed', 'TRCN Certified'], subjectsTaught: ['Physics', 'Mathematics'],
    employmentType: 'Permanent', deploymentStatus: 'Active', schoolId: 'SCH001', school: 'GSS Wuse', 
    yearsOfService: 15, photoUrl: 'https://picsum.photos/seed/folake/100/100', biometricCaptured: true, 
    state: 'FCT Abuja', zone: 'North Central', registrationDate: '2024-01-10',
    postingHistory: [{ year: 2009, school: 'GSS Garki', role: 'Junior Teacher' }],
    trainingHistory: [{ year: 2022, programName: 'Digital Pedagogy Workshop', institution: 'National Teachers Institute', certificationStatus: 'Completed' }],
    promotionHistory: [{ year: 2021, gradeLevel: 'GL 12', effectiveDate: '2021-01-01' }],
    academicAllocations: [{ year: 2024, class: 'SSS 3-A', subject: 'Physics' }]
  },
];

export const MOCK_USERS: User[] = [
    { id: 'U1', name: 'Federal Admin', email: 'admin@edmp.gov.ng', password: 'password123', role: 'Super Admin', status: 'Active', photoUrl: 'https://picsum.photos/seed/fed/100/100' },
];

export const MOCK_AUDIT_LOGS: AuditLogEntry[] = [
    { id: 'LOG001', timestamp: '2024-08-01 10:00:00', user: 'Federal Admin', action: 'HIERARCHY_SEED', details: 'Initialized national zonal structure for 36 states.' }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
    { id: 'N1', title: 'Asset Inspection Due', message: 'School infrastructure audit for AMAC clusters is overdue.', timestamp: new Date(), read: false, type: 'warning' }
];

export const MOCK_NATIONAL_STATS = [
    { name: 'North Central', Students: 1200000, Teachers: 45000, Deficit: 12, Health: 78 },
    { name: 'North East', Students: 950000, Teachers: 28000, Deficit: 25, Health: 45 },
    { name: 'North West', Students: 1800000, Teachers: 52000, Deficit: 18, Health: 52 },
    { name: 'South East', Students: 880000, Teachers: 42000, Deficit: 5, Health: 85 },
    { name: 'South South', Students: 1100000, Teachers: 48000, Deficit: 8, Health: 82 },
    { name: 'South West', Students: 1500000, Teachers: 65000, Deficit: 4, Health: 91 },
];