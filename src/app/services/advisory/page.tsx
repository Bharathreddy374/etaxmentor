'use client'
import React, { useEffect } from 'react';
import Link from 'next/link';

// ============================================================================
// COMPONENT: AdvisoryMenu
// ============================================================================

const AdvisoryMenu: React.FC = () => {
  
  useEffect(() => {
    // Add smooth scrolling for anchor links
    const anchors = document.querySelectorAll('a[href^="#"]');
    const handleAnchorClick = (e: Event) => {
      e.preventDefault();
      const target = document.querySelector((e.currentTarget as HTMLAnchorElement).getAttribute('href') || '');
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    };

    anchors.forEach(anchor => {
      anchor.addEventListener('click', handleAnchorClick);
    });

    // Alert for individual service page navigation (since these are demo links)
    const dropdownLinks = document.querySelectorAll('.dropdown-item a');
    const handleServiceClick = (e: Event) => {
      e.preventDefault();
      const serviceName = (e.currentTarget as HTMLElement).querySelector('h3')?.textContent;
      const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
      alert(`Navigating to: ${serviceName}\n\nIn a real implementation, this would link to:\n${href}`);
    };

    dropdownLinks.forEach(link => {
      link.addEventListener('click', handleServiceClick);
    });

    // Cleanup
    return () => {
      anchors.forEach(anchor => {
        anchor.removeEventListener('click', handleAnchorClick);
      });
      dropdownLinks.forEach(link => {
        link.removeEventListener('click', handleServiceClick);
      });
    };
  }, []);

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
            background: #2958a0; /* Changed to requested background color */
            min-height: 100vh;
        }

        /* Hero Section */
        .hero {
            max-width: 1200px;
            margin: 4rem auto;
            padding: 0 2rem;
            text-align: center;
            color: white; /* Ensure default text color is white */
        }

        .hero h2 {
            font-size: 3rem;
            margin-bottom: 1rem;
            color: white; /* Explicitly set h2 color to white */
        }

        .hero .highlight {
            color: #0ea5e9; /* Sky blue color */
        }

        /* Services Grid */
        .services-grid {
            max-width: 1200px;
            margin: 3rem auto;
            padding: 0 2rem;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            justify-content: center; /* Center the grid items */
        }

        .service-card {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            transition: transform 0.3s, box-shadow 0.3s;
            width: 100%;
            max-width: 400px;
            cursor: pointer; /* Indicate that the card is clickable */
        }

        .service-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }

        .service-card h3 {
            color: #1e3c72;
            margin-bottom: 0.5rem;
            font-size: 1.25rem;
        }

        .service-card p {
            color: #666;
            line-height: 1.6;
        }
        
        .service-link {
            text-decoration: none;
            color: inherit;
        }
      `}</style>

      
      <section className="hero">
        <h2>Secure Your <span className="highlight">Future</span></h2>
        <h2>with Expert Tax Solutions</h2>
      </section>

      <section className="services-grid">
        <Link href="/services/business-feasibility" className="service-link">
          <div className="service-card">
            <h3>Business Feasibility & Financial Projections</h3>
            <p>Expert analysis to evaluate your business ideas and create detailed financial forecasts for informed decision-making.</p>
          </div>
        </Link>
        <Link href="/services/compliance-advisory" className="service-link">
          <div className="service-card">
            <h3>Compliance & Due Diligence Advisory</h3>
            <p>Comprehensive compliance support and thorough due diligence services to mitigate risks and ensure regulatory adherence.</p>
          </div>
        </Link>
        <Link href="/services/exit-strategy" className="service-link">
          <div className="service-card">
            <h3>Exit & Business Strategy Structuring</h3>
            <p>Strategic guidance for business exits, mergers, and acquisitions with optimal structuring for maximum value.</p>
          </div>
        </Link>
        <Link href="/services/fema-advisory" className="service-link">
          <div className="service-card">
            <h3>FEMA & International Business Advisory</h3>
            <p>Navigate complex foreign exchange regulations and international business transactions with confidence.</p>
          </div>
        </Link>
        <Link href="/services/fundraising-advisory" className="service-link">
          <div className="service-card">
            <h3>Fundraising Strategies & Investment Advisory</h3>
            <p>Tailored fundraising solutions and investment strategies to fuel your business growth and expansion.</p>
          </div>
        </Link>
      </section>
      <div className="h-4"></div> {/* Added space */}
      <div className="h-4"></div> {/* Added space */}
      <div className="h-4"></div> {/* Added space */}
      <div className="h-4"></div> {/* Added space */}
    </>
  );
};

export default AdvisoryMenu;