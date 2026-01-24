'use client'

import Link from 'next/link'
import { 
  Receipt, FileText, Calculator, Building2, CheckCircle, ArrowRight,
  Clock, Shield, Users, HelpCircle, AlertCircle, Calendar,
  TrendingUp, FileCheck, Truck, BarChart3, Wallet, PieChart, Coins
} from 'lucide-react'
import { Button, Card, CardContent, Badge } from '@/components/ui'

const cfoServices = [
  {
    id: 'ar-ap-management',
    icon: Wallet,
    title: 'Accounts Receivable & Payable Management',
    description: 'Optimize your cash flow by effectively managing what you owe and what is owed to you.',
    features: [
      'Invoice Tracking',
      'Vendor Payments',
      'Aging Analysis',
      'Collection Strategies',
    ],
    price: 'Custom Quote',
    color: 'bg-teal-500',
    href: '/services/cfo/ar-ap-management',
  },
  {
    id: 'budgeting-forecasting',
    icon: TrendingUp,
    title: 'Budgeting & Forecasting',
    description: 'Plan for the future with accurate financial projections and budget setting.',
    features: [
      'Annual Budgeting',
      'Cash Flow Forecasting',
      'Variance Analysis',
      'Scenario Planning',
    ],
    price: 'Custom Quote',
    color: 'bg-blue-500',
    href: '/services/cfo/budgeting-forecasting',
  },
  {
    id: 'cost-control',
    icon: Coins,
    title: 'Cost Control & Expense Optimization',
    description: 'Strategic analysis to reduce costs and improve your bottom line without sacrificing quality.',
    features: [
      'Expense Analysis',
      'Cost Reduction Strategies',
      'Vendor Negotiation',
      'Operational Efficiency',
    ],
    price: 'Custom Quote',
    color: 'bg-orange-500',
    href: '/services/cfo/cost-control',
  },
  {
    id: 'financial-reporting',
    icon: BarChart3,
    title: 'Financial Reporting & Analysis',
    description: 'In-depth financial reports to give you clear visibility into your business health.',
    features: [
      'Monthly P&L & Balance Sheet',
      'KPI Dashboards',
      'Trend Analysis',
      'Board Reporting',
    ],
    price: 'Custom Quote',
    color: 'bg-purple-500',
    href: '/services/cfo/financial-reporting',
  },
  {
    id: 'payroll-management',
    icon: Users,
    title: 'Payroll Management & Compliance',
    description: 'End-to-end payroll processing and ensuring partial & full compliance with labor laws.',
    features: [
      'Salary Structuring',
      'TDS & PF/ESI Compliance',
      'Pay Slip Generation',
      'Tax Declarations',
    ],
    price: 'Starting at ₹1,999/mo',
    color: 'bg-indigo-500',
    href: '/services/cfo/payroll-management',
  },
]

// Adapted packages for CFO/Advisory context. 
// Ideally this would be confirmed with the user, but using "Starter", "Growth", "Enterprise" pattern is safe.
const packages = [
  {
    name: 'Starter',
    description: 'For small businesses needing basic oversight',
    price: 4999,
    period: '/month',
    features: [
      'Monthly Financial Review',
      'Basic Bookkeeping Review',
      'Quarterly Tax Planning',
      'Email Support',
    ],
    notIncluded: ['Budgeting', 'Deep Analysis', 'Weekly Meetings'],
  },
  {
    name: 'Growth',
    description: 'For growing companies needing strategic guidance',
    price: 14999,
    period: '/month',
    popular: true,
    features: [
      'Everything in Starter',
      'Budgeting & Forecasting',
      'Cash Flow Management',
      'Monthly Management Reports',
      'Priority Support',
    ],
    notIncluded: ['Weekly Meetings'],
  },
  {
    name: 'Enterprise',
    description: 'For established organizations',
    price: 'Custom',
    period: '',
    features: [
      'Everything in Growth',
      'Weekly Strategy Meetings',
      'Investor Reporting',
      'M&A Support',
      'Full Virtual CFO Suite',
      'Dedicated Team',
    ],
    notIncluded: [],
  },
]

export default function CFOServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[linear-gradient(to_bottom_right,#0D9488,#0F766E)] py-20 md:py-32 overflow-hidden min-h-[450px] flex flex-col items-center justify-center text-center">
        <div className="w-full max-w-4xl px-4 relative z-10 flex flex-col items-center justify-center">
          <br/>
          <Badge className="bg-white/20 text-white mb-8 py-2 px-4 flex items-center gap-2 rounded-full backdrop-blur-sm">
            <BarChart3 className="w-5 h-5" />
            <span className="font-medium tracking-wide">Expert Financial Leadership</span>
          </Badge>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 text-white tracking-tight">
            CFO Services
          </h1>
          <br/>
          <p className="text-xl md:text-2xl text-teal-50 mb-12 max-w-2xl mx-auto leading-relaxed">
            Strategic financial guidance to drive growth, optimize cash flow, and ensure long-term success.
          </p>
          <br/>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-y-6 gap-x-6 w-full mt-20">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button
                size="xl"
                className="bg-white text-[#0D9488] hover:bg-gray-50 min-w-[220px] shadow-xl group font-bold rounded-full"
              >
                Get Started
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>

            <Link href="/contact" className="w-full sm:w-auto">
              <Button
                size="xl"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-[#0D9488] min-w-[220px] group font-bold rounded-full"
              >
                <HelpCircle className="w-5 h-5 mr-2" />
                Talk to Expert
              </Button>
            </Link>
          </div>

        </div>
      </section>
      <br/>

      {/* Quick Stats - Adapted for CFO context */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-[#0D9488]">100+</div>
              <div className="text-gray-600">Businesses Scaled</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#1E3A8A]">₹200Cr+</div>
              <div className="text-gray-600">Funds Managed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#F59E0B]">30%</div>
              <div className="text-gray-600">Avg Cost Reduction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#EF4444]">24/7</div>
              <div className="text-gray-600">Strategic Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <div style={{ height: '1cm' }}></div>
      <section className="py-20 mb-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our CFO Services
            </h2>
            <br />
            <p className="text-lg text-gray-600">
              Comprehensive financial management solutions tailored for your business
            </p>
          </div>

          <div style={{ height: '1cm' }}></div>
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap justify-center gap-8">
            {[
              {
                ...cfoServices[0],
                lightBg: 'bg-[#f0f7ff]',
                iconBox: 'bg-[#1e40af]',
                btnText: 'Manage AR & AP'
              },
              {
                ...cfoServices[1],
                lightBg: 'bg-[#f0fdf4]',
                iconBox: 'bg-[#15803d]',
                btnText: 'Strategic Budgeting'
              },
              {
                ...cfoServices[2],
                lightBg: 'bg-[#fffbeb]',
                iconBox: 'bg-[#b45309]',
                btnText: 'Optimize Costs'
              },
              {
                ...cfoServices[3],
                lightBg: 'bg-[#faf5ff]',
                iconBox: 'bg-[#7e22ce]',
                btnText: 'Financial Analysis'
              },
              {
                ...cfoServices[4],
                lightBg: 'bg-[#f5f3ff]',
                iconBox: 'bg-[#4338ca]',
                btnText: 'Setup Payroll'
              }
            ].map((service) => {
              const Icon = service.icon
              return (
                <Link key={service.id} href={service.href} className="block group w-full sm:w-[280px]">
                  <div className={`relative ${service.lightBg} p-8 rounded-[2rem] aspect-square flex flex-col items-center justify-between text-center transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-blue-100 overflow-hidden`}>
                    
                    {/* Top Section: Icon */}
                    <div className="pt-2">
                      <div className={`w-16 h-16 ${service.iconBox} rounded-2xl flex items-center justify-center shadow-xl mb-4 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    {/* Middle Section: Text Content */}
                    <div className="flex-1 flex flex-col items-center justify-center px-2">
                      <h3 className="text-xl font-extrabold text-gray-900 mb-3 leading-tight tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                        {service.description}
                      </p>
                    </div>

                    {/* Bottom Section: Action Button */}
                    <div className="w-full pt-6">
                      <Button className="w-full bg-[#1e40af] hover:bg-[#1e3a8a] text-white font-bold rounded-full py-6 flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 text-xs uppercase tracking-widest overflow-hidden relative group/btn">
                        <span className="relative z-10 flex items-center gap-2">
                          {service.btnText}
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                        </span>
                        {/* Subtle gloss effect on the button */}
                        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                      </Button>
                    </div>

                  </div>
                </Link>
              )
            })}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      {/* <div style={{ height: '1.5cm' }}></div>
      <section className="py-20 bg-gray-50 my-32">
        <div className="container mx-auto px-4 items-center">
          <div className="flex flex-col items-center justify-center text-center mb-16">
            
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Virtual CFO Packages
            </h2>
            <br/>
            <p className="text-lg text-gray-600">
              Flexible engagement models to suit your stage of growth
            </p>
            <br/>
          </div>

          <div className="flex justify-center">
            <div className="grid md:grid-cols-3 gap-12 max-w-6xl items-stretch">
            {packages.map((pkg) => (
              <Card 
                key={pkg.name} 
                className={`relative overflow-hidden flex flex-col h-full ${pkg.popular ? 'ring-2 ring-[#0D9488] shadow-xl' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-[#0D9488] text-white text-xs font-bold px-4 py-1 rounded-bl-lg z-10">
                    RECOMMENDED
                  </div>
                )}
                <CardContent className="p-8 md:p-12 flex flex-col flex-1">
                  <div className="text-center mb-6 px-4">
                    <h3 className="text-xl font-bold text-gray-900">{pkg.name}</h3>
                    <p className="text-sm text-gray-500">{pkg.description}</p>
                  </div>
                  
                  <div className="text-center mb-6 px-4">
                    <div className="flex items-end justify-center">
                      <span className="text-4xl font-bold text-[#0D9488]">
                        {typeof pkg.price === 'number' ? `₹${pkg.price}` : pkg.price}
                      </span>
                      <span className="text-gray-500">{pkg.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1 px-2">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm leading-snug">{feature}</span>
                      </li>
                    ))}
                    {pkg.notIncluded.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-gray-300 shrink-0 mt-0.5" />
                        <span className="text-gray-400 text-sm leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <Link href="/contact">
                      <Button 
                        className="w-full" 
                        variant={pkg.popular ? 'secondary' : 'outline'}
                        size="lg"
                      >
                        Get Started
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          </div>
        </div>
      </section> */}

      {/* Why Choose Us */}
      {/* <div  style={{height:'1.5cm'}}></div>
      <section className="py-20 bg-[linear-gradient(to_bottom_right,#0D9488/5,#0F766E/5)] my-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Partner with eTaxMentor?
              </h2>
              <br/>
              <div className="space-y-4">
                {[
                  { icon: Shield, title: 'Experienced Team', desc: 'Seasoned CAs and financial experts' },
                  { icon: PieChart, title: 'Data-Driven', desc: 'Decisions backed by rigorous analytics' },
                  { icon: TrendingUp, title: 'Growth Focus', desc: 'Strategies designed to scale your business' },
                  { icon: BarChart3, title: 'Regular Reporting', desc: 'Monthly and quarterly detailed reports' },
                  { icon: Users, title: 'Personalized Service', desc: 'Solutions tailored to your industry' },
                  { icon: CheckCircle, title: 'Compliance Assurance', desc: 'Never worry about regulatory deadlines' },
                ].map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#0D9488]/10 rounded-lg flex items-center justify-center shrink-0 ">
                        <Icon className="w-5 h-5 text-[#0D9488] p-4" />
                      </div>
                      <br/>
                      <div>
                        <h3 className="font-semibold text-gray-900">{item.title}</h3>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <Card className="bg-[linear-gradient(to_bottom_right,#0D9488,#0F766E)] text-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Initial Consultation</h3>
                <p className="text-teal-100 mb-6">
                  Not sure where to start? Book a free 30-minute discovery call with our financial experts.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'Financial Health Check',
                    'Growth Potential Analysis',
                    'Compliance Assessment',
                    'Process Gap Analysis',
                  ].map((doc, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-teal-300 shrink-0" />
                      <span className="text-teal-50">{doc}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="w-full bg-white text-[#0D9488] hover:bg-gray-100">
                    Book Free Call
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section> */}

      {/* CTA */}
      {/* <div style={{height:'1.5cm'}}></div>
      <section className="py-20 bg-[linear-gradient(to_right,#1E3A8A,#3B82F6)]">
        <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center">
          <br/>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Take Your Business to the Next Level
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Professional financial leadership without the full-time CFO cost.
          </p>
          <br/>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-[#1E3A8A] hover:bg-gray-100">
                Schedule a Demo
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#1E3A8A]">
                View Plans
              </Button>
            </Link>
          </div>
          <br/>
        </div>
      </section> */}
    </div>
  )
}
