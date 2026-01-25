'use client';

import React, { useState } from 'react';

const FundraisingAdvisory = () => {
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

        /* --- UPDATED HERO SECTION --- */
        .hero {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            padding: 6rem 5%;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 600px;
        }

        .hero-container {
            max-width: 1400px;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 50px;
        }

        .hero-content {
            flex: 1.2;
            text-align: left;
        }

        .hero h1 {
            font-size: 3rem;
            margin-bottom: 1.5rem;
            font-weight: 700;
            line-height: 1.2;
            color: white;
        }

        .hero p {
            font-size: 1.2rem;
            max-width: 700px;
            margin-bottom: 2.5rem;
            line-height: 1.8;
            opacity: 0.95;
            color: white;
        }

        .hero-image-wrapper {
            flex: 0.8;
            display: flex;
            justify-content: flex-end;
        }

        .hero-image-wrapper img {
            width: 100%;
            max-width: 500px;
            height: auto;
            border-radius: 12px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        }

        /* --- REST OF THE STYLES --- */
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

        .services-overview { background: #f8f9fa; padding: 4rem 2rem; text-align: center; }
        .services-overview h2 { font-size: 2.5rem; color: #1e3c72; margin-bottom: 1rem; }

        .why-section { max-width: 1400px; margin: 0 auto; padding: 5rem 2rem; }
        .why-section h2 { font-size: 2.5rem; color: #1e3c72; margin-bottom: 1.5rem; text-align: center; }
        .why-section > p { font-size: 1.1rem; text-align: center; max-width: 900px; margin: 0 auto 4rem; color: #555; line-height: 1.8; }

        .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2.5rem; margin-top: 3rem; }
        .service-card { background: white; padding: 2.5rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: all 0.3s; border-top: 4px solid #1e3c72; }
        .service-card:hover { transform: translateY(-8px); box-shadow: 0 8px 30px rgba(0,0,0,0.15); }
        .service-card h3 { color: #1e3c72; font-size: 1.5rem; margin-bottom: 1rem; }
        .service-card p { color: #666; line-height: 1.8; }

        .why-choose { max-width: 1400px; margin: 0 auto; padding: 5rem 2rem; }
        .why-choose h2 { font-size: 2.5rem; color: #1e3c72; margin-bottom: 1.5rem; text-align: center; }
        .why-choose-container { display: flex; align-items: center; justify-content: space-between; gap: 50px; }
        .why-choose-text { flex: 1; }
        .why-choose-image { flex: 1; display: flex; justify-content: flex-end; }
        .why-choose-image img { max-width: 70%; height: auto; border-radius: 12px; }
        .features-list { max-width: 800px; margin: 0 auto; }
        .features-list ul { list-style: none; padding: 0; }
        .features-list li { background: white; padding: 1.5rem; margin-bottom: 1rem; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); border-left: 4px solid #1e3c72; font-size: 1.05rem; color: #555; }

        .experience-section { background: linear-gradient(135deg, #2a5298 0%, #1e3c72 100%); color: white; padding: 5rem 2rem; }
        .experience-container { max-width: 1400px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 50px; }
        .experience-text { flex: 1; text-align: left; }
        .experience-image { flex: 1; display: flex; justify-content: flex-end; }
        .experience-image img { max-width: 70%; height: auto; border-radius: 12px; }
        .experience-section h2 { font-size: 2.5rem; margin-bottom: 1.5rem; color: white; }
        .text-3xl-white { font-size: 3rem !important; color: white !important; margin-bottom: 1.5rem; }

        .contact-form-section { background-color: #f0f7ff; padding: 5rem 3rem; display: flex; justify-content: center; }
        .contact-container { max-width: 1100px; width: 100%; }
        .form-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-bottom: 1.5rem; }
        .input-field, .textarea-field { width: 100%; padding: 1rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; outline: none; background: white; }
        .choose-file-btn { display: inline-block; padding: 10px 20px; background-color: #ffffff; color: #1e3c72; border: 2px solid #1e3c72; border-radius: 6px; font-weight: 600; cursor: pointer; text-align: center; width: fit-content; }
        .file-input-hidden { display: none; }
        .submit-btn { background-color: #0066ff; color: white; padding: 0.9rem 2.2rem; border: none; border-radius: 6px; font-weight: 500; font-size: 1.1rem; cursor: pointer; }

        @media (max-width: 968px) {
            .hero-container { flex-direction: column; text-align: center; }
            .hero-content { text-align: center; }
            .hero p { margin: 0 auto 2.5rem; }
            .hero-image-wrapper { justify-content: center; }
            .form-row { grid-template-columns: 1fr; }
            .hero h1 { font-size: 2.2rem; }
        }
      `}</style>

      {/* --- REVISED HERO SECTION --- */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1>Fundraising Strategies & Investment Advisory</h1>
            <p>
              Looking to secure funding for your startup or scale your business with strategic investment? 
              At eTaxMentor, we provide comprehensive fundraising strategies and investment advisory services 
              to help you attract investors, structure deals, and raise capital efficiently.
            </p>
            <a href="#contact" className="cta-button">Free Fundraising Consultation</a>
          </div>

          <div className="hero-image-wrapper">
            {/* Asset mapped from public directory */}
            <img src="/advser/img2.png" alt="Fundraising and Investment Strategy" />
          </div>
        </div>
      </section>

      {/* --- SERVICES OVERVIEW --- */}
      <section className="services-overview">
        <h2>Our Fundraising & Investment Services</h2>
      </section>

      <section className="why-section">
        <h2>Why Strategic Fundraising Planning is Essential</h2>
        <p>Raising capital is more than just securing money—it's about inviting the right partners into your business. Poor decisions can lead to unfavorable terms and diluted ownership. Our experts help you navigate the journey with preparation and strategic conviction.</p>

        <div className="services-grid">
          <div className="service-card">
            <h3>Fundraising Strategy & Planning</h3>
            <p>Comprehensive fundraising roadmaps tailored to your stage and goals. We determine optimal funding types while developing narratives that resonate with investors.</p>
          </div>
          <div className="service-card">
            <h3>Investor-Ready Pitch Decks</h3>
            <p>Professional pitch deck creation that clearly communicates your vision, market opportunity, and financial projections to capture investor attention.</p>
          </div>
          <div className="service-card">
            <h3>Financial Modeling & Valuation</h3>
            <p>Detailed models including revenue projections and cash flow analysis. We establish credible valuations to help you negotiate from strength.</p>
          </div>
          <div className="service-card">
            <h3>Investor Network</h3>
            <p>Access to our network of angel investors and venture capitalists. We facilitate warm introductions to partners who align with your industry.</p>
          </div>
          <div className="service-card">
            <h3>Deal Structuring</h3>
            <p>Expert guidance on equity deals, convertible notes, and SAFEs. We ensure favorable terms on valuation and investor rights.</p>
          </div>
          <div className="service-card">
            <h3>Due Diligence Support</h3>
            <p>Complete preparation for investor due diligence, including financial documentation and data room setup to ensure you are investor-ready.</p>
          </div>
        </div>
      </section>

      <section className="why-choose">
        <div className="why-choose-container">
          <div className="why-choose-text">
            <h2>Why Choose eTaxMentor?</h2>
            <div className="features-list">
              <ul>
                <li>Proven track record across multiple funding stages and instruments.</li>
                <li>Deep expertise in financial modeling and investor expectations.</li>
                <li>Extensive network of VCs and institutional funding sources.</li>
                <li>Comprehensive support from strategy through to closing.</li>
                <li>Founder-friendly approach prioritizing your long-term interests.</li>
              </ul>
            </div>
          </div>
          <div className="why-choose-image">
            <img src="/advser/img0.png" alt="Fundraising Advisory" />
          </div>
        </div>
      </section>

      <section className="experience-section">
        <div className="experience-container">
          <div className="experience-text">
            <h2 className="text-3xl-white">Ready to Expand Your Global Presence?</h2>
            <p>Let eTaxMentor's experts help you manage cross-border operations smoothly.</p>
            <a href="#contact" className="cta-button">Contact Our Experts</a>
          </div>
          <div className="experience-image">
            <img src="/advser/img4.1.png" alt="Global Expansion" />
          </div>
        </div>
      </section>

      {/* --- CONTACT FORM --- */}
      <section id="contact" className="contact-form-section">
        <div className="contact-container">
          <div className="contact-header" style={{marginBottom: '2.5rem'}}>
            <h2 style={{color: '#3b4b6b', fontSize: '2rem', fontWeight: '700'}}>Send us a Note</h2>
            <p style={{color: '#5a6b8a', fontSize: '1.1rem'}}>
              Thank you for choosing eTaxMentor. Our dedicated team is here to assist you with your fundraising and investment needs.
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

export default FundraisingAdvisory;