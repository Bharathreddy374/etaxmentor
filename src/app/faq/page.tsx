'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, Search, HelpCircle, FileText, Receipt, Calculator, Building2 } from 'lucide-react'
import { Card } from '@/components/ui'
import styles from './page.module.css'

const faqCategories = [
  { id: 'itr', name: 'Income Tax Return', icon: FileText },
  { id: 'gst', name: 'GST', icon: Receipt },
  { id: 'tds', name: 'TDS', icon: Calculator },
  { id: 'business', name: 'Business Registration', icon: Building2 },
  { id: 'general', name: 'General', icon: HelpCircle },
]

const faqs = [
  // ITR FAQs
  {
    category: 'itr',
    question: 'Who is required to file Income Tax Return in India?',
    answer: `You are required to file ITR if:
• Your gross total income exceeds the basic exemption limit (₹2.5 lakhs for individuals below 60)
• You want to claim a tax refund
• You want to carry forward losses
• You are a company or firm (mandatory regardless of income)
• You have foreign income or assets
• You have deposited more than ₹1 crore in a bank account`
  },
  {
    category: 'itr',
    question: 'What is the due date for filing ITR?',
    answer: `The due dates for ITR filing are:
• Salaried individuals and non-audit cases: July 31
• Audit cases (businesses with turnover > ₹1 crore): October 31
• Transfer pricing cases: November 30
• Belated return: December 31 (of the assessment year)
• Revised return: December 31 (of the assessment year)

Note: Dates may be extended by the government.`
  },
  {
    category: 'itr',
    question: 'Which ITR form should I use?',
    answer: `ITR form depends on your income sources:
• ITR-1 (Sahaj): Salaried individuals with income up to ₹50 lakhs
• ITR-2: Individuals with capital gains or multiple house properties
• ITR-3: Individuals with business/professional income
• ITR-4 (Sugam): Presumptive income under 44AD/44ADA
• ITR-5: Partnership firms, LLPs, AOPs
• ITR-6: Companies (except those claiming Section 11)
• ITR-7: Charitable trusts, political parties`
  },
  {
    category: 'itr',
    question: 'What documents are required for ITR filing?',
    answer: `Common documents required:
• PAN Card
• Aadhaar Card
• Form 16 (for salaried)
• Bank statements
• Investment proofs (80C, 80D, etc.)
• Property documents (if applicable)
• Capital gains statements
• Previous year ITR (if any)
• Form 26AS (Tax Credit Statement)`
  },
  {
    category: 'itr',
    question: 'How long does it take to get a tax refund?',
    answer: `Refund processing time depends on:
• E-verification: Refunds are processed within 4-6 weeks after e-verification
• Physical verification: Takes additional 2-3 weeks
• Defective returns: Delays until defect is resolved
• Scrutiny cases: May take several months

Tips for faster refund:
• E-verify your return immediately
• Ensure bank account details are correct
• File well before the deadline`
  },

  // GST FAQs
  {
    category: 'gst',
    question: 'Who needs to register for GST?',
    answer: `GST registration is mandatory if:
• Annual turnover exceeds ₹40 lakhs (₹20 lakhs for service providers)
• You make inter-state supplies
• You are an e-commerce operator
• You are a casual taxable person
• You are liable to pay tax under reverse charge
• Input service distributor
• TDS/TCS deductors

Voluntary registration is allowed for others.`
  },
  {
    category: 'gst',
    question: 'What are the different types of GST returns?',
    answer: `Main GST returns:
• GSTR-1: Details of outward supplies (11th of next month)
• GSTR-3B: Summary return with tax payment (20th of next month)
• GSTR-4: For composition dealers (annually)
• GSTR-9: Annual return (31st December)
• GSTR-9C: Reconciliation statement with audit (31st December)

Other returns: GSTR-5 (NRI), GSTR-6 (ISD), GSTR-7 (TDS), GSTR-8 (TCS)`
  },
  {
    category: 'gst',
    question: 'What is Input Tax Credit (ITC)?',
    answer: `Input Tax Credit is the tax that a business pays on purchases (input) and can use to reduce its tax liability on sales (output).

Conditions for claiming ITC:
• You must be a registered taxpayer
• You must have a tax invoice or debit note
• You must have received the goods/services
• Tax charged must have been paid to the government
• You must have filed GSTR-3B

ITC cannot be claimed on personal use, exempt supplies, or blocked items.`
  },
  {
    category: 'gst',
    question: 'What is the penalty for late GST filing?',
    answer: `Late filing penalties:
• Late fee: ₹50/day (₹25 CGST + ₹25 SGST) for regular returns
• Late fee for NIL return: ₹20/day (₹10 CGST + ₹10 SGST)
• Maximum late fee: ₹10,000 per return (₹5,000 each for CGST & SGST)
• Interest: 18% p.a. on tax amount due

Note: Late filing can also result in blocking of e-way bill generation and ITC claim issues.`
  },

  // TDS FAQs
  {
    category: 'tds',
    question: 'What is TDS and who should deduct it?',
    answer: `TDS (Tax Deducted at Source) is tax collected at the source of income.

Who should deduct TDS:
• Employers (on salary)
• Banks (on interest above ₹40,000)
• Persons paying rent above ₹50,000/month
• Persons paying professional fees above ₹30,000
• Companies paying contractors

Common TDS sections: 192 (Salary), 194A (Interest), 194C (Contractors), 194J (Professional fees)`
  },
  {
    category: 'tds',
    question: 'What are the due dates for TDS return filing?',
    answer: `TDS return due dates:
• Q1 (Apr-Jun): July 31
• Q2 (Jul-Sep): October 31
• Q3 (Oct-Dec): January 31
• Q4 (Jan-Mar): May 31

Form 16/16A issuance:
• Form 16: June 15 (for salary TDS)
• Form 16A: Within 15 days from due date of TDS return`
  },

  // Business Registration FAQs
  {
    category: 'business',
    question: 'What are the types of business structures in India?',
    answer: `Common business structures:
• Proprietorship: Single owner, easiest to start, unlimited liability
• Partnership Firm: 2+ partners, governed by Partnership Act
• LLP: Limited liability, separate legal entity, 2+ partners
• Private Limited Company: Limited liability, 2+ shareholders, more compliance
• Public Limited Company: Shares tradable, minimum 7 shareholders
• One Person Company (OPC): Single member company, limited liability`
  },
  {
    category: 'business',
    question: 'How long does it take to register a company?',
    answer: `Registration timelines:
• Proprietorship: 1-2 days
• Partnership Firm: 3-5 days
• LLP: 7-10 days
• Private Limited Company: 10-15 days
• OPC: 10-15 days

Note: Timelines depend on document availability and government processing.`
  },

  // General FAQs
  {
    category: 'general',
    question: 'How do I track the status of my filing?',
    answer: `You can track your filing status through:
• Login to your eTaxMentor dashboard
• Check the filing status in "My Filings" section
• You will receive email/SMS updates on status changes
• For ITR: Check status on Income Tax Portal
• For GST: Check on GST Portal

Our support team is also available to help with any queries.`
  },
  {
    category: 'general',
    question: 'What are your payment options?',
    answer: `We accept multiple payment methods:
• UPI (Google Pay, PhonePe, Paytm)
• Credit/Debit Cards
• Net Banking
• EMI options (for amounts above ₹5,000)
• Wallet payments

Payment is generally collected after service completion or in installments for larger projects.`
  },
  {
    category: 'general',
    question: 'Do you provide support for tax notices?',
    answer: `Yes, we provide comprehensive support for tax notices:
• Analysis of notice and required response
• Drafting reply to the notice
• Representation before tax authorities
• Assistance in assessment proceedings
• Appeals if required

Premium plan customers get notice handling included. Others can avail it as an add-on service.`
  },
]

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('itr')
  const [searchQuery, setSearchQuery] = useState('')
  const [openFAQ, setOpenFAQ] = useState<string | null>(null)

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Frequently Asked Questions
            </h1>
            <p className={styles.heroSubtitle}>
              Find answers to common questions about tax filing, GST, and business compliance.
            </p>
            
            {/* Search */}
            <div className={styles.searchContainer}>
              <Search className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className={styles.categoriesSection}>
        <div className={styles.categoriesContainer}>
          <div className={styles.categoriesList}>
            {faqCategories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`${styles.categoryButton} ${activeCategory === category.id ? styles.categoryButtonActive : ''}`}
                >
                  <Icon className={styles.categoryIcon} />
                  {category.name}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className={styles.faqsSection}>
        <div className={styles.faqsContainer}>
          <div className={styles.faqsList}>
            {filteredFAQs.length === 0 ? (
              <div className={styles.emptyState}>
                <HelpCircle className={styles.emptyStateIcon} />
                <h3 className={styles.emptyStateTitle}>No results found</h3>
                <p className={styles.emptyStateDescription}>Try adjusting your search or browse different categories</p>
              </div>
            ) : (
              filteredFAQs.map((faq, idx) => (
                <Card key={idx} className={styles.faqCard}>
                  <button
                    onClick={() => setOpenFAQ(openFAQ === `${faq.category}-${idx}` ? null : `${faq.category}-${idx}`)}
                    className={styles.faqQuestionButton}
                  >
                    <h3 className={styles.faqQuestion}>{faq.question}</h3>
                    {openFAQ === `${faq.category}-${idx}` ? (
                      <ChevronUp className={styles.faqToggleIcon} />
                    ) : (
                      <ChevronDown className={styles.faqToggleIcon} />
                    )}
                  </button>
                  {openFAQ === `${faq.category}-${idx}` && (
                    <div className={styles.faqAnswerContainer}>
                      <div className={styles.faqAnswer}>
                        {faq.answer}
                      </div>
                    </div>
                  )}
                </Card>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <h2 className={styles.ctaTitle}>
            Still Have Questions?
          </h2>
          <p className={styles.ctaDescription}>
            Can&apos;t find what you&apos;re looking for? Our team is here to help.
          </p>
          <div className={styles.ctaButtons}>
            <a
              href="/contact"
              className={`${styles.ctaButton} ${styles.primaryButton}`}
            >
              Contact Support
            </a>
            <a
              href="tel:+918012345678"
              className={`${styles.ctaButton} ${styles.secondaryButton}`}
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
