'use client';

import React, { useState } from 'react';

const BusinessFeasibility = () => {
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
    const form = e.currentTarget;
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFileName('');
      form.reset();
    }, 5000);
  };

  if (isSubmitted) {
    return (
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.7)', display: 'flex',
        justifyContent: 'center', alignItems: 'center', zIndex: 9999
      }}>
        <div style={{
          backgroundColor: 'white', padding: '2rem', borderRadius: '8px',
          textAlign: 'center', maxWidth: '500px', width: '90%'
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

        /* Hero Section Updated for Split Layout */
        .hero {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            padding: 6rem 5%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 40px;
            text-align: left; /* Text aligns to left */
        }

        .hero-container {
            max-width: 1400px;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 50px;
        }

        .hero-text {
            flex: 1;
            text-align: left;
        }

        .hero-image-container {
            flex: 1;
            display: flex;
            justify-content: flex-end;
        }

        .hero-image-container img {
            max-width: 50%; /* Reduced image size */
            height: auto;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .hero h1 {
            font-size: 3rem;
            margin-bottom: 1.5rem;
            font-weight: 700;
            color: white;
        }

        .hero p {
            font-size: 1.25rem;
            line-height: 1.8;
            opacity: 0.95;
            color: white;
        }

        /* Services Overview Updated */
        .services-overview {
            background: #f8f9fa;
            padding: 4rem 5%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 40px;
        }

        .services-overview h2 {
            font-size: 2.5rem;
            color: #1e3c72;
            text-align: left;
            flex: 1;
        }

        .services-sub-image {
            flex: 1;
            display: flex;
            justify-content: center;
        }

        .services-sub-image img {
            max-width: 400px;
            width: 100%;
            height: auto;
            border-radius: 8px;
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

        /* Why Choose Section */
        .why-choose {
            max-width: 1400px;
            margin: 0 auto;
            padding: 5rem 2rem;
        }
        .why-choose-container { display: flex; align-items: center; justify-content: space-between; gap: 50px; }
        .why-choose-text { flex: 1; text-align: left; }
        .why-choose-image { flex: 1; display: flex; justify-content: flex-end; }
        .why-choose-image img { max-width: 70%; height: auto; border-radius: 12px; }
        .why-choose h2 {
            font-size: 2.5rem;
            color: #1e3c72;
            margin-bottom: 1.5rem;
            text-align: left;
        }

        .why-choose p {
            font-size: 1.1rem;
            text-align: left;
            max-width: 900px;
            margin: 0 0 3rem 0;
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

        .cta-button { display: inline-block; background: white; color: #1e3c72; padding: 1.1rem 2.5rem; border-radius: 8px; text-decoration: none; font-weight: 700; transition: 0.3s; box-shadow: 0 4px 15px rgba(0,0,0,0.2); }
        .cta-button:hover { transform: translateY(-3px); box-shadow: 0 6px 20px rgba(0,0,0,0.3); }

        /* Experience Section */
        .experience-section {
            background: linear-gradient(135deg, #2a5298 0%, #1e3c72 100%);
            color: white;
            padding: 5rem 2rem;
        }
        .experience-container { max-width: 1400px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 50px; }
        .experience-text { flex: 1; text-align: left; }
        .experience-image { flex: 1; display: flex; justify-content: flex-end; }
        .experience-image img { max-width: 70%; height: auto; border-radius: 12px; }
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

        .contact-header {
            margin-bottom: 2.5rem;
        }
        .contact-header h2 {
            color: #3b4b6b;
            font-size: 2rem;
            margin-bottom: 1rem;
            font-weight: 700;
        }
        .contact-header p {
            color: #5a6b8a;
            font-size: 1.1rem;
        }

        .form-row {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
            margin-bottom: 1.5rem;
        }

        .input-field, .textarea-field {
            width: 100%;
            padding: 1rem;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            font-size: 1rem;
        }
        .textarea-field {
            min-height: 150px;
            margin-bottom: 1.5rem;
        }
        .label-text {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: #1e3c72;
        }

        .file-upload-container {
            margin-bottom: 2rem;
        }
        .choose-file-btn {
            cursor: pointer;
            padding: 10px 20px;
            border: 2px solid #1e3c72;
            border-radius: 6px;
            display: inline-block;
            font-weight: 600;
            color: #1e3c72;
            transition: 0.3s;
        }
        .choose-file-btn:hover {
            background: #1e3c72;
            color: white;
        }
        .submit-btn {
            background-color: #0066ff;
            color: white;
            border: none;
            padding: 1.2rem 2.5rem;
            border-radius: 8px;
            cursor: pointer;
            font-size: 1.1rem;
            font-weight: 600;
            width: fit-content;
        }

        @media (max-width: 968px) {
            .hero, .services-overview { flex-direction: column; text-align: center; }
            .hero h1 { font-size: 2.2rem; }
            .form-row { grid-template-columns: 1fr; }
            .services-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Hero Section with Image on Right */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-text">
            <h1>Validate Your Idea Before You Invest!</h1>
            <p>Planning to launch a startup, expand an existing business, or explore new investment opportunities? At eTaxMentor, we offer professional Business Feasibility Study Services to help you assess market viability, financial projections, risks, and regulatory readiness — all in one comprehensive report.</p>
            <a href="#contact" className="cta-button">Get Your Free Consultation Today</a>
          </div>
          <div className="hero-image-container">
            <img src="/advser/img.png" alt="Business Advisory" />
          </div>
        </div>
      </section>

      {/* Services Overview with Image on Right */}
      
      <section className="why-section">
        <h2>Why Business Feasibility Study is Essential?</h2>
        <p>Many businesses fail because they skip proper planning. A well-researched feasibility report ensures that your business idea is financially sound, legally compliant, and market-ready. Whether you're launching a new product, entering a new market, or starting a business in India — we guide you from idea to execution.</p>
<section className="services-overview">
          <h2>Services We Offer</h2>
        </section>
        <div className="services-grid">
          <div className="service-card">
            <h3>Detailed Feasibility Reports</h3>
            <p>Comprehensive market research, competitor analysis, and revenue forecasting to validate your business idea.</p>
          </div>
          <div className="service-card">
            <h3>Financial Projections & Modeling</h3>
            <p>Precise forecasting of future income, expenses, break-even points, and ROI for informed decision-making.</p>
          </div>
          <div className="service-card">
            <h3>Business Valuation & Investor-Ready Reports</h3>
            <p>Data-backed business valuations and professional reports to attract investors and secure funding.</p>
          </div>
          <div className="service-card">
            <h3>Customized Reports for Startups & MSMEs</h3>
            <p>Tailor-made reports aligned with specific industries, markets, and business goals.</p>
          </div>
        </div>
      </section>

      <section className="why-choose">
        <div className="why-choose-container">
          <div className="why-choose-text">
            <h2>Tailor-made reports aligned with specific industries, markets, and business goals.</h2>
            <p>Need expert business feasibility studies & financial forecasting? eTaxMentor provides AI-driven insights to ensure your business is set up for long-term success.</p>
            
            <div className="features-list">
              <ul>
                <li>Expert CAs and Financial Analysts with deep industry experience.</li>
                <li>AI-Driven Data Insights for accurate financial predictions.</li>
                <li>Tailored Solutions for Startups, MSMEs, and Enterprises.</li>
                <li>End-to-End Support — From market research to investor pitch preparation.</li>
              </ul>
            </div>
          </div>
          <div className="why-choose-image">
            <img src="/advser/img0.png" alt="Business Feasibility" />
          </div>
        </div>
      </section>

      <section className="experience-section">
        <div className="experience-container">
          <div className="experience-text">
            <h2>Experience eTaxMentor</h2>
            <h2>Ready to Make Confident Business Decisions?</h2>
            <p>Take the first step with eTaxMentor's expert feasibility study services.</p>
            <a href="#contact" className="cta-button">Start Now – Request a Free Consultation</a>
          </div>
          <div className="experience-image">
            <img src="/advser/img1.1.png" alt="Experience eTaxMentor" />
          </div>
        </div>
      </section>

      <section id="contact" className="contact-form-section">
        <div className="contact-container">
          <div className="contact-header" style={{marginBottom: '2.5rem'}}>
            <h2 style={{color: '#3b4b6b', fontSize: '2rem', fontWeight: '700'}}>Send us a Note</h2>
            <p style={{color: '#5a6b8a', fontSize: '1.1rem'}}>
              Thank you for choosing eTaxMentor. Our dedicated team is here to assist you with your business feasibility needs.
            </p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input type="text" placeholder="Name" className="input-field" required />
              <input type="email" placeholder="Email" className="input-field" required />
              <input type="text" placeholder="Mobile No" className="input-field" required />
            </div>
            
            <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#1e3c72'}}>Purpose of Enquiry</label>
            <textarea className="textarea-field" style={{minHeight: '150px', marginBottom: '1.5rem'}} placeholder="Tell us more about your requirements..." required></textarea>
            
            <div className="file-upload-container" style={{marginBottom: '2rem'}}>
              <label style={{display: 'block', marginBottom: '0.8rem', fontWeight: '600', color: '#1e3c72'}}>Attach Supporting Documents (Optional)</label>
              <label htmlFor="user-file-upload" className="choose-file-btn">
                {fileName ? fileName : 'Choose a File'}
              </label>
              <input 
                id="user-file-upload" 
                type="file" 
                style={{display: 'none'}}
                accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                onChange={handleFileChange}
              />
              <p style={{fontSize: '0.85rem', color: '#666', marginTop: '8px'}}>
                Supported formats: PDF, DOC, PNG, JPG
              </p>
            </div>
            
            <button type="submit" style={{backgroundColor: '#0066ff', color: 'white', border: 'none', padding: '1.2rem 2.5rem', borderRadius: '8px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: '600', width: 'fit-content'}}>
              Submit Your Message Securely!
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default BusinessFeasibility;