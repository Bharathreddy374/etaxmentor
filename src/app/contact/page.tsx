'use client'

import { useState } from 'react'
import { 
  MapPin, Phone, Mail, Clock, Send, MessageCircle, 
  Building2, ArrowRight, CheckCircle 
} from 'lucide-react'
import { Button, Input, Card, CardContent } from '@/components/ui'
import styles from './page.module.css'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    details: ['#709, 7th Floor, Gowra Fountainhead', 'HUDA Techno Enclave, HITEC City', 'Hyderabad, Telangana - 500081'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['+91 80-1234-5678', '+91 98765-43210', 'Toll Free: 1800-123-4567'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: ['enquiry@etaxmentor.com', 'support@etaxmentor.com', 'info@etaxmentor.com'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['Monday - Friday: 9AM - 7PM', 'Saturday: 10AM - 4PM', 'Sunday: Closed'],
  },
]

const faqs = [
  {
    question: 'How long does it take to file ITR?',
    answer: 'For simple returns (ITR-1), we can complete filing within 24 hours. Complex returns may take 2-3 business days.',
  },
  {
    question: 'What documents do I need for ITR filing?',
    answer: 'You need PAN card, Aadhaar, Form 16 (for salaried), bank statements, investment proofs, and any other income documents.',
  },
  {
    question: 'Do you provide assistance for tax notices?',
    answer: 'Yes, we provide complete support for all types of income tax notices including scrutiny, defective returns, and demand notices.',
  },
  {
    question: 'What are your payment options?',
    answer: 'We accept UPI, credit/debit cards, net banking, and EMI options for larger amounts. Payment is due after service completion.',
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', service: '', message: '' })
  }

  return (
    <div className={styles.container}>
      <section className={styles.heroSection}>
        <div className={styles.innerContainer}>
          <div className={styles.heroContainer}>
            <h1 className={styles.heroTitle}>
              Get in Touch
            </h1>
            <p className={styles.heroSubtitle}>
              Have questions? We&apos;re here to help. Reach out to us through any 
              of the channels below or fill out the form.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.contactInfoSection}>
        <div className={styles.innerContainer}>
          <div className={styles.contactInfoGrid}>
            {contactInfo.map((info, idx) => {
              const Icon = info.icon
              return (
                <Card key={idx} className={styles.contactCard}>
                  <CardContent className={styles.contactCardContent}>
                    <div className={styles.contactIconWrapper}>
                      <Icon className={styles.contactIcon} />
                    </div>
                    <h3 className={styles.contactTitle}>{info.title}</h3>
                    {info.details.map((detail, i) => (
                      <p key={i} className={styles.contactDetail}>{detail}</p>
                    ))}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className={styles.formSection}>
        <div className={styles.innerContainer}>
          <div className={styles.formGrid}>
            <div className={styles.formColumn}>
              <h2 className={styles.formTitle}>
                Send us a Message
              </h2>
              <p className={styles.formSubtitle}>
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>

              {submitted ? (
                <Card className={styles.successCard}>
                  <CardContent className={styles.successCardContent}>
                    <div className={styles.successIconWrapper}>
                      <CheckCircle className={styles.successIcon} />
                    </div>
                    <h3 className={styles.successTitle}>
                      Message Sent Successfully!
                    </h3>
                    <p className={styles.successMessage}>
                      Thank you for contacting us. Our team will reach out to you shortly.
                    </p>
                    <Button onClick={() => setSubmitted(false)} variant="secondary">
                      Send Another Message
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className={styles.formFields}>
                  <div className={styles.formRow}>
                    <Input
                      label="Full Name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className={styles.formRow}>
                    <Input
                      label="Phone Number"
                      type="tel"
                      placeholder="+91 98765-43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                    <div>
                      <label className={styles.fieldLabel}>
                        Service Required
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className={styles.select}
                        required
                      >
                        <option value="">Select a service</option>
                        <option value="itr-filing">ITR Filing</option>
                        <option value="gst">GST Services</option>
                        <option value="tds">TDS Services</option>
                        <option value="business-registration">Business Registration</option>
                        <option value="tax-planning">Tax Planning</option>
                        <option value="audit">Audit & Assurance</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={styles.fieldLabel}>
                      Message
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your requirements..."
                      rows={5}
                      className={styles.textarea}
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}>
                    <Send className="w-5 h-5" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>

            <div className={styles.mapSidebar}>
              <div className={styles.mapPlaceholder}>
                <div className={styles.mapPlaceholderContent}>
                  <Building2 className={styles.mapIcon} />
                  <p className={styles.mapText}>Interactive Map</p>
                  <p className={styles.mapSubtext}>Google Maps integration coming soon</p>
                </div>
              </div>

              <Card className={styles.quickActionsCard}>
                <CardContent className={styles.quickActionsContent}>
                  <h3 className={styles.quickActionsTitle}>Need Immediate Help?</h3>
                  <p className={styles.quickActionsSubtitle}>
                    Our support team is available during business hours for instant assistance.
                  </p>
                  <div className={styles.quickActionsList}>
                    <a
                      href="tel:+918012345678"
                      className={styles.quickActionLink}
                    >
                      <Phone className={styles.quickActionIcon} />
                      <span>Call: +91 80-1234-5678</span>
                    </a>
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.quickActionLink}
                    >
                      <MessageCircle className={styles.quickActionIcon} />
                      <span>WhatsApp Support</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.faqSection}>
        <div className={styles.innerContainer}>
          <div className={styles.faqHeader}>
            <h2 className={styles.faqTitle}>
              Frequently Asked Questions
            </h2>
            <p className={styles.faqSubtitle}>Quick answers to common queries</p>
          </div>

          <div className={styles.faqList}>
            {faqs.map((faq, idx) => (
              <Card key={idx} className={styles.faqCard}>
                <CardContent className={styles.faqCardContent}>
                  <h3 className={styles.faqQuestion}>{faq.question}</h3>
                  <p className={styles.faqAnswer}>{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className={styles.faqFooter}>
            <a href="/faq" className={styles.faqLink}>
              View All FAQs
              <ArrowRight className={styles.faqLinkIcon} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}