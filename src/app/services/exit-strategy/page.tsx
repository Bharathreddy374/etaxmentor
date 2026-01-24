import React from 'react';

const ExitStrategy = () => {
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

        .hero p {
            font-size: 1.25rem;
            max-width: 900px;
            margin: 0 auto 2.5rem;
            line-height: 1.8;
            opacity: 0.95;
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

        @media (max-width: 968px) {
            nav { flex-direction: column; gap: 1rem; padding: 1.5rem; }
            .nav-menu { flex-direction: column; gap: 1rem; }
            .form-row { grid-template-columns: 1fr; }
            .hero h1 { font-size: 2rem; }
            .services-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="hero">
        <h1>Stay Legally Compliant & Investor-Ready</h1>
        <p>Planning to sell your business, transition ownership, or maximize your exit value? At eTaxMentor, we provide comprehensive Exit Strategy and Business Structuring Advisory services to help business owners navigate complex transitions, optimize tax implications, and ensure a smooth, profitable exit from their ventures.</p>
      </section>

      <section className="services-overview">
        <h2>Our Exit Strategy Services</h2>
      </section>

      <section className="why-section">
        <h2>Why Exit Planning is Critical for Business Success</h2>
        <p>Most business owners spend years building their companies but fail to plan their exit properly. A strategic exit plan ensures you maximize business value, minimize tax liabilities, and secure your financial future. Whether you're planning to sell, merge, or transition to the next generation, we help you prepare for a successful exit well in advance.</p>

        <div className="services-grid">
          <div className="service-card">
            <h3>Comprehensive Exit Strategy Development</h3>
            <p>Customized exit plans aligned with your financial goals, timeline, and personal vision. We evaluate all options including mergers, acquisitions, management buyouts, IPOs, and succession planning to identify the optimal path forward.</p>
          </div>
          <div className="service-card">
            <h3>Business Valuation & Value Enhancement</h3>
            <p>Accurate business valuations using proven methodologies to establish fair market value. We identify opportunities to enhance business value through operational improvements, financial restructuring, and strategic positioning before exit.</p>
          </div>
          <div className="service-card">
            <h3>Tax Optimization & Structuring</h3>
            <p>Strategic tax planning to minimize capital gains, estate taxes, and other liabilities associated with business exits. Expert guidance on tax-efficient structures and timing to maximize your post-exit wealth.</p>
          </div>
          <div className="service-card">
            <h3>Business Restructuring & Legal Compliance</h3>
            <p>Reorganizing your business structure to improve efficiency, attractiveness to buyers, and compliance readiness. We ensure all legal documentation, corporate governance, and regulatory requirements are in order for a smooth transition.</p>
          </div>
          <div className="service-card">
            <h3>Succession Planning & Ownership Transition</h3>
            <p>Comprehensive succession planning for family businesses or internal transfers. We help develop leadership transition plans, prepare successors, and structure ownership transfers to preserve business continuity and family harmony.</p>
          </div>
          <div className="service-card">
            <h3>Buyer Identification & Transaction Support</h3>
            <p>Leveraging our network to identify qualified buyers or strategic partners. Complete transaction support including negotiation assistance, due diligence coordination, and deal structuring to achieve optimal terms.</p>
          </div>
        </div>
      </section>

      <section className="why-choose">
        <h2>Why Choose eTaxMentor for Exit Planning?</h2>
        <p>Exit planning requires specialized expertise across finance, tax, legal, and strategic domains. eTaxMentor brings together experienced professionals to guide you through every aspect of your business exit, ensuring you achieve maximum value while protecting your legacy.</p>
        
        <div className="features-list">
          <ul>
            <li>Expert team of Chartered Accountants, tax advisors, and business strategists with extensive M&A and exit planning experience.</li>
            <li>Holistic approach covering valuation, tax optimization, legal structuring, and post-exit wealth management.</li>
            <li>Data-driven insights and market intelligence to position your business competitively for exit.</li>
            <li>Confidential, personalized service tailored to your unique circumstances and objectives.</li>
            <li>Proven track record of successful exits across diverse industries and business sizes.</li>
            <li>End-to-end support from initial planning through post-transaction integration and legacy planning.</li>
          </ul>
        </div>
      </section>

      <section className="experience-section">
        <h2>Ready to Plan Your Business Exit?</h2>
        <h2>Maximize Your Business Value & Secure Your Future</h2>
        <p>The best time to plan your exit is today. Let eTaxMentor help you build a strategic roadmap for a successful transition.</p>
        <a href="#contact" className="cta-button">Schedule Your Free Exit Planning Consultation</a>
      </section>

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
          <form>
            <div className="form-row">
              <input type="text" placeholder="Name" className="input-field" required />
              <input type="email" placeholder="Email" className="input-field" required />
              <input type="text" placeholder="Mobile No" className="input-field" required />
            </div>
            
            <label className="label-text">Purpose of Inquiry</label>
            <textarea className="textarea-field" placeholder="Tell us more about your requirements..." required></textarea>
            
            <div className="file-upload-container">
              <label className="label-text">Attach Supporting Documents (Optional)</label>
              
              <label htmlFor="user-file-upload" className="choose-file-btn">
                Choose a File
              </label>
              <input 
                id="user-file-upload" 
                type="file" 
                className="file-input-hidden" 
                accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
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

export default ExitStrategy;