'use client';

import React, { useState } from 'react';

const ExitStrategy = () => {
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
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; line-height: 1.6; }

        /* UPDATED HERO SECTION FOR LEFT TEXT / RIGHT IMAGE */
        .hero {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            padding: 6rem 5%;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .hero-container {
            max-width: 1400px;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 40px;
        }

        .hero-text {
            flex: 1;
            text-align: left;
        }

        .hero-text h1 {
            font-size: 3rem;
            margin-bottom: 1.5rem;
            font-weight: 700;
            line-height: 1.2;
            color: white;
        }

        .hero-text p {
            font-size: 1.15rem;
            max-width: 650px;
            opacity: 0.95;
            margin-bottom: 2rem;
            line-height: 1.8;
        }

        .hero-image-container {
            flex: 1;
            display: flex;
            justify-content: flex-end;
        }

        .hero-image-container img {
            max-width: 70%; /* Standardized for consistency */
            height: auto;
            border-radius: 12px;
        }

        /* Services and Content Styles */
        .services-overview { background: #f8f9fa; padding: 4rem 2rem; text-align: center; }
        .services-overview h2 { font-size: 2.5rem; color: #1e3c72; }

        .why-section { max-width: 1400px; margin: 0 auto; padding: 5rem 2rem; }
        .why-section h2 { font-size: 2.5rem; color: #1e3c72; text-align: center; margin-bottom: 1.5rem; }
        .why-section > p { text-align: center; max-width: 900px; margin: 0 auto 4rem; color: #555; }

        .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2.5rem; }
        .service-card { background: white; padding: 2.5rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); border-top: 4px solid #1e3c72; transition: 0.3s; }
        .service-card:hover { transform: translateY(-5px); }
        .service-card h3 { color: #1e3c72; margin-bottom: 1rem; }

        .why-choose { max-width: 1400px; margin: 0 auto; padding: 5rem 2rem; }
        .why-choose-container { display: flex; align-items: center; justify-content: space-between; gap: 50px; }
        .why-choose-text { flex: 1; text-align: left; }
        .why-choose-image { flex: 1; display: flex; justify-content: flex-end; }
        .why-choose-image img { max-width: 70%; height: auto; border-radius: 12px; }
        .why-choose h2 { font-size: 2.5rem; color: #1e3c72; text-align: left; margin-bottom: 1.5rem; }
        .features-list { max-width: 850px; margin: 0 auto; }
        .features-list li { background: #fff; padding: 1.2rem; margin-bottom: 0.8rem; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); border-left: 4px solid #1e3c72; list-style: none; }

        .experience-section { background: linear-gradient(135deg, #2a5298 0%, #1e3c72 100%); color: white; padding: 5rem 2rem; }
        .experience-container { max-width: 1400px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 50px; }
        .experience-text { flex: 1; text-align: left; }
        .experience-image { flex: 1; display: flex; justify-content: flex-end; }
        .experience-image img { max-width: 70%; height: auto; border-radius: 12px; }
        .experience-section h2 { font-size: 3rem; color: white; margin-bottom: 1rem; }
        .cta-button { display: inline-block; background: white; color: #1e3c72; padding: 1rem 2.5rem; border-radius: 8px; text-decoration: none; font-weight: 600; transition: 0.3s; box-shadow: 0 4px 15px rgba(0,0,0,0.2); }
        .cta-button:hover { transform: translateY(-3px); box-shadow: 0 6px 20px rgba(0,0,0,0.3); }

        /* CONTACT FORM SECTION */
        .contact-form-section { background-color: #f0f7ff; padding: 5rem 3rem; display: flex; justify-content: center; }
        .contact-container { max-width: 1100px; width: 100%; }
        .form-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-bottom: 1.5rem; }
        .input-field, .textarea-field { width: 100%; padding: 1rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; }
        .textarea-field { min-height: 150px; margin-bottom: 1.5rem; }
        .choose-file-btn { cursor: pointer; padding: 10px 20px; border: 2px solid #1e3c72; border-radius: 6px; display: inline-block; font-weight: 600; color: #1e3c72; }
        .submit-btn { background-color: #0066ff; color: white; border: none; padding: 1rem 2.5rem; border-radius: 6px; cursor: pointer; font-size: 1.1rem; font-weight: 600; }

        @media (max-width: 968px) {
            .hero-container { flex-direction: column; text-align: center; }
            .hero-text { text-align: center; }
            .hero-text p { margin-left: auto; margin-right: auto; }
            .hero-image-container { justify-content: center; }
            .form-row { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* --- UPDATED HERO SECTION --- */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-text">
            <h1>Stay Legally Compliant & Investor-Ready</h1>
            <p>
              Planning to sell your business, transition ownership, or maximize your exit value? 
              At eTaxMentor, we provide comprehensive Exit Strategy and Business Structuring Advisory 
              services to help you navigate complex transitions and optimize tax implications.
            </p>
            <a href="#contact" className="cta-button">Get Started Now</a>
          </div>
          
          <div className="hero-image-container">
            <img src="/advser/img3.png" alt="Exit Strategy Illustration" />
          </div>
        </div>
      </section>

      <section className="services-overview">
        <h2>Our Exit Strategy Services</h2>
      </section>

      <section className="why-section">
        <h2>Why Exit Planning is Critical for Business Success</h2>
        <p>A strategic exit plan ensures you maximize business value, minimize tax liabilities, and secure your financial future. Whether you're planning to sell, merge, or transition to the next generation, we help you prepare well in advance.</p>

        <div className="services-grid">
          <div className="service-card">
            <h3>Exit Strategy Development</h3>
            <p>Customized exit plans aligned with your financial goals, timeline, and personal vision including M&A and succession planning.</p>
          </div>
          <div className="service-card">
            <h3>Business Valuation</h3>
            <p>Accurate business valuations using proven methodologies to establish fair market value and identify enhancement opportunities.</p>
          </div>
          <div className="service-card">
            <h3>Tax Optimization</h3>
            <p>Strategic tax planning to minimize capital gains and other liabilities associated with business transitions.</p>
          </div>
          <div className="service-card">
            <h3>Business Restructuring</h3>
            <p>Reorganizing structure to improve efficiency and attractiveness to buyers while ensuring legal compliance.</p>
          </div>
        </div>
      </section>

      <section className="why-choose">
        <div className="why-choose-container">
          <div className="why-choose-text">
            <h2>Why Choose eTaxMentor?</h2>
            <div className="features-list">
              <ul>
                <li>Expert team of CAs and business strategists with M&A experience.</li>
                <li>Holistic approach covering valuation, tax, and legal structuring.</li>
                <li>Confidential, personalized service tailored to your objectives.</li>
                <li>Proven track record of successful exits across diverse industries.</li>
              </ul>
            </div>
          </div>
          <div className="why-choose-image">
            <img src="/advser/img0.png" alt="Exit Strategy" />
          </div>
        </div>
      </section>

      <section className="experience-section">
        <div className="experience-container">
          <div className="experience-text">
            <h2>Maximize Your Business Value</h2>
            <p>The best time to plan your exit is today. Let us help you build a strategic roadmap.</p>
           <div className="h-4"></div> {/* Added space */}
        
           <div className="h-4"></div> {/* Added space */}
        
            <a href="#contact" className="cta-button">Schedule Your Consultation</a>
          </div>
          <div className="experience-image">
            <img src="/advser/img3.1.png" alt="Exit Strategy" />
          </div>
        </div>
      </section>

      {/* --- CONTACT FORM --- */}
      <section id="contact" className="contact-form-section">
        <div className="contact-container">
          <div className="contact-header" style={{marginBottom: '2.5rem'}}>
            <h2 style={{color: '#3b4b6b', fontSize: '2rem', fontWeight: '700'}}>Send us a Note</h2>
            <p style={{color: '#5a6b8a', fontSize: '1.1rem'}}>
              Thank you for choosing eTaxMentor. Our dedicated team is here to assist you with your exit planning and advisory needs.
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

export default ExitStrategy;