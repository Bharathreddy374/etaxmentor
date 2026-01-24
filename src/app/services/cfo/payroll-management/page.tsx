'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  CheckCircle, ArrowRight, Users, FileText, 
  TrendingUp, BarChart3, Database, Shield,
  Calculator, Receipt, Clock, Users2, ChevronRight, Home
} from 'lucide-react'
import { Button } from '@/components/ui'

export default function PayrollManagementPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Breadcrumb */}
      {/* <div className="container mx-auto px-4 pt-8">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="flex items-center gap-1 hover:text-[#0f766e]">
            <Home className="w-4 h-4" />
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/services/cfo" className="hover:text-[#0f766e]">CFO Services</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Payroll Management & Compliance</span>
        </nav>
      </div>

      <div style={{'height': '30px'}}></div> */}

      {/* Hero Section */}
      <section 
        className="min-h-[90vh] flex items-center overflow-hidden"
        style={{
          background: 'linear-gradient(to right, #E5E5BE, #003973)'
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Streamline Payroll & Ensure Statutory Compliance
              </h1>
              <br></br>
              <p className="text-lg text-gray-700 leading-relaxed">
                Struggling with employee salaries and statutory filings? eTaxMentor offers Payroll Management & Compliance Services, including TDS, EPF, ESIC, and labor law compliance, with error-free processing.
              </p>
              <br></br>
              <div className="pt-4">
                <Link href="/contact">
                  <Button className="bg-[#003973] hover:bg-[#002d5a] text-white font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105">
                    Book a Free Payroll Consultation Today
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square">
                <Image
                  src="/Leadership/account1.png"
                  alt="Payroll Management Illustrative Image"
                  width={400}
                  height={400}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{'height': '80px'}}></div>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div className="space-y-4">
              <span className="bg-[] text-black px-4 py-2 rounded-full text-lg font-semibold">
                Services We Offer
              </span>
              <br />
              <br />
              <h2 className="text-4xl font-bold text-[#374151]">
                Payroll Management
              </h2>
            </div>
            
            <p className="max-w-md text-gray-600 text-left text-sm leading-relaxed">
              Comprehensive and customized solutions to manage your business finances, compliance, taxation, and growth strategies — all under one expert roof.
            </p>
          </div>
          <br></br>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Monthly Payroll Processing & Salary Structuring',
                desc: 'Accurate and timely.',
                icon: Users2,
              },
              {
                title: 'TDS, EPF, ESIC, PT Compliance & Filings',
                desc: 'Full statutory compliance.',
                icon: Receipt,
              },
              {
                title: 'Employee Tax Planning & Form 16 Issuance',
                desc: 'Tax-efficient payroll.',
                icon: FileText,
              },
              {
                title: 'Leave, Overtime & Bonus Management',
                desc: 'Integrated payroll solutions.',
                icon: Clock,
              },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="bg-linear-65 from-[#E5E5BE] to-[#003973] p-8 min-h-[300px] flex flex-col justify-center items-center text-center rounded-2xl hover:shadow-md transition-all">
                  <div className="mb-6">
                    <Icon className="w-10 h-10 text-[#003973] stroke-[1.5]" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>

<div style={{'height': '20px'}}></div>
          <div className="flex justify-center mt-12">
            <Link href="/contact">
              <Button className="bg-[#fbbf24] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-3 text-lg shadow-none">
                Ensure 100% Payroll Compliance – Speak to an Expert!
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <div style={{'height': '80px'}}></div>

      {/* Why Choose Section */}
      <section className="container mx-auto px-4">
        <div className="bg-linear-65 from-blue-100 to-indigo-100 rounded-3xl py-12 px-8 shadow-xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl font-bold text-[#374151]">
                Why Choose eTaxMentor?
              </h2>
              <br></br>
              <p className="text-gray-600 text-lg">
                Trusted experts delivering AI-powered, tailored, and end-to-end financial, tax, and compliance solutions for startups, SMEs, NRIs, and large enterprises.
              </p>
              <br></br>
              <div className="space-y-4">
                {[
                  'Expert payroll processing with compliance.',
                  'AI-powered payroll automation.',
                  'Personalized for startups, SMEs, enterprises.',
                  'Dedicated account management.',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="mt-1 bg-[#0f766e] rounded-full p-0.5">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
<br></br>
              <div className="pt-6">
                <Link href="/contact">
                  <Button className="bg-[#fbbf24] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105">
                    Streamline Your Payroll — Talk to Our Team Now!
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-xl max-w-sm ">
                <Image
                  src="/Leadership/account2.png"
                  alt="Team of payroll experts"
                  width={300}
                  height={400}
                  className=""
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{'height': '80px'}}></div>

      {/* CTA Section */}
      <section className="bg-[#115e59] py-16 md:py-24 overflow-hidden relative text-white">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2 space-y-6">
              <Link href="/contact" className="inline-block text-teal-200 font-semibold underline underline-offset-4 hover:text-white transition-colors">
                Contact eTaxMentor
              </Link>
              
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Want to Streamline Your Business Payroll? Let Us Help!
              </h2>
              
              <p className="text-teal-50 text-lg max-w-xl">
                Ensure maximum efficiency and statutory compliance with eTaxMentor&apos;s Payroll Management Services.
              </p>
              
              <div className="pt-4">
                <Link href="/contact">
                  <Button className="bg-[#fbbf24] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105 flex items-center gap-2">
                    Contact Us for a Free Payroll Consultation Today!
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg">
                <Image
                  src="/Leadership/account3.png"
                  alt="Payroll team collaboration"
                  width={600}
                  height={400}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
