# EDMP - Education Data & Monitoring Platform

## 🇳🇬 Project Overview
The **Education Data & Monitoring Platform (EDMP)** is an integrated digital solution designed to modernize educational data management and decision-making across **North Central Nigeria**. It addresses the challenges of fragmented data by providing a unified, real-time system for tracking students, teachers, and school infrastructure.

## 🚀 Core Mission
To provide a transparent, evidence-based foundation for educational planning through:
- **Biometric Identification**: Eliminating "ghost" records via unique Permanent Education IDs (PEID).
- **Spatial Intelligence**: Mapping every school to identify underserved regions.
- **Predictive Analytics**: Identifying at-risk students before they drop out.
- **Offline Resilience**: Ensuring data capture is possible in remote areas with limited connectivity.

## 🛠 Tech Stack
- **Frontend**: React 19 (Hooks, Functional Components)
- **Styling**: Tailwind CSS (Nigerian Brand Colors: `#008751`, `#00643A`)
- **Visualizations**: Recharts (Dynamic Bar, Pie, and Area charts)
- **AI Engine**: Google Gemini API (`gemini-2.5-flash`) for automated insights.
- **Reporting**: jsPDF & jsPDF-AutoTable for document generation.
- **Storage**: LocalStorage for offline queue management.

## 📱 Key Modules

### 1. Student & Teacher Registry
- **PEID Generation**: Automatic generation of unique IDs based on Zone-State-LGA-Role-Timestamp.
- **Biometric Capture**: Simulated capture interface for fingerprinting and passport uploads.
- **History Tracking**: Comprehensive logs of academic and employment history.

### 2. School Geo-Locator
- Interactive mapping of educational institutions across North Central Nigeria.
- Infrastructure tracking (Electricity, Water, Classroom count, Toilet facilities).
- Spatial visualization of student-to-teacher ratios.

### 3. Early-Warning System (EWS)
- Algorithmic detection of "At-Risk" students based on:
  - **Attendance Thresholds**: Flags students falling below 75% attendance.
  - **Performance Trends**: Monitors dips in academic results.
- Automated notification triggers for Data Officers.

### 4. AI-Powered Insights
- Uses the **Gemini API** to analyze complex datasets.
- Generates natural language summaries of enrollment trends and resource disparities.
- Provides actionable recommendations for policymakers.

### 5. Offline Synchronization
- Built-in queue system that stores records locally when the internet is unavailable.
- Automatic background syncing when connectivity is restored.
- Audit logs to track all synchronization events.

## 👥 User Roles & Permissions

| Feature | Super Admin | Administrator | Data Officer |
| :--- | :---: | :---: | :---: |
| View Dashboards | ✅ | ✅ | ✅ |
| Register Records | ✅ | ✅ | ✅ |
| Geo-Locator Map | ✅ | ✅ | ✅ |
| Access Reports | ✅ | ✅ | ❌ |
| At-Risk List | ✅ | ✅ | ❌ |
| User Management | ✅ | ❌ | ❌ |
| Audit Logs | ✅ | ✅ | ❌ |
| Sync Management | ✅ | ✅ | ✅ (Auto) |

## 📊 Data Model
The system uses a hierarchical data structure starting from the **Zone** level down to individual **Wards** and **Schools**, ensuring that data can be aggregated at any administrative level.

## 🛡 Security & Compliance
- **Audit Logging**: Every sensitive action (login, registration, sync, export) is recorded with a timestamp and user ID.
- **Role-Based Access Control (RBAC)**: Strict view filtering based on user role to protect sensitive student data.
- **Biometric Verification**: Ensures the physical presence of students/teachers during registration.

---
*Developed by Asterverse ISAS for the North Central Nigeria Education Initiative.*