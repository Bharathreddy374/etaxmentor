# User Portal Test Checklist

**Project:** eTaxMentor  
**Module:** User Portal  
**Date:** _____________  
**Tester:** _____________

---

## Test Environment
- [ ] Application running on localhost:3000
- [ ] Database connected (Neon PostgreSQL)
- [ ] Test user account created

---

## 1. Authentication

### 1.1 Registration
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 1.1.1 | Valid Registration | Go to `/register`, fill all fields correctly, complete CAPTCHA, submit | Account created, redirected to login | | |
| 1.1.2 | Duplicate Email | Try registering with existing email | Error: "Email already registered" | | |
| 1.1.3 | Invalid Email Format | Enter invalid email (e.g., "test@") | Validation error shown | | |
| 1.1.4 | Weak Password | Enter password < 8 characters | Validation error shown | | |
| 1.1.5 | Password Mismatch | Enter different passwords in password & confirm fields | Validation error shown | | |
| 1.1.6 | CAPTCHA Required | Submit form without completing CAPTCHA | Error: CAPTCHA required | | |

### 1.2 Login
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 1.2.1 | Valid Login | Enter correct email/password, complete CAPTCHA | Redirected to dashboard | | |
| 1.2.2 | Invalid Password | Enter wrong password | Error: "Invalid credentials" | | |
| 1.2.3 | Non-existent User | Enter unregistered email | Error: "Invalid credentials" | | |
| 1.2.4 | Empty Fields | Submit with empty email/password | Validation errors shown | | |

### 1.3 Two-Factor Authentication (2FA)
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 1.3.1 | Enable 2FA | Go to Settings → Enable 2FA | OTP sent to phone | | |
| 1.3.2 | Login with 2FA | Login with 2FA enabled account | OTP input screen shown | | |
| 1.3.3 | Valid OTP | Enter correct OTP | Login successful, redirected to dashboard | | |
| 1.3.4 | Invalid OTP | Enter wrong OTP | Error: "Invalid OTP" | | |
| 1.3.5 | Resend OTP | Click "Resend OTP" | New OTP sent | | |
| 1.3.6 | Disable 2FA | Go to Settings → Disable 2FA | 2FA disabled, direct login works | | |

### 1.4 Logout
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 1.4.1 | Logout | Click logout button | Redirected to login page | | |
| 1.4.2 | Session Cleared | After logout, try accessing /dashboard | Redirected to login | | |

---

## 2. User Dashboard

### 2.1 Dashboard Home
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 2.1.1 | Dashboard Load | Navigate to /dashboard | Dashboard loads with stats | | |
| 2.1.2 | User Name Display | Check header | Logged-in user's name shown | | |
| 2.1.3 | Quick Actions | Check action buttons | All quick action buttons visible | | |
| 2.1.4 | Recent Activity | Check activity section | Recent activities displayed | | |

---

## 3. Documents Module

### 3.1 Document List (Grid View)
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 3.1.1 | View Documents | Go to /dashboard/documents | Document list displayed in grid | | |
| 3.1.2 | Search Documents | Type in search box | Documents filtered by name | | |
| 3.1.3 | Filter by Status | Select status filter | Only matching documents shown | | |
| 3.1.4 | Filter by Type | Select type filter | Only matching documents shown | | |
| 3.1.5 | Filter by Year | Select year filter | Only matching documents shown | | |
| 3.1.6 | View Document Details | Click on a document | Document details modal opens | | |
| 3.1.7 | Download Document | Click download button | File downloads correctly | | |
| 3.1.8 | Delete Document | Click delete on non-verified doc | Document deleted | | |
| 3.1.9 | Cannot Delete Verified | Try deleting verified document | Delete button not shown or disabled | | |

### 3.2 Document List (Calendar View)
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 3.2.1 | Switch to Calendar | Click Calendar view icon | Calendar view displayed | | |
| 3.2.2 | Previous Month | Click left arrow | Previous month shown | | |
| 3.2.3 | Next Month | Click right arrow | Next month shown | | |
| 3.2.4 | Today Button | Click "Today" button | Current month shown, today highlighted | | |
| 3.2.5 | View by Upload Date | Select "Upload Date" | Documents shown by upload date | | |
| 3.2.6 | View by Expiry Date | Select "Expiry Date" | Documents shown by expiry date | | |
| 3.2.7 | Click Date with Docs | Click on a date with documents | Modal shows documents for that date | | |
| 3.2.8 | Document Colors | Check document indicators | Correct colors (purple/green/yellow/red) | | |
| 3.2.9 | Switch Back to Grid | Click Grid view icon | Grid view displayed | | |

### 3.3 Document Upload
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 3.3.1 | Upload Page Load | Go to /dashboard/documents/upload | Upload form displayed | | |
| 3.3.2 | Select Document Type | Choose type from dropdown | Type selected | | |
| 3.3.3 | Select File | Click browse, select PDF/image | File name shown | | |
| 3.3.4 | Upload Valid File | Fill form, click upload | Document uploaded, redirected to list | | |
| 3.3.5 | Invalid File Type | Try uploading .exe file | Error: Invalid file type | | |
| 3.3.6 | File Too Large | Try uploading >10MB file | Error: File size exceeded | | |
| 3.3.7 | Missing Required Fields | Submit without required fields | Validation errors shown | | |

---

## 4. Profile Module

### 4.1 Personal Information Tab
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 4.1.1 | Profile Load | Go to /dashboard/profile | Profile page with tabs displayed | | |
| 4.1.2 | View Personal Info | Check Personal Info tab | User details shown | | |
| 4.1.3 | Edit Mode | Click "Edit" button | Fields become editable | | |
| 4.1.4 | Update Name | Change name, save | Name updated successfully | | |
| 4.1.5 | Update Phone | Change phone, save | Phone updated successfully | | |
| 4.1.6 | Email Not Editable | Check email field | Email field is disabled | | |
| 4.1.7 | Cancel Edit | Click Cancel while editing | Changes discarded, view mode restored | | |
| 4.1.8 | Update Address | Fill address fields, save | Address saved | | |
| 4.1.9 | Update PAN | Enter valid PAN, save | PAN saved (uppercase) | | |
| 4.1.10 | Invalid PAN Format | Enter invalid PAN | Validation error or saved as entered | | |

### 4.2 Bank Details Tab
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 4.2.1 | Empty State | Go to Bank Details tab (new user) | "No Bank Details" message shown | | |
| 4.2.2 | Add Bank Account | Click "Add Bank Account" | Form displayed | | |
| 4.2.3 | Fill All Fields | Enter bank name, account, IFSC, etc. | Fields accept input | | |
| 4.2.4 | Valid IFSC | Enter valid IFSC (e.g., SBIN0001234) | Accepted | | |
| 4.2.5 | Invalid IFSC | Enter invalid IFSC format | Error: Invalid IFSC | | |
| 4.2.6 | Save Bank Details | Click Save | Bank details saved, view mode shown | | |
| 4.2.7 | Masked Account Number | View saved bank details | Account number masked (****1234) | | |
| 4.2.8 | Show Account Number | Click eye icon | Full account number shown | | |
| 4.2.9 | Hide Account Number | Click eye-off icon | Account number masked again | | |
| 4.2.10 | Edit Bank Details | Click Edit, modify, save | Changes saved | | |
| 4.2.11 | Delete Bank Details | Click Delete, confirm | Bank details removed | | |
| 4.2.12 | UPI ID (Optional) | Add/update UPI ID | UPI ID saved | | |

### 4.3 ID Documents Tab
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 4.3.1 | Empty State | Go to ID Documents tab (new user) | "No Documents" message shown | | |
| 4.3.2 | Upload Form Visible | Check upload section | Document type dropdown, file input visible | | |
| 4.3.3 | Upload PAN Card | Select PAN Card, choose file, upload | Document uploaded, shown in list | | |
| 4.3.4 | Upload Aadhaar | Select Aadhaar, choose file, upload | Document uploaded | | |
| 4.3.5 | Upload Passport | Select Passport, choose file, upload | Document uploaded | | |
| 4.3.6 | Upload Driving License | Select Driving License, upload | Document uploaded | | |
| 4.3.7 | Upload Voter ID | Select Voter ID, upload | Document uploaded | | |
| 4.3.8 | Upload GST Certificate | Select GST Certificate, upload | Document uploaded | | |
| 4.3.9 | Upload Business Reg | Select Business Registration, upload | Document uploaded | | |
| 4.3.10 | Upload Form 16 | Select Form 16, upload | Document uploaded | | |
| 4.3.11 | Upload TAN Card | Select TAN Card, upload | Document uploaded | | |
| 4.3.12 | Upload Employee ID | Select Employee ID Card, upload | Document uploaded | | |
| 4.3.13 | Duplicate Type | Try uploading same type again | Type shows "Already uploaded" | | |
| 4.3.14 | Document Number | Enter document number with upload | Number saved and displayed | | |
| 4.3.15 | Status Display | Check uploaded document | Status badge shown (Pending) | | |
| 4.3.16 | Delete Pending Doc | Click delete on pending document | Document deleted | | |
| 4.3.17 | Invalid File Type | Try uploading .doc file | Error: Invalid file type | | |
| 4.3.18 | File Size Limit | Try uploading >5MB file | Error: File size exceeded | | |

---

## 5. Settings Module

### 5.1 Settings Page
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 5.1.1 | Settings Load | Go to /dashboard/settings | Settings page displayed | | |
| 5.1.2 | 2FA Toggle Visible | Check security section | 2FA toggle/button visible | | |
| 5.1.3 | Enable 2FA | Click Enable 2FA | OTP sent, verification UI shown | | |
| 5.1.4 | Verify & Enable | Enter OTP, confirm | 2FA enabled message | | |
| 5.1.5 | Disable 2FA | Click Disable 2FA | 2FA disabled | | |

---

## 6. Navigation & UI

### 6.1 Sidebar Navigation
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 6.1.1 | Dashboard Link | Click Dashboard | Navigates to /dashboard | | |
| 6.1.2 | Documents Link | Click Documents | Navigates to /dashboard/documents | | |
| 6.1.3 | Profile Link | Click Profile | Navigates to /dashboard/profile | | |
| 6.1.4 | Settings Link | Click Settings | Navigates to /dashboard/settings | | |
| 6.1.5 | Active State | Check current page link | Active link highlighted | | |

### 6.2 Responsive Design
| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 6.2.1 | Desktop View | View on 1920x1080 | Layout correct | | |
| 6.2.2 | Tablet View | View on 768px width | Layout adapts | | |
| 6.2.3 | Mobile View | View on 375px width | Mobile layout, menu works | | |

---

## 7. Error Handling

| # | Test Case | Steps | Expected Result | Pass/Fail | Notes |
|---|-----------|-------|-----------------|-----------|-------|
| 7.1 | Network Error | Disconnect internet, try action | Appropriate error message | | |
| 7.2 | Session Expired | Wait for session timeout | Redirected to login | | |
| 7.3 | 404 Page | Navigate to invalid URL | 404 page shown | | |
| 7.4 | API Error | Simulate server error | User-friendly error message | | |

---

## Test Summary

| Module | Total Tests | Passed | Failed | Blocked |
|--------|-------------|--------|--------|---------|
| Authentication | 16 | | | |
| Dashboard | 4 | | | |
| Documents | 18 | | | |
| Profile | 29 | | | |
| Settings | 5 | | | |
| Navigation & UI | 8 | | | |
| Error Handling | 4 | | | |
| **TOTAL** | **84** | | | |

---

## Issues Found

| # | Module | Test Case # | Issue Description | Severity | Status |
|---|--------|-------------|-------------------|----------|--------|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |

**Severity Levels:** Critical | High | Medium | Low

---

## Sign-Off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Tester | | | |
| Developer | | | |
| Reviewer | | | |

---

## Notes
- Ensure test data is cleaned up after testing
- Report any performance issues observed
- Take screenshots of failed tests
