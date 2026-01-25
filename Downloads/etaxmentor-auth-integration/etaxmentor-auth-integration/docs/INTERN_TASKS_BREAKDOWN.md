# eTaxMentor Portal Development Tasks
## Intern Task Assignment Document

**Project:** eTaxMentor - Tax Filing & Management Platform  
**Date:** January 24, 2026  
**Technology Stack:** Next.js 16, React, TypeScript, Prisma, PostgreSQL, Tailwind CSS

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [User Portal Tasks](#user-portal-tasks)
3. [Admin Portal Tasks](#admin-portal-tasks)
4. [CA Portal Tasks](#ca-portal-tasks)
5. [Technical Guidelines](#technical-guidelines)
6. [Priority & Timeline](#priority--timeline)

---

## Project Overview

eTaxMentor is a comprehensive tax filing platform with three main portals:

| Portal | URL Path | Target Users |
|--------|----------|--------------|
| User Portal | `/dashboard/*` | End users filing taxes |
| Admin Portal | `/admin/*` | Platform administrators |
| CA Portal | `/ca/*` | Chartered Accountant experts |

### Project Structure
```
src/
├── app/
│   ├── dashboard/    # User Portal
│   ├── admin/        # Admin Portal
│   ├── ca/           # CA Portal
│   └── api/          # Backend APIs
├── components/
│   └── ui/           # Reusable UI components
├── lib/              # Utilities & helpers
├── contexts/         # React Context (Auth, etc.)
└── prisma/
    └── schema.prisma # Database schema
```

---

## User Portal Tasks

### Task 1: Documents Calendar UI

**File Location:** `src/app/dashboard/documents/page.tsx`

**Current State:**  
Documents are displayed in a basic list/grid view without date-based organization.

**Requirements:**

1. **Calendar View Toggle**
   - Add a toggle button to switch between List View and Calendar View
   - Calendar should show documents organized by date

2. **Date Organization Options**
   - View by Upload Date
   - View by Expiry Date (for documents with validity)

3. **Visual Indicators**
   - Highlight dates with multiple documents
   - Color-code expiring documents (red for expired, yellow for expiring soon)
   - Show document count badge on each date

4. **Interactions**
   - Click on a date to see all documents for that day
   - Modal/sidebar showing document details
   - Quick actions: View, Download, Delete

**Technical Implementation:**

```typescript
// Suggested component structure
interface CalendarDocument {
  id: string;
  name: string;
  uploadDate: Date;
  expiryDate?: Date;
  category: string;
}

// API Endpoint
GET /api/documents?view=calendar&month=2026-01
```

**Recommended Libraries:**
- `react-big-calendar` or `@fullcalendar/react`
- `date-fns` for date manipulation

---

### Task 2: Profile Section - Bank Details & ID Cards

**File Location:** `src/app/dashboard/profile/page.tsx`

**Current State:**  
Basic profile with name, email, and phone number only.

**Requirements:**

#### A. Bank Account Details Section

| Field | Type | Validation |
|-------|------|------------|
| Bank Name | Text | Required |
| Account Number | Number | Required, 9-18 digits |
| Confirm Account Number | Number | Must match |
| IFSC Code | Text | Required, format: ABCD0123456 |
| Account Holder Name | Text | Required |
| Account Type | Dropdown | Savings/Current |
| UPI ID | Text | Optional, format: name@bank |

**Display Rules:**
- Account number should be masked: `****1234`
- Show "Verified" badge if bank details are verified
- Allow edit with re-verification

#### B. ID Documents & Certificates Section

**For Individual Users:**

| Document | Required | Fields |
|----------|----------|--------|
| PAN Card | Yes | PAN Number, Upload Image |
| Aadhaar Card | Yes | Aadhaar Number (masked), Upload Image |
| Passport | No | Passport Number, Expiry Date, Upload Image |

**For Business Users:**

| Document | Required | Fields |
|----------|----------|--------|
| GST Certificate | Yes | GSTIN, Upload PDF |
| Business Registration | Yes | Registration Number, Upload PDF |
| Shop Establishment License | No | License Number, Validity, Upload PDF |

**Document Status Flow:**
```
Uploaded → Pending Review → Verified / Rejected
```

**Technical Implementation:**

```typescript
// Database Schema Addition (prisma/schema.prisma)
model BankDetails {
  id              String   @id @default(cuid())
  userId          String   @unique
  bankName        String
  accountNumber   String   // Encrypted
  ifscCode        String
  accountHolder   String
  accountType     String
  upiId           String?
  isVerified      Boolean  @default(false)
  user            User     @relation(fields: [userId], references: [id])
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

// API Endpoints
GET    /api/user/bank-details
POST   /api/user/bank-details
PATCH  /api/user/bank-details
DELETE /api/user/bank-details
```

---

## Admin Portal Tasks

### Task 1: Dashboard - Clean UI & Real-time Data

**File Location:** `src/app/admin/page.tsx`

**Current State:**  
Static/mock data with basic layout.

**Requirements:**

#### UI Improvements

1. **Stats Cards Row**
   ```
   ┌─────────────┬─────────────┬─────────────┬─────────────┐
   │ Total Users │ CA Experts  │ Total       │ Revenue     │
   │ 1,234       │ 56          │ Filings     │ ₹4,50,000   │
   │ ↑12% MTM    │ ↑5% MTM     │ 3,456       │ ↑18% MTM    │
   └─────────────┴─────────────┴─────────────┴─────────────┘
   ```

2. **Charts Section**
   - Line chart: Monthly filings trend
   - Pie chart: Filing types distribution (ITR vs GST)
   - Bar chart: Revenue by month

3. **Recent Activity Feed**
   - New user registrations
   - Filing submissions
   - Payment completions
   - CA assignments

4. **Quick Actions Panel**
   - View pending filings
   - Approve CA applications
   - Generate reports

#### Backend Integration

**API Endpoint:** `GET /api/admin/stats`

**Response Structure:**
```typescript
interface AdminStats {
  users: {
    total: number;
    newThisMonth: number;
    growthPercent: number;
  };
  caExperts: {
    total: number;
    active: number;
    pending: number;
  };
  filings: {
    total: number;
    pending: number;
    completed: number;
    byType: { itr: number; gst: number };
  };
  revenue: {
    total: number;
    thisMonth: number;
    growthPercent: number;
  };
  recentActivity: Activity[];
}
```

**Auto-refresh:** Implement polling every 30 seconds or use WebSocket for real-time updates.

---

### Task 2: Users Page - UI Fix & CRUD Operations

**File Location:** `src/app/admin/users/page.tsx`

**Requirements:**

#### UI Components

1. **Search & Filter Bar**
   ```
   ┌─────────────────────────────────────────────────────────┐
   │ 🔍 Search users...    [Status ▼] [Role ▼] [Date ▼]     │
   └─────────────────────────────────────────────────────────┘
   ```

2. **Data Table Columns**

   | Column | Sortable | Description |
   |--------|----------|-------------|
   | Checkbox | No | For bulk selection |
   | Name | Yes | User's full name |
   | Email | Yes | Email address |
   | Phone | No | Phone number |
   | Role | Yes | USER / CA_EXPERT / ADMIN |
   | Status | Yes | Active / Inactive / Suspended |
   | Filings | Yes | Number of filings |
   | Joined | Yes | Registration date |
   | Actions | No | View / Edit / Delete buttons |

3. **Pagination**
   - Show 10/25/50 items per page
   - Page numbers with prev/next buttons

#### CRUD Operations

**Create User:**
```
Modal Form:
- Name (required)
- Email (required, unique)
- Phone (required)
- Role (dropdown)
- Send welcome email (checkbox)
```

**View User:**
```
Side panel or modal showing:
- Full profile details
- Bank details (if added)
- Documents list
- Filing history
- Activity log
```

**Edit User:**
```
Same as create form with:
- Change status option
- Reset password option
- Add admin notes
```

**Delete User:**
```
Confirmation modal:
- Show user details
- Warn about data deletion
- Require typing "DELETE" to confirm
- Soft delete (mark as deleted, don't remove)
```

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/users` | List users with pagination |
| GET | `/api/admin/users/[id]` | Get single user details |
| POST | `/api/admin/users` | Create new user |
| PATCH | `/api/admin/users/[id]` | Update user |
| DELETE | `/api/admin/users/[id]` | Soft delete user |

**Query Parameters for GET /api/admin/users:**
```
?page=1
&limit=10
&search=john
&status=ACTIVE
&role=USER
&sortBy=createdAt
&sortOrder=desc
```

---

### Task 3: CA Experts Page - UI Fix & CRUD Operations

**File Location:** `src/app/admin/ca-experts/page.tsx`

**Requirements:**

#### Table Columns

| Column | Description |
|--------|-------------|
| Name | CA's full name |
| Email | Email address |
| Membership No. | ICAI Membership Number |
| Specialization | ITR / GST / Both |
| Clients | Number of assigned clients |
| Rating | Average rating (1-5 stars) |
| Status | Active / Pending / Suspended |
| Actions | View / Approve / Edit / Delete |

#### Special Features

1. **CA Approval Workflow**
   - New CA registration → Pending status
   - Admin reviews documents → Approve/Reject
   - Approved → CA becomes Active

2. **Document Verification**
   - CA Membership Certificate
   - Practice Certificate
   - ID Proof

3. **Performance Metrics**
   - Filings completed
   - Average rating
   - Response time
   - Client feedback

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/ca-experts` | List CA experts |
| GET | `/api/admin/ca-experts/[id]` | Get CA details |
| POST | `/api/admin/ca-experts` | Add/Invite CA |
| PATCH | `/api/admin/ca-experts/[id]` | Update/Approve CA |
| DELETE | `/api/admin/ca-experts/[id]` | Remove CA |

---

### Task 4: Filings Page - UI Fix & Real-time Data

**File Location:** `src/app/admin/filings/page.tsx`

**Requirements:**

#### Tabs Structure
```
[ All Filings | ITR Filings | GST Filings | Pending | Completed ]
```

#### Table Columns

| Column | Description |
|--------|-------------|
| Filing ID | Unique identifier (e.g., ITR-2026-001) |
| User | Client name with link to profile |
| Type | ITR-1 / ITR-2 / GSTR-1 / GSTR-3B |
| Assessment Year | 2025-26, 2024-25, etc. |
| Status | Draft / Submitted / In Review / Completed |
| Assigned CA | CA name or "Unassigned" |
| Submitted | Submission date |
| Deadline | Due date with countdown |
| Actions | View / Assign / Download |

#### Status Badges

```
Draft      → Gray badge
Submitted  → Blue badge
In Review  → Yellow badge
Completed  → Green badge
Rejected   → Red badge
```

#### Bulk Actions

- Assign to CA (select multiple filings)
- Export to CSV/Excel
- Mark as priority

#### API Endpoint

```
GET /api/admin/filings
  ?type=ITR|GST
  &status=PENDING|COMPLETED
  &assignedTo=ca_id
  &dateFrom=2026-01-01
  &dateTo=2026-01-31
```

---

### Task 5: Reports Page - UI Fix & Real-time Data

**File Location:** `src/app/admin/reports/page.tsx`

**Requirements:**

#### Report Types

1. **Revenue Report**
   - Daily/Weekly/Monthly breakdown
   - Payment method distribution
   - Revenue by service type

2. **Filings Report**
   - Filing count by type
   - Status distribution
   - CA-wise filing count

3. **User Growth Report**
   - New registrations over time
   - User retention rate
   - Active vs Inactive users

4. **CA Performance Report**
   - Filings per CA
   - Average completion time
   - Client ratings

#### UI Components

1. **Date Range Picker**
   ```
   From: [Jan 01, 2026]  To: [Jan 31, 2026]  [Apply]
   ```

2. **Chart Types**
   - Line charts for trends
   - Bar charts for comparisons
   - Pie charts for distributions
   - Tables for detailed data

3. **Export Options**
   - Download as PDF
   - Download as Excel
   - Download as CSV

#### API Endpoint

```
GET /api/admin/reports
  ?type=revenue|filings|users|ca-performance
  &period=daily|weekly|monthly
  &from=2026-01-01
  &to=2026-01-31
```

---

### Task 6: Settings Page - UI Fix & Backend

**File Location:** `src/app/admin/settings/page.tsx`

**Requirements:**

#### Settings Sections

1. **General Settings**
   - Platform Name
   - Contact Email
   - Support Phone
   - Business Address

2. **Pricing Configuration**
   | Service | Price (₹) |
   |---------|-----------|
   | ITR-1 Filing | 499 |
   | ITR-2 Filing | 999 |
   | ITR-3 Filing | 1,499 |
   | GSTR-1 Filing | 299 |
   | GSTR-3B Filing | 299 |
   | CA Consultation | 500/hr |

3. **Email Templates**
   - Welcome Email
   - Filing Confirmation
   - Payment Receipt
   - Password Reset

4. **Integration Settings**
   - Razorpay API Keys (Test/Live)
   - 2Factor SMS API Key
   - Email SMTP Settings

5. **System Settings**
   - Maintenance Mode
   - New Registrations (Enable/Disable)
   - CA Applications (Enable/Disable)

#### Database Schema

```prisma
model SystemSettings {
  id        String   @id @default(cuid())
  key       String   @unique
  value     String
  type      String   // string, number, boolean, json
  category  String   // general, pricing, email, integration
  updatedAt DateTime @updatedAt
}
```

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/settings` | Get all settings |
| GET | `/api/admin/settings/[category]` | Get category settings |
| PATCH | `/api/admin/settings` | Update settings |

---

## CA Portal Tasks

### Task 1: Dashboard - Clean UI & Real-time Data

**File Location:** `src/app/ca/page.tsx`

**Requirements:**

#### Dashboard Layout

```
┌─────────────────────────────────────────────────────────────┐
│  Welcome, CA Rajesh Kumar!                                  │
│  Membership: 123456 | Specialization: ITR & GST            │
└─────────────────────────────────────────────────────────────┘

┌──────────────┬──────────────┬──────────────┬──────────────┐
│ My Clients   │ Pending      │ Completed    │ This Month   │
│ 24           │ Filings      │ This Month   │ Earnings     │
│              │ 8            │ 15           │ ₹12,500      │
└──────────────┴──────────────┴──────────────┴──────────────┘

┌─────────────────────────────┬─────────────────────────────┐
│ Upcoming Deadlines          │ Recent Activity             │
│ ─────────────────────       │ ─────────────────────       │
│ • ITR-001 - Jan 25          │ • Filed ITR for Amit        │
│ • GST-045 - Jan 28          │ • New client assigned       │
│ • ITR-089 - Jan 31          │ • Payment received          │
└─────────────────────────────┴─────────────────────────────┘
```

#### API Endpoint

```
GET /api/ca/stats
```

**Response:**
```typescript
interface CADashboardStats {
  profile: {
    name: string;
    membershipNo: string;
    specialization: string[];
  };
  clients: {
    total: number;
    active: number;
  };
  filings: {
    pending: number;
    inProgress: number;
    completedThisMonth: number;
  };
  earnings: {
    thisMonth: number;
    lastMonth: number;
    total: number;
  };
  upcomingDeadlines: Filing[];
  recentActivity: Activity[];
}
```

---

### Task 2: My Clients Page - UI Fix & Backend

**File Location:** `src/app/ca/clients/page.tsx`

**Requirements:**

#### Client Cards View

```
┌─────────────────────────────────────────────────────────────┐
│ 🔍 Search clients...                    [All ▼] [Sort ▼]   │
└─────────────────────────────────────────────────────────────┘

┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│ 👤 Amit Sharma   │  │ 👤 Priya Singh   │  │ 👤 Raj Patel     │
│ amit@email.com   │  │ priya@email.com  │  │ raj@email.com    │
│ ──────────────── │  │ ──────────────── │  │ ──────────────── │
│ Active Filings: 2│  │ Active Filings: 1│  │ Active Filings: 0│
│ Last Active: 2d  │  │ Last Active: 5h  │  │ Last Active: 1w  │
│ [View Profile]   │  │ [View Profile]   │  │ [View Profile]   │
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

#### Client Detail View

When clicking on a client, show:
- Personal Information
- Contact Details
- Documents uploaded
- Filing history
- Communication history

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/ca/clients` | List assigned clients |
| GET | `/api/ca/clients/[id]` | Client details |
| GET | `/api/ca/clients/[id]/filings` | Client's filings |
| GET | `/api/ca/clients/[id]/documents` | Client's documents |

---

### Task 3: Filings Page - UI Fix & Real-time Data

**File Location:** `src/app/ca/filings/page.tsx`

**Requirements:**

#### Tabs

```
[ All (25) | Pending (8) | In Progress (5) | Completed (12) ]
```

#### Filing Card

```
┌─────────────────────────────────────────────────────────────┐
│ ITR-2026-0045                                    [Pending]  │
│ ─────────────────────────────────────────────────────────── │
│ Client: Amit Sharma                                         │
│ Type: ITR-1 (Salaried)                                      │
│ Assessment Year: 2025-26                                    │
│ Submitted: Jan 20, 2026                                     │
│ Deadline: Jan 31, 2026 (7 days remaining)                   │
│ ─────────────────────────────────────────────────────────── │
│ [View Documents]  [Start Review]  [Request Info]            │
└─────────────────────────────────────────────────────────────┘
```

#### Actions Available

- **Start Review:** Change status to "In Progress"
- **Request Info:** Send message to client for missing documents
- **Mark Complete:** Change status to "Completed"
- **Add Notes:** Internal notes for reference

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/ca/filings` | List assigned filings |
| GET | `/api/ca/filings/[id]` | Filing details |
| PATCH | `/api/ca/filings/[id]` | Update status/notes |
| POST | `/api/ca/filings/[id]/request-info` | Request documents |

---

### Task 4: Calendar Page - UI Fix & Real-time Data

**File Location:** `src/app/ca/calendar/page.tsx`

**Requirements:**

#### Calendar Features

1. **Views**
   - Month view (default)
   - Week view
   - Day view
   - Agenda/List view

2. **Event Types with Colors**
   | Event Type | Color |
   |------------|-------|
   | Filing Deadline | Red |
   | Client Meeting | Blue |
   | Tax Due Date | Orange |
   | Personal Reminder | Green |

3. **Event Actions**
   - Click to view details
   - Drag to reschedule
   - Quick add event

4. **Statutory Deadlines (Auto-populated)**
   - ITR Filing Due Dates
   - GST Filing Due Dates
   - Advance Tax Due Dates

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/ca/calendar` | Get events |
| POST | `/api/ca/calendar` | Create event |
| PATCH | `/api/ca/calendar/[id]` | Update event |
| DELETE | `/api/ca/calendar/[id]` | Delete event |

---

### Task 5: My Earnings Page - UI Fix & Backend

**File Location:** `src/app/ca/earnings/page.tsx`

**Requirements:**

#### Earnings Summary

```
┌─────────────────────────────────────────────────────────────┐
│                    EARNINGS OVERVIEW                        │
├──────────────────┬──────────────────┬──────────────────────┤
│ This Month       │ Last Month       │ Total Earnings       │
│ ₹12,500          │ ₹9,800           │ ₹85,600              │
│ ↑27% from last   │                  │ Since Jan 2025       │
└──────────────────┴──────────────────┴──────────────────────┘
```

#### Monthly Trend Chart

Line chart showing earnings over the last 12 months

#### Transaction History Table

| Date | Filing ID | Client | Service | Amount | Status |
|------|-----------|--------|---------|--------|--------|
| Jan 22 | ITR-045 | Amit | ITR-1 | ₹350 | Paid |
| Jan 20 | GST-089 | Priya | GSTR-3B | ₹200 | Paid |
| Jan 18 | ITR-042 | Raj | ITR-2 | ₹700 | Pending |

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/ca/earnings` | Earnings summary |
| GET | `/api/ca/earnings/transactions` | Transaction list |
| GET | `/api/ca/earnings/export` | Export to Excel |

---

### Task 6: Settings Page - UI Fix & Backend

**File Location:** `src/app/ca/settings/page.tsx` (Create if not exists)

**Requirements:**

#### Settings Sections

1. **Profile Settings**
   - Display Name
   - Phone Number
   - Profile Photo
   - Bio/Description

2. **Professional Details**
   - Membership Number (read-only)
   - Specializations (checkboxes)
   - Years of Experience
   - Qualifications

3. **Bank Details** (for receiving payments)
   - Bank Name
   - Account Number
   - IFSC Code
   - UPI ID

4. **Notification Preferences**
   - Email notifications
   - SMS notifications
   - New assignment alerts
   - Deadline reminders

5. **Availability Settings**
   - Working hours
   - Available days
   - Vacation mode (pause new assignments)

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/ca/profile` | Get CA profile |
| PATCH | `/api/ca/profile` | Update profile |
| GET | `/api/ca/settings` | Get preferences |
| PATCH | `/api/ca/settings` | Update preferences |

---

## Technical Guidelines

### Code Standards

1. **TypeScript**
   - Use strict typing
   - Define interfaces for all data structures
   - Avoid `any` type

2. **Components**
   - Use functional components with hooks
   - Keep components small and focused
   - Use existing UI components from `/src/components/ui/`

3. **API Routes**
   - Follow RESTful conventions
   - Use proper HTTP status codes
   - Include error handling

4. **Database**
   - Always use Prisma for database operations
   - Run `npx prisma generate` after schema changes
   - Run `npx prisma db push` to sync schema

### Authentication

- JWT tokens stored in `auth-token` cookie
- Use `getCurrentUser()` from `/src/lib/auth.ts` in API routes
- Check user role for authorization

### UI Components Available

```typescript
import { Button, Input, Card, CardContent } from '@/components/ui'
```

### Styling

- Use Tailwind CSS classes
- Primary color: `#1E3A8A` (blue-800)
- Accent color: `#3B82F6` (blue-500)
- Use responsive classes: `sm:`, `md:`, `lg:`

---

## Priority & Timeline

### Week 1: Foundation (High Priority)
- [ ] Admin Dashboard with real data
- [ ] Admin Users Page CRUD
- [ ] CA Dashboard with real data

### Week 2: Core Features
- [ ] Admin CA Experts Page CRUD
- [ ] CA Filings Page
- [ ] CA Clients Page

### Week 3: Enhanced Features
- [ ] Admin Filings Page
- [ ] CA Calendar
- [ ] User Profile enhancements

### Week 4: Analytics & Polish
- [ ] Admin Reports
- [ ] CA Earnings
- [ ] Settings pages (all portals)
- [ ] User Documents Calendar

---

## Getting Started

1. **Setup Development Environment**
   ```bash
   cd etaxmentor-app
   npm install
   npx prisma generate
   npm run dev
   ```

2. **Access the Application**
   - User Portal: http://localhost:3000/dashboard
   - Admin Portal: http://localhost:3000/admin
   - CA Portal: http://localhost:3000/ca

3. **Test Accounts** (check with team for credentials)
   - Admin: admin@etaxmentor.com
   - CA: ca@etaxmentor.com
   - User: user@etaxmentor.com

---

## Questions & Support

For any questions or clarifications, please contact:
- Project Lead: [Name]
- Technical Lead: [Name]

---

*Document Version: 1.0*  
*Last Updated: January 24, 2026*
