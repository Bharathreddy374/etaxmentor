'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  CheckCircle, ArrowRight, TrendingUp, BarChart3, 
  PieChart, Target, Calculator, LayoutPanelLeft, ChevronRight, Home,
  ShieldCheck, Search, Users, FileSearch
} from 'lucide-react'
import { Button } from '@/components/ui'

export default function CostControlOptimizationPage() {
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
          <span className="text-gray-900 font-medium">Cost Control & Expense Optimization</span>
        </nav>
      </div> */}

      {/* <div style={{'height': '30px'}}></div> */}

      {/* Hero Section */}
      <section 
        className="min-h-[90vh] flex items-center overflow-hidden"
        style={{
          background: 'linear-gradient(to right, #45a247, #283c86)'
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Reduce Business Costs Without Compromising Growth
              </h1>
              <br></br>
              <p className="text-lg text-blue-50 leading-relaxed">
                Want to maximize profits and control expenses? eTaxMentor offers Cost Control & Expense Optimization services to help businesses identify waste, streamline spending, and boost profitability.
              </p>
              <br></br>
              <div className="pt-4">
                <Link href="/contact">
                  <Button className="bg-white text-[#1E3A8A] hover:bg-gray-100 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105">
                    Get a Free Cost Optimization Audit Today!
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square">
                <Image
                  src="/CFO/r1.png"
                  alt="Cost Optimization Illustrative Image"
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
                Cost Control & Expense Optimization
              </h2>
              <br></br>
            </div>
            
            <p className="max-w-md text-gray-600 text-left text-sm leading-relaxed">
              Comprehensive and customized solutions to manage your business finances, compliance, taxation, and growth strategies — all under one expert roof.
            </p>
          </div>
          <br></br>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Cost Analysis & Expense Audit',
                desc: 'Identifying high-cost areas.',
                icon: FileSearch,
              },
              {
                title: 'Vendor & Procurement Cost Reviews',
                desc: 'Streamlining purchasing processes.',
                icon: Users,
              },
              {
                title: 'Cost-Benefit Analysis for Major Expenses',
                desc: 'Ensuring profitable investments.',
                icon: Calculator,
              },
              {
                title: 'Ongoing Expense Monitoring & Budget Alignment',
                desc: 'Stay on track financially.',
                icon: BarChart3,
              },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="bg-linear-65 from-green-500 to-blue-400 p-8 min-h-[300px] flex flex-col justify-center items-center text-center rounded-2xl hover:shadow-md transition-all">
                  <div className="mb-6">
                    <Icon className="w-10 h-10 text-white stroke-[1.5]" />
                  </div>
                  <br></br>
                  <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                    {item.title}
                  </h3>
                  <br></br>
                  <p className="text-sm text-white leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
          <br></br>
          <div className="flex justify-center mt-12">
            <br></br>
            <Link href="/contact">
              <Button className="bg-[] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-3 text-lg shadow-none">
                Cut Costs & Increase Profits - Talk to an Expert!
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <div style={{'height': '80px'}}></div>

      {/* Why Choose Section */}
      <section className="container mx-auto px-4">
        <div className="bg-linear-65 from-green-100 to-blue-100 rounded-3xl py-12 px-8 shadow-xl relative overflow-hidden">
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
                  'Proven expense reduction strategies.',
                  'AI-based cost control analysis.',
                  'Personalized support for MSMEs & Enterprises.',
                  'Transparent cost-saving reporting.',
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
                <Link href="/contact">
                  <Button className="bg-[#] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105">
                    Start Saving — Connect with Cost Control Experts Now!
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-xl max-w-sm w-full">
                <Image
                  src="/Leadership/account2.png"
                  alt="Team of cost control experts"
                  width={400}
                  height={300}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{'height': '80px'}}></div>

      {/* CTA Section */}
      {/* <section className="bg-[#115e59] py-16 md:py-24 overflow-hidden relative text-white">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2 space-y-6">
              <Link href="/contact" className="inline-block text-teal-200 font-semibold underline underline-offset-4 hover:text-white transition-colors">
                Contact eTaxMentor
              </Link>
              
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Want to Optimize Your Business Expenses? Let Us Help!
              </h2>
              
              <p className="text-teal-50 text-lg max-w-xl">
                Ensure maximum efficiency and reduced waste with eTaxMentor&apos;s Cost Control Services.
              </p>
              
              <div className="pt-4">
                <Link href="/contact">
                  <Button className="bg-[#] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105 flex items-center gap-2">
                    Contact Us for a Free Cost Audit Today!
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg">
                <Image
                  src="/Leadership/account3.png"
                  alt="Team collaboration on cost control"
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
