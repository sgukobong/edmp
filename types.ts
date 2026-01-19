import type { ChangeEvent } from "react";

export type View = 'landing' | 'dashboard' | 'map' | 'student-registry' | 'teacher-registry' | 'infra-registry' | 'bulk-upload' | 'at-risk' | 'reports' | 'student-list' | 'teacher-list' | 'admin' | 'about' | 'documentation' | 'hierarchy' | 'privacy-policy' | 'accessibility' | 'data-standards';

export type UserRole = 'Super Admin' | 'Administrator' | 'Data Officer';
export type UserStatus = 'Active' | 'Inactive';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  status: UserStatus;
  photoUrl: string;
  assignedZone?: string;
  assignedState?: string;
}

export interface Ward { id: string; name: string; }
export interface LGA { id: string; name: string; wards: Ward[]; }
export interface State { id: string; name: string; lgas: LGA[]; }
export interface Zone { id: string; name: string; states: State[]; }

export type InspectionType = 'Routine' | 'Surprise' | 'Donor-Led' | 'Emergency' | 'Infrastructure-Focus';

export interface InfrastructureAudit {
  schoolId: string;
  missionRef?: string;
  inspectionType?: InspectionType;
  lastInspection: string;
  inspectorName?: string;
  classrooms: { total: number; functional: number; needsRepair: number; unusable: number };
  structural: { roofIntegrity: 'Intact' | 'Leaking' | 'Dilapidated'; wallCondition: 'Sound' | 'Cracked' | 'Critical' };
  desks: { total: number; functional: number; gap: number };
  toilets: { total: number; functional: number; type: 'Pit' | 'Water-Closet' | 'None'; male: number; female: number; staff: number; genderSegregated: boolean };
  waterSource: 'Borehole' | 'Pipe' | 'Well' | 'None';
  electricity: 'National Grid' | 'Solar' | 'Generator' | 'None';
  ictLabs: number;
  libraries: number;
  laboratories: number;
  staffRooms: number;
  perimeterFencing: boolean;
  playground: boolean;
  specialNeedsAccess: boolean;
  gpsCoordinates?: { lat: number; lng: number };
  conditionScore: number;
}

export interface School {
  id: string;
  name: string;
  wardId: string;
  lgaId: string;
  stateId: string;
  zoneId: string;
  lga: string;
  state: string;
  coordinates: { lat: number; lng: number };
  students: number;
  teachers: number;
  infrastructure: InfrastructureAudit;
}

export interface ProgressionEntry {
  year: number;
  term?: 'First' | 'Second' | 'Third' | 'Annual';
  school: string;
  class: string;
  performance?: number;
  attendance?: number;
}

export interface Student {
  id: string;
  peid: string;
  name: string;
  firstName?: string;
  middleName?: string;
  surname?: string;
  dob: string;
  gender: 'Male' | 'Female';
  schoolId: string;
  school: string;
  class: string;
  enrollmentStatus: 'Active' | 'Transferred' | 'Dropped-Out';
  admissionYear: number;
  attendance: number;
  performance: number;
  riskLevel: 'low' | 'medium' | 'high';
  photoUrl: string;
  biometricCaptured: boolean;
  state: string;
  zone: string;
  registrationDate: string;
  guardianName?: string;
  progressionHistory: ProgressionEntry[];
}

export interface PostingRecord {
  year: number;
  school: string;
  role: string;
  lga?: string;
}

export interface TrainingRecord {
  year: number;
  programName: string;
  institution: string;
  certificationStatus: 'Completed' | 'In-Progress';
}

export interface PromotionEntry {
  year: number;
  gradeLevel: string; // e.g. GL 08, GL 12
  effectiveDate: string;
}

export interface AcademicAllocation {
  year: number;
  class: string;
  subject: string;
}

export interface Teacher {
  id: string;
  ptid: string; // Permanent Teacher ID
  name: string;
  firstName?: string;
  middleName?: string;
  surname?: string;
  gender: 'Male' | 'Female';
  dob: string;
  qualifications: string[]; // Support multiple
  subjectsTaught: string[]; // Support multiple
  employmentType: 'Permanent' | 'Contract' | 'Volunteer';
  deploymentStatus: 'Active' | 'Transferred' | 'Exited';
  schoolId: string;
  school: string;
  yearsOfService: number;
  photoUrl: string;
  biometricCaptured: boolean;
  state: string;
  zone: string;
  registrationDate: string;
  postingHistory: PostingRecord[];
  trainingHistory: TrainingRecord[];
  promotionHistory: PromotionEntry[];
  academicAllocations: AcademicAllocation[];
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  type: 'success' | 'warning' | 'info' | 'error';
}

export interface BulkUploadJob {
  id: string;
  timestamp: string;
  type: BulkUploadType;
  fileName: string;
  totalRows: number;
  validRows: number;
  status: 'pending' | 'completed' | 'failed';
  admin: string;
}

export interface RegistryData {
  id: string;
  firstName: string;
  middleName?: string;
  surname: string;
  peid: string;
  role: 'Student' | 'Teacher' | 'Infra';
  data: any;
}

export type BulkUploadType = 'Schools' | 'Teachers' | 'Students' | 'Infrastructure';

export interface BulkUploadRow {
  data: any;
  valid: boolean;
  errors: string[];
}