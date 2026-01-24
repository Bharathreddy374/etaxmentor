'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  CheckCircle, ArrowRight, TrendingUp, BarChart3, 
  PieChart, Target, Calculator, LayoutPanelLeft, ChevronRight, Home
} from 'lucide-react'
import { Button } from '@/components/ui'

export default function BudgetingForecastingPage() {
  return (
    <div className=" bg-gray-100">
      {/* Breadcrumb */}
      {/* <div className="container mx-auto px-4 pt-8">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="flex items-center gap-1 hover:text-[#0f766e]">
            <Home className="w-4 h-4" />
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Budgeting & Forecasting</span>
        </nav>
      </div> */}

      {/* <div style={{'height': '30px'}}></div> */}

      {/* Hero Section */}
      <section 
        className="min-h-[90vh] flex items-center overflow-hidden"
        style={{
          background: 'radial-gradient(circle, rgba(115,119,168,1) 0%, rgba(227,153,46,0.9879927949277226) 100%)'
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Plan Your Finances with Confidence & Accuracy
              </h1>
              <br></br>
              <p className="text-lg text-blue-50 leading-relaxed">
                Struggling to predict future cash flows and expenses? eTaxMentor offers expert Budgeting & Financial Forecasting services to help you create realistic budgets, sales forecasts, and growth plans — ensuring you&apos;re always financially prepared.
              </p>
              <br></br>
              <div className="pt-4">
                <Link href="/contact">
                  <Button className="bg-white text-[#1E3A8A] hover:bg-gray-100 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105">
                    Book a Free Financial Planning Consultation Now!
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square">
                <Image
                  src="/CFO/b1.png"
                  alt="Financial Planning Illustrative Image"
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

      <div style={{'height': '40px'}}></div>

      {/* Services Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div className="space-y-4">
              <span className="bg-[] text-black px-4 py-2 rounded-full text-lg font-semibold">
                Services We Offer
              </span>
              <br />
              <br />
              <h2 className="text-4xl font-bold text-[#374151]">
                Budgeting & Forecasting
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
                title: 'Sales & Revenue Forecasting',
                desc: 'Data-driven projections to plan growth.',
                icon: TrendingUp,
              },
              {
                title: 'Expense Planning & Cash Flow Forecasting',
                desc: 'Realistic budgets for controlled spending.',
                icon: Calculator,
              },
              {
                title: 'Profitability & Break-Even Analysis',
                desc: 'Ensure profit-oriented operations.',
                icon: PieChart,
              },
              {
                title: 'Variance Analysis & Financial Monitoring',
                desc: 'Regular tracking of performance vs budget.',
                icon: Target,
              },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="bg-gradient-to-t from-sky-500 to-indigo-500 p-8 min-h-[300px] flex flex-col justify-center items-center text-center rounded-2xl hover:shadow-md transition-all">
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
            <Link href="/contact">
              <Button className="bg-[] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-3 text-lg shadow-none">
                Get a Data-Driven Budgeting Plan - Talk to Our Experts!
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <div style={{'height': '80px'}}></div>

      {/* Why Choose Section */}
      <section className="container mx-auto px-4">
        <div className="bg-white rounded-3xl py-12 px-8 shadow-xl relative overflow-hidden">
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
                  'Industry-specific financial forecasting.',
                  'CA-Led budgeting with AI-based analysis.',
                  'Real-time financial dashboards.',
                  'Customized plans for Startups, MSMEs, Enterprises.',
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
                  <Button className="bg-[] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105">
                    Plan Your Growth — Talk to Budgeting Experts Now!
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-xl max-w-sm ">
                <Image
                  src="/Leadership/account2.png"
                  alt="Team of budgeting experts"
                  width={400}
                  height={300}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{'height': '90px'}}></div>

      {/* CTA Section */}
      <section className="bg-[] py-16 md:py-24 overflow-hidden relative text-white border-t border-gray-200">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2 space-y-6">
              <Link href="/contact" className="inline-block text-teal-200 font-semibold underline underline-offset-4 hover:text-white transition-colors">
                Contact eTaxMentor
              </Link>
              <br></br>
              
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Want to Plan Your Professional Finances? Let Us Help!
              </h2>
              
              <p className="text-teal-50 text-lg max-w-xl">
                Ensure detailed financial roadmap with eTaxMentor&apos;s Budgeting & Forecasting Services.
              </p>
              
              <div className="pt-4">
                <Link href="/contact">
                  <Button className="bg-[] hover:bg-[#f59e0b] text-gray-900 font-bold rounded-full px-8 py-6 text-base shadow-lg transition-transform hover:scale-105 flex items-center gap-2">
                    Contact Us for a Free Financial Assessment Today!
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <br></br>
              </div>
            </div>
            <br></br>
            
            <div className="lg:w-1/2 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg">
                <Image
                  src="/Leadership/account3.png"
                  alt="Team collaboration on finances"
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
