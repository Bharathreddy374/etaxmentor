'use client'

import Image from 'next/image'
import Link from 'next/link'
import { 
  Target, Eye, Award, Users, CheckCircle, ArrowRight,
  Shield, Clock, ThumbsUp, Headphones, TrendingUp, Heart
} from 'lucide-react'
import { Button, Card, CardContent } from '@/components/ui'
import { AboutTimeline } from '@/components/AboutTimeline'

const stats = [
  { number: '10,000+', label: 'Happy Clients' },
  { number: '15+', label: 'Years Experience' },
  { number: '50,000+', label: 'Returns Filed' },
  { number: '99.9%', label: 'Accuracy Rate' },
]

const values = [
  {
    icon: Shield,
    title: 'Trust & Integrity',
    description: 'We maintain the highest ethical standards in all our dealings.',
  },
  {
    icon: Clock,
    title: 'Timeliness',
    description: 'Meeting deadlines is our promise to every client.',
  },
  {
    icon: ThumbsUp,
    title: 'Excellence',
    description: 'We strive for perfection in every service we deliver.',
  },
  {
    icon: Headphones,
    title: 'Client First',
    description: 'Your success and satisfaction are our top priorities.',
  },
]

const team = [
  {
    name: 'CA Subba Nagaraju',
    role: 'Founder & CEO',
    experience: '20+ years',
    expertise: 'Direct Taxation, Corporate Law',
    image: '/Leadership/nagarajusir.jpeg',
  },
  {
    name: 'CA Siva Pavan Kumar Ambati',
    role: 'Founder & Practicing Chartered Accountant',
    experience: '9+ years',
    expertise: 'Taxation, Financial Advisory, FP&A, Business Consulting, Budgeting & Forecasting, Financial Controllership',
    image: '/Leadership/siva pavan kumar.png',
  },
  {
    name: 'Pasupula Subramanyam',
    role: 'Chief Operating Officer (COO)',
    experience: '15+ years',
    expertise: 'Operations Management, Strategic Execution',
    image: '/Leadership/subramanyamsir.jpg.jpeg',
  },
  {
    name: 'Jaya Sree Gutti',
    role: 'Manager – Accounts',
    experience: '18+ years',
    expertise: 'Accounting Operations, Financial Records Management, Compliance Support, Internal Coordination',
    image: '/Leadership/jayasrimam.png',
  },
]

const milestones = [
  { year: '2008', event: 'eTaxMentor founded with a vision to simplify tax compliance' },
  { year: '2012', event: 'Expanded to serve businesses across India' },
  { year: '2015', event: 'Launched online tax filing platform' },
  { year: '2018', event: 'Crossed 5,000+ satisfied clients milestone' },
  { year: '2020', event: 'Introduced comprehensive GST services' },
  { year: '2023', event: 'Serving 10,000+ clients with 50+ team members' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-[#1E3A8A] via-[#1E40AF] to-[#3B82F6] py-20 md:py-32 min-h-[450px] flex flex-col items-center justify-center text-center">
        <div className="container mx-auto px-4 flex flex-col items-center justify-center text-white relative z-10">
          <br/>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 text-white tracking-tight text-center w-full">
            About eTaxMentor
          </h1>
          <br/>
          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed text-center">
            Your trusted partner in tax compliance and financial success. 
            Since 2008, we&apos;ve been helping individuals and businesses 
            navigate the complex world of taxation with expertise and care.
          </p>
          <br/>
        </div>
      </section>
            <div style={{height:'1cm'}}></div>


      {/* Stats Section */}
      <section className="py-12 -mt-8 relative z-10 ">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
            <div style={{height:'2cm'}}></div>


      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="border-l-4 border-[#1E3A8A]">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-[#1E3A8A]/10 rounded-full flex items-center justify-center">
                    <Target className="w-7 h-7 text-[#1E3A8A]" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
                </div>
                <p className="text-gray-600 leading-relaxed ">
                  To democratize access to quality tax and financial services by combining 
                  technology with expert guidance. We aim to make tax compliance simple, 
                  accurate, and stress-free for every Indian taxpayer - from individuals 
                  filing their first return to large businesses managing complex compliance.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-[#10B981]">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-[#10B981]/10 rounded-full flex items-center justify-center">
                    <Eye className="w-7 h-7 text-[#10B981]" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To be India&apos;s most trusted and accessible tax services provider. 
                  We envision a future where every taxpayer has access to expert financial 
                  guidance, and where compliance is no longer a burden but a seamless 
                  part of financial growth.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <div style={{height:'2cm'}}></div>
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 w-full">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-center w-full">
              These principles guide everything we do at eTaxMentor
            </p>
          </div>
          <br></br>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <div key={idx} className="text-center">
                  <div className="w-16 h-16 bg-linear-to-br from-[#1E3A8A] to-[#3B82F6] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
      <div style={{height:'1cm'}}></div>


      <AboutTimeline milestones={milestones} />





      {/* Our Team */}
      <div style={{minHeight:"20px"}}></div>
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center mb-12 w-full">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Leadership</h2>
            <p className="text-gray-600 max-w-2xl text-center">
              Experienced professionals dedicated to your financial success
            </p>
          </div>
          <br/>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <Card key={idx} className="text-center overflow-hidden group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 flex flex-col items-center">
                  {/* Member Image */}
                  <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-blue-50 shadow-md group-hover:border-blue-100 transition-colors">
                    {member.image ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full bg-linear-to-br from-[#1E3A8A] to-[#3B82F6] flex items-center justify-center">
                        <span className="text-3xl font-bold text-white">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#1E3A8A] transition-colors">{member.name}</h3>
                  <p className="text-[#1E3A8A] text-sm font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-500 text-sm mb-1">{member.experience} experience</p>
                  <p className="text-gray-500 text-xs leading-tight">{member.expertise}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

<div style={{minHeight:"70px"}}></div>
      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why 10,000+ Clients Trust Us
              </h2>
              <br/>
              <div className="space-y-4">
                {[
                  'Experienced team of CAs and tax experts',
                  'Technology-driven efficient processes',
                  'Transparent pricing with no hidden charges',
                  'End-to-end support from filing to refund',
                  'Personalized attention to every case',
                  'Quick turnaround times',
                  'Post-filing support for notices',
                  'Secure and confidential handling',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#10B981] shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="from-[#1E3A8A]/5 to-[#3B82F6]/5 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 text-center shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-default group">
                  <Award className="w-10 h-10 text-[#1E3A8A] mx-auto mb-3 transition-transform duration-300 group-hover:scale-110" />
                  <div className="text-2xl font-bold text-gray-900">15+</div>
                  <div className="text-sm text-gray-600">Years of Excellence</div>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-default group">
                  <Users className="w-10 h-10 text-[#10B981] mx-auto mb-3 transition-transform duration-300 group-hover:scale-110" />
                  <div className="text-2xl font-bold text-gray-900">50+</div>
                  <div className="text-sm text-gray-600">Expert Team</div>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-default group">
                  <TrendingUp className="w-10 h-10 text-[#F59E0B] mx-auto mb-3 transition-transform duration-300 group-hover:scale-110" />
                  <div className="text-2xl font-bold text-gray-900">₹100Cr+</div>
                  <div className="text-sm text-gray-600">Refunds Processed</div>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-default group">
                  <Heart className="w-10 h-10 text-[#EF4444] mx-auto mb-3 transition-transform duration-300 group-hover:scale-110" />
                  <div className="text-2xl font-bold text-gray-900">4.9/5</div>
                  <div className="text-sm text-gray-600">Client Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
<div style={{minHeight:"70px"}}></div>
      {/* CTA Section */}
      <section className="py-16 bg-linear-to-r from-[#1E3A8A] to-[#3B82F6]">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <br/>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Experience the eTaxMentor Difference?
          </h2>
        
          <p className="text-blue-100 text-lg mb-8 max-w-2xl text-center">
            Join thousands of satisfied clients who trust us with their tax needs.
          </p>
            <br/>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#1E3A8A]">
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" className="bg-white text-[#1E3A8A] hover:bg-gray-100">
                Explore Services
              </Button>
            </Link>
          </div>
            <br/>
        </div>
      </section>
    </div>
  )
}
