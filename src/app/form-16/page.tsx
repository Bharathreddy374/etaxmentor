"use client";

import React, { useState } from 'react';
import { FileText, Upload, Download, CheckCircle, AlertCircle, Home, BookOpen, FileCheck, Info } from 'lucide-react';
import './tds-portal.css';

const TDSPortal = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    companyName: '',
    gstin: ''
  });
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setUploadError('Please upload a PDF file only');
        setUploadFile(null);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setUploadError('File size must be less than 5MB');
        setUploadFile(null);
        return;
      }
      setUploadFile(file);
      setUploadError('');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.fullName || !formData.mobile || !formData.companyName) {
      setUploadError('Please fill all required fields');
      return;
    }
    if (!uploadFile) {
      setUploadError('Please upload a file');
      return;
    }
    setUploadSuccess(true);
    setUploadError('');
    setTimeout(() => {
      setUploadSuccess(false);
      setFormData({ fullName: '', mobile: '', companyName: '', gstin: '' });
      setUploadFile(null);
    }, 3000);
  };

  const renderHome = () => (
    <div className="space-y-8">
      <div className="hero-banner">
        <h1 className="hero-title">TDS Certificate Management Portal</h1>
        <p className="hero-subtitle">Your comprehensive guide to understanding and managing TDS certificates</p>
      </div>

      <div className="card-grid">
        <div className="info-card card-blue">
          <FileText className="card-icon" />
          <h3 className="card-title">Form 16</h3>
          <p className="card-description">Certificate for salary income issued by employers</p>
          <button onClick={() => setActiveTab('form16')} className="card-link card-link-blue">Learn More →</button>
        </div>

        <div className="info-card card-green">
          <FileCheck className="card-icon" />
          <h3 className="card-title">Form 16A</h3>
          <p className="card-description">Certificate for non-salary income like fees, rent, interest</p>
          <button onClick={() => setActiveTab('form16a')} className="card-link card-link-green">Learn More →</button>
        </div>

        <div className="info-card card-purple">
          <Download className="card-icon" />
          <h3 className="card-title">TRACES Guide</h3>
          <p className="card-description">Step-by-step guide to download certificates</p>
          <button onClick={() => setActiveTab('traces')} className="card-link card-link-purple">View Guide →</button>
        </div>
      </div>

      <div className="disclaimer-box">
        <div className="disclaimer-content">
          <AlertCircle className="disclaimer-icon" />
          <div>
            <p className="disclaimer-title">Important Disclaimer</p>
            <p className="disclaimer-text">This portal is for informational and internal use only and is not affiliated with the Income Tax Department of India or TRACES.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderForm16 = () => (
    <div className="space-y-6">
      <div className="content-card">
        <h2 className="section-title">What is Form 16?</h2>
        
        <div className="prose-content">
          <p className="lead-text">Form 16 is a TDS certificate issued by employers to salaried employees, certifying the tax deducted at source from their salary income.</p>
          
          <div className="feature-box feature-box-blue">
            <h3 className="feature-title">Key Features</h3>
            <ul className="feature-list">
              <li className="feature-item">
                <CheckCircle className="feature-icon" />
                <span><strong>Income Type:</strong> Issued for salary income only</span>
              </li>
              <li className="feature-item">
                <CheckCircle className="feature-icon" />
                <span><strong>Issued By:</strong> Your employer/company</span>
              </li>
              <li className="feature-item">
                <CheckCircle className="feature-icon" />
                <span><strong>Generated From:</strong> Based on Form 24Q filed by employer</span>
              </li>
              <li className="feature-item">
                <CheckCircle className="feature-icon" />
                <span><strong>Frequency:</strong> Issued once per financial year (after year-end)</span>
              </li>
            </ul>
          </div>

          <div className="parts-grid">
            <div className="part-card part-a">
              <h4 className="part-title">Part A</h4>
              <ul className="part-list">
                <li>• Employer details (Name, TAN)</li>
                <li>• Employee details (Name, PAN)</li>
                <li>• Tax deducted amount</li>
                <li>• Tax deposited details</li>
                <li>• Challan information</li>
              </ul>
            </div>

            <div className="part-card part-b">
              <h4 className="part-title">Part B</h4>
              <ul className="part-list">
                <li>• Salary breakup details</li>
                <li>• Allowances and perquisites</li>
                <li>• Deductions under Chapter VI-A</li>
                <li>• Tax computation</li>
                <li>• Relief under section 89</li>
              </ul>
            </div>
          </div>

          <div className="benefits-box">
            <h3 className="benefits-title">Benefits of Form 16</h3>
            <ul className="benefits-grid">
              <li className="benefit-item">
                <CheckCircle className="benefit-icon" />
                <span>Proof of income and tax payment</span>
              </li>
              <li className="benefit-item">
                <CheckCircle className="benefit-icon" />
                <span>Mandatory for ITR filing</span>
              </li>
              <li className="benefit-item">
                <CheckCircle className="benefit-icon" />
                <span>Required for loan applications</span>
              </li>
              <li className="benefit-item">
                <CheckCircle className="benefit-icon" />
                <span>Needed for visa processing</span>
              </li>
              <li className="benefit-item">
                <CheckCircle className="benefit-icon" />
                <span>Official tax compliance document</span>
              </li>
              <li className="benefit-item">
                <CheckCircle className="benefit-icon" />
                <span>Helps claim tax refunds</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderForm16A = () => (
    <div className="space-y-6">
      <div className="content-card">
        <h2 className="section-title">What is Form 16A?</h2>
        
        <div className="prose-content">
          <p className="lead-text">Form 16A is a TDS certificate issued for tax deducted on non-salary income such as professional fees, interest, rent, commission, and other payments.</p>
          
          <div className="feature-box feature-box-green">
            <h3 className="feature-title">Key Features</h3>
            <ul className="feature-list">
              <li className="feature-item">
                <CheckCircle className="feature-icon-green" />
                <span><strong>Income Type:</strong> Non-salary income (fees, rent, interest, commission, etc.)</span>
              </li>
              <li className="feature-item">
                <CheckCircle className="feature-icon-green" />
                <span><strong>Issued By:</strong> Deductor (client/payer)</span>
              </li>
              <li className="feature-item">
                <CheckCircle className="feature-icon-green" />
                <span><strong>Generated From:</strong> Based on Form 26Q / 27Q filed by deductor</span>
              </li>
              <li className="feature-item">
                <CheckCircle className="feature-icon-green" />
                <span><strong>Frequency:</strong> Issued quarterly (Q1, Q2, Q3, Q4)</span>
              </li>
            </ul>
          </div>

          <div className="info-card-single">
            <h4 className="info-card-title">Information in Form 16A</h4>
            <ul className="info-list">
              <li>• Deductor details (Name, TAN, PAN)</li>
              <li>• Deductee details (Name, PAN)</li>
              <li>• Amount paid/credited</li>
              <li>• TDS deducted amount</li>
              <li>• Date of deduction</li>
              <li>• Challan details (BSR Code, Date, Serial Number)</li>
              <li>• Financial year and quarter</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="content-card">
        <h3 className="section-title-sm">Who Gets Which Certificate?</h3>
        
        <div className="table-container">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Income Type</th>
                <th>Certificate</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Salary</td>
                <td><span className="badge badge-blue">Form 16</span></td>
                <td>For salaried employees</td>
              </tr>
              <tr>
                <td>Professional Fees</td>
                <td><span className="badge badge-green">Form 16A</span></td>
                <td>Consultants, contractors, freelancers</td>
              </tr>
              <tr>
                <td>Interest Income</td>
                <td><span className="badge badge-green">Form 16A</span></td>
                <td>FD, savings interest</td>
              </tr>
              <tr>
                <td>Rent Income</td>
                <td><span className="badge badge-green">Form 16A</span></td>
                <td>Property rent payments</td>
              </tr>
              <tr>
                <td>Commission</td>
                <td><span className="badge badge-green">Form 16A</span></td>
                <td>Agent commission, brokerage</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderTraces = () => (
    <div className="space-y-6">
      <div className="content-card">
        <h2 className="section-title">Download Certificates from TRACES</h2>
        
        <div className="info-banner">
          <p>TRACES (TDS Reconciliation Analysis and Correction Enabling System) is the official portal of the Income Tax Department for downloading TDS certificates.</p>
        </div>

        <div className="steps-container">
          {[
            {
              num: 1,
              title: "Visit TRACES Portal",
              description: "Go to the official Income Tax TRACES portal website",
              code: "https://www.tdscpc.gov.in"
            },
            {
              num: 2,
              title: "Login to Your Account",
              description: "Use your credentials to access your account",
              list: [
                "User ID: Your PAN (Permanent Account Number)",
                "Password: Your registered password"
              ]
            },
            {
              num: 3,
              title: "Navigate to Downloads",
              description: "Go to: Downloads → Form 16 / Form 16A"
            },
            {
              num: 4,
              title: "Select Financial Year",
              description: "Choose the financial year for which you need the certificate"
            },
            {
              num: 5,
              title: "Enter Required Details",
              description: "Provide the following information:",
              details: ["PAN Number", "TAN of Deductor", "TDS Receipt Number", "Tax Deducted Amount", "Date of Deduction", "Quarter (for Form 16A)"]
            },
            {
              num: 6,
              title: "Submit Request",
              description: "Click submit and wait for the system to process your request"
            },
            {
              num: 7,
              title: "Download Certificate",
              description: "Once processed, download your certificate in PDF format",
              isLast: true
            }
          ].map((step) => (
            <div key={step.num} className="step-card">
              <div className={`step-number ${step.isLast ? 'step-number-success' : ''}`}>{step.num}</div>
              <div className="step-content">
                <h4 className="step-title">{step.title}</h4>
                <p className="step-description">{step.description}</p>
                {step.code && (
                  <div className="code-box">
                    <code>{step.code}</code>
                  </div>
                )}
                {step.list && (
                  <ul className="step-list">
                    {step.list.map((item, idx) => (
                      <li key={idx}><span className="bullet"></span>{item}</li>
                    ))}
                  </ul>
                )}
                {step.details && (
                  <div className="details-grid">
                    {step.details.map((detail, idx) => (
                      <div key={idx} className="detail-box">
                        <span>• {detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="warning-box">
          <div className="warning-content">
            <AlertCircle className="warning-icon" />
            <div>
              <p className="warning-title">Important Note</p>
              <p className="warning-text">This website does not replace or provide access to TRACES. Please use the official TRACES portal for downloading your certificates.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUpload = () => (
    <div className="space-y-6">
      <div className="content-card">
        <h2 className="section-title">Upload TDS Certificate</h2>
        
        <form onSubmit={handleSubmit} className="upload-form">
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">
                Full Name <span className="required">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                className="form-input"
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Mobile Number <span className="required">*</span>
              </label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleInputChange}
                required
                pattern="[0-9]{10}"
                className="form-input"
                placeholder="10-digit mobile number"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Company Name <span className="required">*</span>
              </label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                required
                className="form-input"
                placeholder="Enter company name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                GSTIN Number <span className="optional">(Optional)</span>
              </label>
              <input
                type="text"
                name="gstin"
                value={formData.gstin}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter GSTIN"
              />
            </div>
          </div>

          <div className="form-group-full">
            <label className="form-label">
              Upload Form 16 / Form 16A <span className="required">*</span>
            </label>
            <div className="upload-area">
              <Upload className="upload-icon" />
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="file-input"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="upload-button">
                Choose PDF File
              </label>
              <p className="upload-hint">Maximum file size: 5MB</p>
              {uploadFile && (
                <div className="file-preview">
                  <FileText className="file-icon" />
                  <span className="file-name">{uploadFile.name}</span>
                </div>
              )}
            </div>
          </div>

          {uploadError && (
            <div className="alert alert-error">
              <AlertCircle className="alert-icon" />
              <p>{uploadError}</p>
            </div>
          )}

          {uploadSuccess && (
            <div className="alert alert-success">
              <CheckCircle className="alert-icon" />
              <p>Certificate uploaded successfully!</p>
            </div>
          )}

          <button type="submit" className="submit-button">
            <Upload className="button-icon" />
            Submit Certificate
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="portal-container">
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-header">
            <div className="nav-logo">
              <FileText className="logo-icon" />
              <span className="logo-text">TDS Portal</span>
            </div>
            <div className="nav-menu">
              <button onClick={() => setActiveTab('home')} className={`nav-btn ${activeTab === 'home' ? 'nav-btn-active' : ''}`}>
                <Home className="nav-icon" />
                Home
              </button>
              <button onClick={() => setActiveTab('form16')} className={`nav-btn ${activeTab === 'form16' ? 'nav-btn-active' : ''}`}>
                <FileText className="nav-icon" />
                Form 16
              </button>
              <button onClick={() => setActiveTab('form16a')} className={`nav-btn ${activeTab === 'form16a' ? 'nav-btn-active' : ''}`}>
                <FileCheck className="nav-icon" />
                Form 16A
              </button>
              <button onClick={() => setActiveTab('traces')} className={`nav-btn ${activeTab === 'traces' ? 'nav-btn-active' : ''}`}>
                <BookOpen className="nav-icon" />
                TRACES Guide
              </button>
              <button onClick={() => setActiveTab('upload')} className={`nav-btn ${activeTab === 'upload' ? 'nav-btn-active' : ''}`}>
                <Upload className="nav-icon" />
                Upload
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="mobile-nav">
        <div className="mobile-nav-content">
          <button onClick={() => setActiveTab('home')} className={`mobile-nav-btn ${activeTab === 'home' ? 'mobile-nav-btn-active' : ''}`}>
            Home
          </button>
          <button onClick={() => setActiveTab('form16')} className={`mobile-nav-btn ${activeTab === 'form16' ? 'mobile-nav-btn-active' : ''}`}>
            Form 16
          </button>
          <button onClick={() => setActiveTab('form16a')} className={`mobile-nav-btn ${activeTab === 'form16a' ? 'mobile-nav-btn-active' : ''}`}>
            Form 16A
          </button>
          <button onClick={() => setActiveTab('traces')} className={`mobile-nav-btn ${activeTab === 'traces' ? 'mobile-nav-btn-active' : ''}`}>
            TRACES
          </button>
          <button onClick={() => setActiveTab('upload')} className={`mobile-nav-btn ${activeTab === 'upload' ? 'mobile-nav-btn-active' : ''}`}>
            Upload
          </button>
        </div>
      </div>

      <main className="main-content">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'form16' && renderForm16()}
        {activeTab === 'form16a' && renderForm16A()}
        {activeTab === 'traces' && renderTraces()}
        {activeTab === 'upload' && renderUpload()}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-text">
            <p className="footer-disclaimer">
              This portal is for informational and internal use only and is not affiliated with the Income Tax Department of India or TRACES.
            </p>
            <p className="footer-copyright">
              © 2026 TDS Certificate Management Portal. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TDSPortal;