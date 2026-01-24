'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';
import geminiImg from "../assets/gemini-image.png";

const ComplianceAdvisory = () => {
  const [fileName, setFileName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName('');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget; // Store reference to the form
    
    setIsSubmitted(true);
    
    // Reset form after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFileName('');
      form.reset();
    }, 5000);
  };

  if (isSubmitted) {
    return (
      <div className="thank-you-message" style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '8px',
          textAlign: 'center',
          maxWidth: '500px',
          width: '90%'
        }}>
          <h2 style={{ color: '#1e3c72', marginBottom: '1rem' }}>Thank You for Your Message!</h2>
          <p>We've received your inquiry and will get back to you shortly.</p>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            color: #333;
            line-height: 1.6;
        }

        /* Header Styles */
        header {
            background: white;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            position: sticky;
            top: 0;
            z-index: 1000;
        }

        nav {
            max-width: 1400px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 3rem;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
        }

        .logo-icon {
            background: #1e3c72;
            color: white;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 1.2rem;
        }

        .logo-text h1 {
            color: #1e3c72;
            font-size: 1.5rem;
        }

        .logo-text p {
            color: #666;
            font-size: 0.85rem;
        }

        .nav-menu {
            display: flex;
            list-style: none;
            gap: 2.5rem;
            align-items: center;
        }

        .nav-menu > li {
            position: relative;
        }

        .nav-menu > li > a {
            text-decoration: none;
            color: #333;
            font-weight: 500;
            font-size: 1rem;
            padding: 0.5rem 0;
            display: flex;
            align-items: center;
            gap: 5px;
            transition: color 0.3s;
        }

        .nav-menu > li > a:hover {
            color: #1e3c72;
        }

        .arrow {
            font-size: 0.7rem;
            transition: transform 0.3s;
        }

        .dropdown {
            position: absolute;
            top: 100%;
            left: 0;
            background: white;
            min-width: 300px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
            border-radius: 8px;
            padding: 1rem 0;
            opacity: 0;
            visibility: hidden;
            transform: translateY(-10px);
            transition: all 0.3s ease;
            margin-top: 0.5rem;
            list-style: none;
        }

        .nav-menu > li:hover .dropdown {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }

        .nav-menu > li:hover .arrow {
            transform: rotate(180deg);
        }

        .dropdown li a {
            display: block;
            padding: 0.75rem 1.5rem;
            color: #333;
            text-decoration: none;
            transition: all 0.3s;
            border-left: 3px solid transparent;
        }

        .dropdown li a:hover {
            background: #f5f7fa;
            border-left-color: #1e3c72;
            color: #1e3c72;
        }

        /* Hero Section */
        .hero {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            padding: 6rem 2rem 4rem;
            text-align: center;
        }

        .hero h1 {
            font-size: 3rem;
            margin-bottom: 1.5rem;
            font-weight: 700;
            color: white;
        }

        .cta-button {
            display: inline-block;
            background: white;
            color: #1e3c72;
            padding: 1.25rem 3rem;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 600;
            font-size: 1.1rem;
            transition: all 0.3s;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        .cta-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(0,0,0,0.3);
        }

        /* Services Overview */
        .services-overview {
            background: #f8f9fa;
            padding: 4rem 2rem;
            text-align: center;
        }

        .services-overview h2 {
            font-size: 2.5rem;
            color: #1e3c72;
            margin-bottom: 1rem;
        }

        /* Why Section */
        .why-section {
            max-width: 1400px;
            margin: 0 auto;
            padding: 5rem 2rem;
        }

        .why-section h2 {
            font-size: 2.5rem;
            color: #1e3c72;
            margin-bottom: 1.5rem;
            text-align: center;
        }

        .why-section > p {
            font-size: 1.1rem;
            text-align: center;
            max-width: 900px;
            margin: 0 auto 4rem;
            color: #555;
            line-height: 1.8;
        }

        .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2.5rem;
            margin-top: 3rem;
        }

        .service-card {
            background: white;
            padding: 2.5rem;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.08);
            transition: all 0.3s;
            border-top: 4px solid #1e3c72;
        }

        .service-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 8px 30px rgba(0,0,0,0.15);
        }

        .service-card h3 {
            color: #1e3c72;
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }

        .service-card p {
            color: #666;
            line-height: 1.8;
        }

        /* CTA Section */
        .cta-section {
            background: #1e3c72;
            color: white;
            padding: 4rem 2rem;
            text-align: center;
        }

        .cta-section h2 {
            font-size: 2.5rem;
            margin-bottom: 2rem;
            color: white;
        }

        .cta-section .cta-button {
            background: white;
            color: #1e3c72;
        }

        /* Why Choose Section */
        .why-choose {
            max-width: 1400px;
            margin: 0 auto;
            padding: 5rem 2rem;
        }

        .why-choose h2 {
            font-size: 2.5rem;
            color: #1e3c72;
            margin-bottom: 1.5rem;
            text-align: center;
        }

        .why-choose p {
            font-size: 1.1rem;
            text-align: center;
            max-width: 900px;
            margin: 0 auto 3rem;
            color: #555;
            line-height: 1.8;
        }

        .features-list {
            max-width: 800px;
            margin: 0 auto;
        }

        .features-list ul {
            list-style: none;
            padding: 0;
        }

        .features-list li {
            background: white;
            padding: 1.5rem;
            margin-bottom: 1rem;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            border-left: 4px solid #1e3c72;
            font-size: 1.05rem;
            color: #555;
        }

        .features-list li::before {
            content: "✓ ";
            color: #4ade80;
            font-weight: bold;
            margin-right: 0.5rem;
        }

        /* Experience Section */
        .experience-section {
            background: linear-gradient(135deg, #2a5298 0%, #1e3c72 100%);
            color: white;
            padding: 5rem 2rem;
            text-align: center;
        }

        .experience-section h2 {
            font-size: 2.5rem;
            margin-bottom: 1.5rem;
            color: white;
        }

        .experience-section p {
            font-size: 1.2rem;
            margin-bottom: 2.5rem;
            opacity: 0.95;
            color: white;
        }

        /* CONTACT FORM SECTION */
        .contact-form-section {
            background-color: #f0f7ff;
            padding: 5rem 3rem;
            display: flex;
            justify-content: center;
        }

        .contact-container {
            max-width: 1100px;
            width: 100%;
        }

        .contact-header h2 {
            color: #3b4b6b;
            font-size: 1.8rem;
            margin-bottom: 1rem;
            font-weight: 600;
        }

        .contact-header p {
            color: #5a6b8a;
            margin-bottom: 2.5rem;
            max-width: 900px;
            font-size: 1.1rem;
            line-height: 1.5;
        }

        .form-row {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
            margin-bottom: 1.5rem;
        }

        .input-field {
            width: 100%;
            padding: 1rem;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            font-size: 1rem;
            outline: none;
            background: white;
        }

        .label-text {
            display: block;
            color: #3b4b6b;
            margin-bottom: 0.5rem;
            font-size: 1.1rem;
            font-weight: 500;
        }

        .textarea-field {
            width: 100%;
            padding: 1rem;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            min-height: 150px;
            margin-bottom: 1.5rem;
            resize: vertical;
            font-family: inherit;
        }

        /* FILE UPLOAD STYLING */
        .file-upload-container {
            margin-bottom: 2rem;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .choose-file-btn {
            display: inline-block;
            padding: 10px 20px;
            background-color: #ffffff;
            color: #1e3c72;
            border: 2px solid #1e3c72;
            border-radius: 6px;
            font-weight: 600;
            cursor: pointer;
            text-align: center;
            width: fit-content;
            transition: all 0.3s ease;
        }

        .choose-file-btn:hover {
            background-color: #1e3c72;
            color: #ffffff;
        }

        .file-input-hidden {
            display: none;
        }

        .submit-btn {
            background-color: #0066ff;
            color: white;
            padding: 0.9rem 2.2rem;
            border: none;
            border-radius: 6px;
            font-weight: 500;
            font-size: 1.1rem;
            cursor: pointer;
            transition: background 0.3s ease;
        }

        .submit-btn:hover {
            background-color: #0052cc;
        }

        /* Footer */
        footer {
            background: #0f172a;
            color: #cbd5e1;
            padding: 4rem 2rem 2rem;
        }

        .footer-content {
            max-width: 1400px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 3rem;
            margin-bottom: 3rem;
        }

        .footer-section h3 {
            color: white;
            margin-bottom: 1.5rem;
            font-size: 1.2rem;
        }

        .footer-section ul {
            list-style: none;
            padding: 0;
        }

        .footer-section ul li {
            margin-bottom: 0.75rem;
        }

        .footer-section ul li a {
            color: #cbd5e1;
            text-decoration: none;
            transition: color 0.3s;
        }

        .footer-section ul li a:hover {
            color: white;
        }

        .footer-bottom {
            max-width: 1400px;
            margin: 0 auto;
            padding-top: 2rem;
            border-top: 1px solid #334155;
            text-align: center;
            color: #94a3b8;
        }

        .footer-bottom-links {
            margin-top: 1rem;
        }

        .footer-bottom-links a {
            color: #94a3b8;
            text-decoration: none;
            margin: 0 1rem;
        }

        .footer-bottom-links a:hover {
            color: white;
        }

        /* Responsive */
        @media (max-width: 968px) {
            nav { flex-direction: column; gap: 1rem; padding: 1.5rem; }
            .nav-menu { flex-direction: column; gap: 1rem; }
            .form-row { grid-template-columns: 1fr; }
            .dropdown { position: static; opacity: 1; visibility: visible; transform: none; display: none; }
            .nav-menu > li:hover .dropdown { display: block; }
            .hero h1 { font-size: 2rem; }
            .services-grid { grid-template-columns: 1fr; }
        }
      `}</style>


      <section className="hero">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
          <h1 style={{ color: 'white', marginBottom: '1rem' }}>Stay Legally Compliant & Investor-Ready</h1>
          <div className="h-4"></div> {/* Added space */}
          <div className="h-4"></div> {/* Added space */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <div className="h-4"></div> {/* Added space */}
            <div className="h-4"></div> {/* Added space */}
            <p style={{ color: 'white', maxWidth: '600px', textAlign: 'center' }}>Stay Ahead of Regulatory Changes with Expert Compliance & Due Diligence Solutions! Navigate complex compliance requirements, mitigate risks, and ensure your business remains audit-ready with eTaxMentor's comprehensive compliance and due diligence services.</p>
            
          </div>
        </div>
        </section>

      <section className="services-overview">
        <h2>Our Compliance & Due Diligence Services</h2>
      </section>

      <section className="why-section">
        <h2>Why Compliance & Due Diligence Matters?</h2>
        <p>Non-compliance can lead to penalties, legal troubles, and damaged reputation. Whether you're entering a merger, acquiring a new business, or ensuring regulatory adherence, eTaxMentor provides expert compliance and due diligence services to protect your business and maintain operational integrity.</p>

        <div className="services-grid">
          <div className="service-card">
            <h3>Regulatory Compliance Audits</h3>
            <p>Comprehensive assessment of your compliance with tax laws, company regulations, and industry standards to avoid penalties.</p>
          </div>
          <div className="service-card">
            <h3>Financial & Tax Due Diligence</h3>
            <p>In-depth analysis of financial records, tax filings, and liabilities before mergers, acquisitions, or investments.</p>
          </div>
          <div className="service-card">
            <h3>Risk Assessment & Mitigation</h3>
            <p>Identify compliance gaps, financial risks, and operational weaknesses with actionable strategies to mitigate them.</p>
          </div>
          <div className="service-card">
            <h3>GST & Income Tax Compliance</h3>
            <p>Ensure timely and accurate GST returns, income tax filings, and adherence to changing tax regulations in India.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2 style={{ color: 'white' }}>Protect Your Business with Expert Compliance Services</h2>
        <a href="#contact" className="cta-button">Schedule Your Consultation</a>
      </section>

      <section className="why-choose">
        <h2>Why Choose eTaxMentor for Compliance & Due Diligence?</h2>
        <p>With changing tax laws and increasing regulatory scrutiny, businesses need a trusted partner to ensure compliance. eTaxMentor offers end-to-end compliance solutions backed by AI-driven insights and expert CAs.</p>
        
        <div className="features-list">
          <ul>
            <li>Expert CAs with deep knowledge of Indian tax and compliance laws.</li>
            <li>Thorough Due Diligence for M&A, Investments, and Fundraising.</li>
            <li>AI-Powered Risk Identification to detect compliance gaps before they become issues.</li>
            <li>Ongoing Compliance Support to keep your business audit-ready at all times.</li>
          </ul>
        </div>
      </section>

      <section className="cta-section">
        <h2 style={{ color: 'white' }}>Don't Let Compliance Issues Hold You Back!</h2>
        <a href="#contact" className="cta-button">Contact Us Today</a>
      </section>

      <section className="experience-section">
        <h2 style={{ color: 'white' }}>Experience eTaxMentor</h2>
        <h2 style={{ color: 'white' }}>Ready to Ensure Full Compliance?</h2>
        <p style={{ color: 'white' }}>Take the first step with eTaxMentor's expert compliance and due diligence services.</p>
        <a href="#contact" className="cta-button">Start Now – Request a Free Consultation</a>
      </section>

      {/* --- UPDATED CONTACT FORM SECTION --- */}
      <section id="contact" className="contact-form-section">
        <div className="contact-container">
          <div className="contact-header">
            <h2>Send us a Note</h2>
            <p>
              Thankyou for choosing eTaxMentor for your tax and financial needs. We value your feedback, 
              inquiries and concerns. Our dedicated team is here to assist you. Please feel free 
              to reach out to us.
            </p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input type="text" placeholder="Name" className="input-field" required />
              <input type="email" placeholder="Email" className="input-field" required />
              <input type="text" placeholder="Mobile No" className="input-field" required />
            </div>
            
            <label className="label-text">Purpose of Inquiry</label>
            <textarea className="textarea-field" placeholder="Tell us more about your requirements..." required></textarea>
            
            <div className="file-upload-container">
              <label className="label-text">Attach Supporting Documents (Optional)</label>
              
              {/* CHOOSE FILE BUTTON */}
              <label htmlFor="user-file-upload" className="choose-file-btn">
                {fileName ? fileName : 'Choose a File'}
              </label>
              <input 
                id="user-file-upload" 
                type="file" 
                className="file-input-hidden" 
                accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                onChange={handleFileChange}
              />
              
              <p style={{fontSize: '0.8rem', color: '#666', marginTop: '5px'}}>
                Supported formats: PDF, DOC, PNG, JPG
              </p>
            </div>
            
            <button type="submit" className="submit-btn">
              Submit Your Message Securely!
            </button>
          </form>
        </div>
      </section>
    
    </>
  );
};

export default ComplianceAdvisory;