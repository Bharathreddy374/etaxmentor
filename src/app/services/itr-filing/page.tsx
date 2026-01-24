'use client'

import Link from 'next/link'
import {
  User,
  TrendingUp,
  Briefcase,
  Zap,
  Users,
  Building2,
  Landmark,
  Download,
  CheckCircle,
  FileText,
  Clock,
  ArrowRight,
  AlertCircle,
  Calendar,
  Shield,
  Home
} from 'lucide-react';
import { Button, Card, CardContent, Badge } from '@/components/ui';

const itrTypes = [
  {
    id: 'itr-1',
    name: 'ITR-1 (Sahaj)',
    description: 'For salaried individuals with income up to ₹50 lakhs',
    eligibility: [
      'Income from Salary/Pension',
      'Income from One House Property',
      'Income from Other Sources (Interest, etc.)',
      'Agricultural income up to ₹5,000',
    ],
    notFor: [
      'Total income above ₹50 lakhs',
      'Directors of companies',
      'Unlisted equity shares holders',
      'Multiple house properties',
    ],
    price: 499,
    popular: true,
    icon: User,
    color: 'bg-blue-500',
  },
  {
    id: 'itr-2',
    name: 'ITR-2',
    description: 'For individuals and HUFs with capital gains',
    eligibility: [
      'Income from Salary/Pension',
      'Multiple House Properties',
      'Capital Gains (Stocks, Property, etc.)',
      'Foreign Income/Assets',
      'Income above ₹50 lakhs',
    ],
    notFor: [
      'Business/Profession Income',
      'Partnership Firm Income',
    ],
    price: 1499,
    popular: false,
    icon: TrendingUp,
    color: 'bg-green-500',
  },
  {
    id: 'itr-3',
    name: 'ITR-3',
    description: 'For individuals and HUFs with business income',
    eligibility: [
      'Business/Profession Income',
      'Freelancers and Consultants',
      'Partners in Firms',
      'All incomes eligible in ITR-1 & ITR-2',
    ],
    notFor: [
      'Companies',
      'LLPs',
    ],
    price: 2499,
    popular: false,
    icon: Briefcase,
    color: 'bg-purple-500',
  },
  {
    id: 'itr-4',
    name: 'ITR-4 (Sugam)',
    description: 'For presumptive income scheme users',
    eligibility: [
      'Business under Section 44AD',
      'Profession under Section 44ADA',
      'Income from Salary/Pension',
      'One House Property',
    ],
    notFor: [
      'Total income above ₹50 lakhs',
      'Foreign assets/income',
      'Directors of companies',
    ],
    price: 999,
    popular: false,
    icon: Zap,
    color: 'bg-orange-500',
  },
  {
    id: 'itr-5',
    name: 'ITR-5',
    description: 'For firms, LLPs, AOPs, BOIs',
    eligibility: [
      'Partnership Firms',
      'Limited Liability Partnerships',
      'Association of Persons',
      'Body of Individuals',
    ],
    notFor: [
      'Individuals',
      'HUFs',
      'Companies',
    ],
    price: 3999,
    popular: false,
    icon: Users,
    color: 'bg-red-500',
  },
  {
    id: 'itr-6',
    name: 'ITR-6',
    description: 'For companies (except Section 11)',
    eligibility: [
      'All Companies except those claiming Section 11 exemption',
      'Private Limited Companies',
      'Public Limited Companies',
    ],
    notFor: [
      'Companies claiming exemption under Section 11',
    ],
    price: 7999,
    popular: false,
    icon: Building2,
    color: 'bg-indigo-500',
  },
  {
    id: 'itr-7',
    name: 'ITR-7',
    description: 'For political claims',
    eligibility: [
      'Political party claiming exemption',
      'Trust/institution',
      'Assessee claiming exemption',
    ],
    notFor: [
      'Exemption is not applicable on income from business & professional',
      'Income from capital gains',
    ],
    price: 7999,
    popular: false,
    icon: Landmark,
    color: 'bg-teal-500',
  },
]


const process = [
  {
    step: 1,
    title: 'Upload Documents',
    description: 'Share your Form 16, bank statements, and investment proofs through our secure portal',
    icon: Download,
  },
  {
    step: 2,
    title: 'Expert Review',
    description: 'Our CA team reviews your documents and prepares your return with maximum deductions',
    icon: Users,
  },
  {
    step: 3,
    title: 'Your Approval',
    description: 'Review the computed tax and return details before final filing',
    icon: CheckCircle,
  },
  {
    step: 4,
    title: 'E-Filing & Verification',
    description: 'We file your return and assist with e-verification for instant processing',
    icon: FileText,
  },
]

const deadlines = [
  { type: 'Salaried Individuals', deadline: 'July 31, 2024', extended: false },
  { type: 'Audit Cases', deadline: 'October 31, 2024', extended: false },
  { type: 'Transfer Pricing Cases', deadline: 'November 30, 2024', extended: false },
  { type: 'Revised Return', deadline: 'December 31, 2024', extended: false },
]


export default function ITRFilingPage() {
  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="flex items-center justify-center bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#3B82F6] py-20 text-center">
        <div className="max-w-4xl text-white">
          <div className="h-8"></div> {/* 1 line space */}
          <Badge className="mb-6 bg-white/20">
            <Clock className="w-4 h-4 mr-1" />
            File Before July 31st
          </Badge>

          <h1 className="text-5xl font-bold mb-6">
            Income Tax Return Filing
          </h1>

          <p className="text-xl text-blue-100 mb-8">
            Expert CA-assisted ITR filing. Starting at just ₹499.
          </p>
          <div className="h-8"></div> {/* Added 1 line space */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button size="lg" className="bg-white text-[#1E3A8A]">
              File ITR Now <ArrowRight />
            </Button>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white">
                Talk to Expert
              </Button>
            </Link>
          </div>
          <div className="h-8"></div> {/* Added 1 line space below buttons */}
        </div>
      </section>
      {/* Quick Stats */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="h-8"></div> {/* 1 line space */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-[#1E3A8A]">50,000+</div>
              <div className="text-gray-600">ITRs Filed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#10B981]">₹100Cr+</div>
              <div className="text-gray-600">Refunds Claimed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#F59E0B]">24-48 hrs</div>
              <div className="text-gray-600">Filing Time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#EF4444]">99.9%</div>
              <div className="text-gray-600">Accuracy Rate</div>
            </div>
          </div>
          <div className="h-8"></div> {/* 1 line space */}
        </div>
      </section>

      {/* ITR Types */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="h-8"></div> {/* Reduced from h-16 */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Choose Your ITR Type
            </h2>
            <div className="h-4"></div> {/* Reduced from h-8 */}
            <p className="text-lg text-gray-600 text-center mx-auto md:whitespace-nowrap px-4 bg-transparent border-none shadow-none">
              Not sure which ITR form applies to you? Don&apos;t worry - our experts will help you choose the right form based on your income sources.
            </p>
            <div className="h-8"></div> {/* Reduced from h-12 */}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {itrTypes.map((itr) => {
              const Icon = itr.icon
              return (
                <Card
                  key={itr.id}
                  className="relative overflow-hidden transition-all transform hover:scale-105 hover:shadow-2xl hover:ring-2 hover:ring-[#1E3A8A] flex flex-col h-full"
                >
                  {itr.popular && (
                    <div className="absolute top-0 right-0 bg-[#1E3A8A] text-white text-xs font-bold pl-4 pr-6 py-1 rounded-bl-lg">
                      MOST COMMON
                    </div>
                  )}
                  <CardContent className="!p-6 flex-1 flex flex-col">
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-0">
                        <div
                          className={`w-12 h-12 ${itr.color} rounded-xl flex items-center justify-center flex-shrink-0`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{itr.name}</h3>
                          <p className="text-sm text-gray-600">{itr.description}</p>
                        </div>
                      </div>

                      <div className="mb-0">
                        <div className="h-2.5"></div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-0">Eligible For:</h4>
                        <div className="h-2.5"></div>
                        <ul className="space-y-6">
                          {itr.eligibility.slice(0, 3).map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-sm text-gray-600 py-2"
                            >
                              <CheckCircle className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mb-0">
                        <div className="h-2.5"></div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-0">Not For:</h4>
                        <div className="h-2.5"></div>
                        <ul className="space-y-6">
                          {itr.notFor.slice(0, 2).map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-sm text-gray-400 py-2"
                            >
                              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div
                      className="pt-5 border-t border-gray-100 flex items-center justify-between mt-auto gap-4"
                      style={{ paddingTop: '18px' }}
                    >
                      <div>
                        <span className="text-2xl font-bold text-[#1E3A8A]">₹{itr.price}</span>
                        <span className="text-gray-500 text-sm ml-1">onwards</span>
                      </div>
                      <Link href={`/services/itr-filing/${itr.id}`}>
                        <Button
                          variant="outline"
                          size="lg"
                          className="px-10 py-4 text-lg w-full sm:w-auto text-center" // increased width horizontally
                        >
                          File Now
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>


      <div className="h-12 sm:h-20"></div> {/* Increased space above section */}
      {/* How It Works */}
      <section className="mt-16 pt-24 pb-8 bg-gray-50">
        <div className="container mx-auto px-8">
          <div className="h-4"></div> {/* 1 line space top border */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600">Simple 4-step process to file your ITR</p>
          </div>
          <div className="h-8"></div> {/* 1 line space before steps */}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-16 gap-x-12 relative">
            {process.map((step, idx) => {
              return (
                <div key={step.step} className="flex flex-col items-center group relative w-full">
                  {/* Connector Line (Shows on LG screens between steps) */}
                  {idx < 3 && (
                    <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-[#1E3A8A]/10 -z-0" />
                  )}

                  {/* Step Circle (Just the number) */}
                  <div className="relative z-10 w-16 h-16 bg-[#1E3A8A] rounded-full flex items-center justify-center mb-24 text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform cursor-default">
                    {step.step}
                  </div>

                  {/* Content (Directly below the circle) */}
                  <div className="text-center px-4 relative z-10">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#1E3A8A] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed max-w-[200px] mx-auto">
                      {step.description}
                    </p>
                    <div className="h-8"></div> {/* Added 1 line space */}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
      <div className="h-16"></div>
      {/* Deadlines */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center">
            <div className="w-full max-w-5xl">
              <div className="text-center mb-8">
                <div className="h-4"></div> {/* Added space */}
                <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-2">
                  <Calendar className="w-8 h-8 text-[#EF4444]" />
                  ITR Filing Deadlines
                </h2>
                <p className="text-gray-600">Don&apos;t miss these important dates</p>
                <div className="h-4"></div> {/* One-line space */}
              </div>

              <Card className="overflow-hidden shadow-lg border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#1E3A8A] text-white">
                        <th className="text-left py-4" style={{ paddingLeft: '40px' }}>
                          Category
                        </th>
                        <th className="text-left p-4">Deadline</th>
                        <th className="text-center p-4 pr-6">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {deadlines.map((item, idx) => (
                        <tr
                          key={idx}
                          className="border-b last:border-0 hover:bg-gray-50 transition-colors"
                        >
                          <td className="py-4 font-medium text-gray-900" style={{ paddingLeft: '40px' }}>
                            {item.type}
                          </td>
                          <td className="p-4 text-gray-600">
                            {item.deadline}
                          </td>
                          <td className="p-4 pr-6 text-center">
                            <Badge
                              className={
                                item.extended
                                  ? "bg-green-100 text-green-800 border border-green-200 hover:bg-green-100"
                                  : "bg-yellow-100 text-yellow-800 border border-yellow-200 hover:bg-yellow-100"
                              }
                            >
                              {item.extended ? "Extended" : "Upcoming"}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>

              <div className="h-4"></div> {/* 1-line space */}
              <p className="text-center text-sm text-gray-500">
                * Late filing attracts penalty of ₹5,000 (₹1,000 if income &lt; ₹5 lakhs)
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-16"></div>
      {/* Benefits Section */}
      {/* Benefits Section */}
      <section className="py-24 bg-gradient-to-br from-[#1E3A8A]/5 to-[#3B82F6]/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-16">

            {/* Part 1: Why File with eTaxMentor */}
            <div className="w-full">
              <div className="h-8"></div> {/* 1 line space above heading */}
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Why File with eTaxMentor?
              </h2>
              <div className="h-8"></div> {/* Increased space below heading */}

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {[
                  { icon: Shield, title: 'Expert CA Team', desc: 'Qualified professionals ensure accurate filing' },
                  { icon: TrendingUp, title: 'Maximum Refund', desc: 'We identify all deductions available' },
                  { icon: Clock, title: 'Quick Processing', desc: 'Most returns filed within 24-48 hours' },
                  { icon: Home, title: 'Convenience', desc: 'File from home - no office visits needed' },
                  { icon: CheckCircle, title: 'Error-Free', desc: '99.9% accuracy rate with review layers' },
                  { icon: Users, title: 'Post-Filing Support', desc: 'Help with notices and queries after filing' },
                ].map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={idx}
                      className="flex flex-col items-center text-center p-12 pt-0 pb-0 rounded-2xl bg-white/50 hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group border border-gray-200 hover:border-blue-100"
                    >
                      <div className="h-10"></div> {/* 1 line space at the top */}
                      <div className="w-16 h-16 bg-[#10B981]/10 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                        <Icon className="w-7 h-7 text-[#10B981]" />
                      </div>
                      <div className="h-6"></div> {/* Space between icon and text */}
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2 leading-tight group-hover:text-[#1E3A8A] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                      <div className="h-10"></div> {/* 1 line space at the bottom */}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Part 2: Documents Required */}
            <div className="flex justify-center w-full mt-10">
              <div className="w-full max-w-5xl">
                <Card className="bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] text-white shadow-xl border-none">
                  <CardContent className="p-10">
                    <div className="h-8"></div>
                    <div
                      className="text-3xl md:text-4xl font-bold mb-12 text-center uppercase tracking-widest"
                      style={{ color: '#ffffff', textAlign: 'center' }}
                    >
                      Documents Required
                    </div>
                    <div className="h-8"></div> {/* Added space below heading */}

                    <div className="flex justify-center w-full">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 md:gap-x-72 gap-y-[1px] w-fit mx-auto px-12 md:px-32">
                        {[
                          'PAN Card',
                          'Aadhaar Card',
                          'Form 16 (from employer)',
                          'Bank Statements',
                          'Investment Proofs (80C, 80D, etc.)',
                          'Property documents (if applicable)',
                          'Capital gains statements',
                          'Previous year ITR (if any)',
                        ].map((doc, idx) => (
                          <div key={idx} className="flex items-center gap-4 py-1">
                            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                            <span className="text-white text-lg font-medium whitespace-nowrap leading-loose" style={{ color: '#ffffff' }}>{doc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="h-8"></div>
                  </CardContent>
                </Card>
              </div>
            </div>

          </div>
        </div>
      </section>

      <div className="h-16"></div>
      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-[#10B981] to-[#059669]">
        <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center">
          <div className="h-4"></div> {/* 1 line space top border */}
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to File Your Income Tax Return?
          </h2>
          <div className="h-4"></div> {/* 1 line space below heading */}
          <p className="text-green-100 text-lg max-w-3xl mx-auto text-center leading-relaxed">
            Join 10,000+ taxpayers who trust eTaxMentor. Get started today
            and file before the deadline to avoid penalties!
          </p>
          <div className="h-6"></div> {/* 1 line space above buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#10B981] px-8 py-6 h-auto text-lg rounded-full">
                View All Plans
              </Button>
            </Link>
          </div>
          <div className="h-4"></div> {/* 1 line space bottom border */}
        </div>
      </section>
      <div className="h-16"></div>
    </div>
  )
}