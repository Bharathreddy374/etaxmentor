'use client'

import Link from 'next/link'
import { useState } from 'react'
import { 
  Wallet, Shield, Clock, Users, CheckCircle, ArrowRight,
  FileText, Building2, AlertCircle, Phone, Mail
} from 'lucide-react'
import { Button, Card, CardContent, Input, Label, Textarea } from '@/components/ui'

const uanServices = [
  {
    id: 'uan-activation',
    icon: Wallet,
    title: 'UAN Activation & Registration',
    description: 'Get your Universal Account Number activated quickly with proper documentation.',
    features: [
      'New UAN registration',
      'UAN activation assistance',
      'KYC verification support',
      'Mobile & Aadhaar linking',
    ],
    pricing: '₹499',
  },
  {
    id: 'pf-withdrawal',
    icon: FileText,
    title: 'PF Withdrawal Assistance',
    description: 'Complete support for EPF partial or full withdrawal claims.',
    features: [
      'Full settlement claims',
      'Partial withdrawal (Advance)',
      'Pension withdrawal',
      'Form submission guidance',
    ],
    pricing: '₹799',
  },
  {
    id: 'pf-transfer',
    icon: Building2,
    title: 'PF Transfer (Job Change)',
    description: 'Seamless transfer of PF balance when you change jobs.',
    features: [
      'Online transfer request',
      'UAN merging assistance',
      'Previous employer coordination',
      'Tracking & follow-up',
    ],
    pricing: '₹599',
  },
  {
    id: 'pf-correction',
    icon: AlertCircle,
    title: 'PF Correction Services',
    description: 'Fix discrepancies in your PF records including name, DOB, and other details.',
    features: [
      'Name correction',
      'Date of birth correction',
      'Father/Spouse name update',
      'Exit date correction',
    ],
    pricing: '₹699',
  },
]

const benefits = [
  {
    icon: Shield,
    title: 'Secure Process',
    description: 'Your documents and information are handled with utmost security',
  },
  {
    icon: Clock,
    title: 'Quick Processing',
    description: 'Most requests processed within 7-10 working days',
  },
  {
    icon: Users,
    title: 'Expert Support',
    description: 'Dedicated support team to handle your queries',
  },
]

export default function UANPFServicesPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    uanNumber: '',
    serviceType: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          subject: `UAN/PF Service Request: ${formData.serviceType}`,
        }),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({ name: '', phone: '', email: '', uanNumber: '', serviceType: '', message: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#3B82F6] py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6">
              <Wallet className="w-5 h-5" />
              <span className="text-sm font-medium">UAN & PF Services</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              UAN & Provident Fund Services
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Complete assistance for UAN activation, PF withdrawal, transfer, and 
              correction services. Expert support for all your EPF needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#services">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#1E3A8A]">
                  View Services
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <a href="#inquiry">
                <Button size="lg" className="bg-[#F59E0B] hover:bg-[#D97706] text-white">
                  Get Started
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-[#10B981] font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              UAN & PF Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From UAN activation to PF withdrawal - we handle all your Provident Fund requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {uanServices.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.id} className="group hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-[#1E3A8A] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-4">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <span className="text-[#1E3A8A] font-bold text-lg">{service.pricing}</span>
                        <a href="#inquiry">
                          <Button size="sm" variant="outline">
                            Enquire
                          </Button>
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Us for PF Services?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="text-center">
                  <div className="w-16 h-16 bg-[#F59E0B]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-[#F59E0B]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-wider">
                Get Started
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
                Submit Your Inquiry
              </h2>
              <p className="text-gray-600">
                Fill in your details and our team will get back to you within 24 hours.
              </p>
            </div>

            {submitStatus === 'success' ? (
              <Card className="border-green-200 bg-green-50">
                <CardContent className="p-8 text-center">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-green-800 mb-2">
                    Inquiry Submitted Successfully!
                  </h3>
                  <p className="text-green-700 mb-4">
                    Our team will contact you within 24 hours.
                  </p>
                  <Button onClick={() => setSubmitStatus('idle')}>
                    Submit Another Inquiry
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Enter your name"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="Enter phone number"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Enter email address"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="uanNumber">UAN Number (if available)</Label>
                      <Input
                        id="uanNumber"
                        value={formData.uanNumber}
                        onChange={(e) => setFormData({ ...formData, uanNumber: e.target.value })}
                        placeholder="Enter your UAN number"
                      />
                    </div>

                    <div>
                      <Label htmlFor="serviceType">Service Required *</Label>
                      <select
                        id="serviceType"
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                        required
                      >
                        <option value="">Select a service</option>
                        <option value="UAN Activation">UAN Activation & Registration</option>
                        <option value="PF Withdrawal">PF Withdrawal Assistance</option>
                        <option value="PF Transfer">PF Transfer (Job Change)</option>
                        <option value="PF Correction">PF Correction Services</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message">Additional Details</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your requirement..."
                        rows={4}
                      />
                    </div>

                    {submitStatus === 'error' && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                        Failed to submit inquiry. Please try again or contact us directly.
                      </div>
                    )}

                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 bg-[#1E3A8A]">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8 text-white">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5" />
              <span>support@etaxmentor.com</span>
            </div>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#1E3A8A]">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
