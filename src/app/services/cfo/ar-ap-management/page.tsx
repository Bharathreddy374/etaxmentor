'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  CheckCircle, ArrowRight, Users, FileText, 
  TrendingUp, BarChart3, Database, Shield
} from 'lucide-react'
import { Button, Card, CardContent } from '@/components/ui'

export default function ArApManagementPage() {
  return (
    <div className="min-h-screen bg-gray-100">
        <div style={{'height': '0px'}}></div>
      {/* Hero Section */}
      <section 
        className="min-h-[90vh] flex items-center overflow-hidden"
        style={{
          background: `
            radial-gradient(ellipse at 20% 20%, #35234b 0%, transparent 70%),
            radial-gradient(ellipse at 60% 20%, #2975bf 0%, transparent 70%),
            radial-gradient(ellipse at 100% 20%, #3d54b1 0%, transparent 70%),
            radial-gradient(ellipse at 100% 100%, #9f3c54 0%, transparent 70%),
            radial-gradient(ellipse at 20% 100%, #362d6f 0%, transparent 70%)
          `,
          backgroundColor: '#1a1a2e', 
          backgroundBlendMode: 'screen'
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white leading-tight">
                Streamline Your Business Cash Flow with Professional AR & AP Services
              </h1>
              <p className="text-lg text-blue-50 leading-relaxed">
                Managing collections and vendor payments effectively is critical for maintaining a healthy cash flow. At eTaxMentor, we offer end-to-end AR & AP solutions — from invoicing to payment tracking, reconciliation, and vendor management — ensuring smooth operations and timely payments.
              </p>
              <br />
              <div className="pt-4">
                <Link href="/contact">
                  <Button className="bg-white text-[#1E3A8A] hover:bg-gray-100 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105">
                    Get Professional AR & AP Management Consultation Today
                  </Button>
                </Link>
              </div>
            </div>


            <div className="lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square">
                {/* Using account1.png as per user instruction for the hero image */}
                <Image
                  src="/Leadership/account1.png"
                  alt="Financial Professional managing cash flow"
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


      {/* <div style={{'height': '80px'}}></div> */}

      {/* Services Section */}
      <section className="py-20 ">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div className="space-y-4">
                <br></br>
                <div style={{'height': '20px'}}></div>
              <span className="bg text-black  rounded-full text-lg font-semibold">
                Services We Offer
              </span>
          
              <br></br>
              <h2 className="text-4xl font-bold text-[#374151]">
                AR & AP Management
              </h2>
                          

            </div>
            
            <p className="max-w-md text-gray-600 text-left md:text-left text-sm leading-relaxed">
              Professional Accounts Receivable & Payable Management Solutions designed for growing businesses.
            </p>
          </div>
          <br></br>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Accounts Receivable (AR) Management',
                desc: 'Invoice generation, customer follow-ups, collections tracking.',
                icon: Users,
              },
              {
                title: 'Accounts Payable (AP) Management',
                desc: 'Vendor payment scheduling, bill processing, GST & TDS-compliant payments.',
                icon: FileText,
              },
              {
                title: 'Cash Flow & Payment Reconciliation',
                desc: 'Real-time cash flow reporting, AR & AP reconciliations.',
                icon: TrendingUp, 
              },
              {
                title: 'Automation & Dashboard Reporting',
                desc: 'AI-powered dashboards for real-time tracking of receivables and payables.',
                icon: BarChart3, 
              },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="bg-linear-65 from-purple-500 to-pink-200 p-8 min-h-[300px] flex flex-col justify-center items-center text-center rounded-2xl hover:shadow-md transition-all">
                  <div className="mb-6">
                    <Icon className="w-10 h-10 text-white stroke-[1.5]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
<div style={{'height': '40px'}}></div>
          <div className="flex justify-center mt-12">
            <Link href="/contact">
              <Button className="bg-[] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-3 text-sm shadow-none">
                Reduce Payment Delays – Talk to an AR & AP Specialist!
              </Button>
            </Link>
          </div>
        </div>
      </section>
<div style={{'height': '80px'}}></div>
      {/* Why Choose Section */}
      <section className="container mx-auto px-4">
        <div className="bg-linear-65 from-purple-100 to-pink-100 rounded-3xl  border-[#1E3A8A] py-12 px-8 shadow-xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl font-bold text-white">
                Why Choose eTaxMentor?
              </h2>
              <br></br>
              <p className="text-gray-600 text-lg">
                Need expert business feasibility studies & financial forecasting? eTaxMentor provides AI-driven insights to ensure your business is set up for long-term success.
              </p>
              <br></br>
              <div className="space-y-4">
                {[
                  'AI-Driven AR & AP Automation for error-free processing.',
                  'GST & TDS Compliant Vendor Payments & Invoicing.',
                  'Cash Flow & Collection Optimization Strategies.',
                  'Dedicated AR & AP Experts for Personalized Support.',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="mt-1 bg-[#0f766e] rounded-full p-0.5">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <br></br>
                <Link href="/contact">
                  <Button className="bg-[] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105">
                    Connect with Our AR & AP Experts Now!
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-xl max-w-sm ">
                {/* Using account2.png or account3.png here based on context. 
                    The user image showed a specific group photo. 
                    I'll use account2.png for now. */}
                <Image
                  src="/Leadership/account2.png"
                  alt="Team of financial experts"
                  width={300}
                  height={200}
                  className=" "
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{'height': '80px'}}></div>

      {/* CTA Section */}
      {/* <section className="bg-[#115e59] py-16 md:py-24 overflow-hidden relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2 text-white space-y-6">
              <Link href="/contact" className="inline-block text-teal-200 font-semibold underline underline-offset-4 hover:text-white transition-colors">
                Contact eTaxMentor
              </Link>
              
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Want to Optimize Your Business Cash Flow? Let Us Help!
              </h2>
              
              <p className="text-teal-50 text-lg max-w-xl">
                Ensure timely payments and collections with eTaxMentor&apos;s AR & AP Management Services.
              </p>
              
              <div className="pt-4">
                <Link href="/contact">
                  <Button className="bg-[#fbbf24] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105 flex items-center gap-2">
                    Contact Us for a Free Cash Flow Assessment Today!
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg">
                <Image
                  src="/Leadership/account3.png"
                  alt="Team collaboration"
                  width={600}
                  height={400}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  )
}
