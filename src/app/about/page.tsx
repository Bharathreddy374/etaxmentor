'use client'

import Image from 'next/image'
import Link from 'next/link'
import { 
  Target, Eye, Award, Users, CheckCircle, ArrowRight,
  Shield, Clock, ThumbsUp, Headphones, TrendingUp, Heart, Linkedin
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
    linkedin: 'https://www.linkedin.com/in/psnagaraju/',
  },
  {
    name: 'CA Siva Pavan Kumar Ambati',
    role: 'Chartered Accountant',
    experience: '9+ years',
    expertise: 'Financial Advisory, Business Consulting',
    image: '/Leadership/siva pavan kumar.png',
    linkedin: 'https://www.linkedin.com/in/ca-siva-pavan-kumar-ambati-16226a18/',
  },
  {
    name: 'Pasupula Subramanyam',
    role: 'Chief Operating Officer (COO)',
    experience: '15+ years',
    expertise: 'Operations Management, Strategic Execution',
    image: '/Leadership/subramanyamsir.jpg.jpeg',
    linkedin: 'https://www.linkedin.com/in/pasupula-subramanyam-9016384a/',
  },
  {
    name: 'Jaya Sree Gutti',
    role: 'Manager – Accounts',
    experience: '18+ years',
    expertise: 'Accounting Operations',
    image: '/Leadership/jayasrimam.png',
    linkedin: 'https://www.linkedin.com/in/jayasree-gutti-61aa1590/',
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
    <div className="min-h-screen bg-white">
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
              <div 
                key={idx} 
                className="relative bg-[] p-8 min-h-[350px] flex flex-col items-center justify-center text-center rounded-2xl transition-all duration-300 hover:shadow-lg group"
              >
                {member.linkedin && (
                  <a 
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 z-20 p-2 bg-white/80 backdrop-blur-sm border border-[#0077b5]/20 text-[#0077b5] rounded-full hover:bg-[#0077b5] hover:text-white transition-all duration-300 shadow-sm"
                    title="LinkedIn Profile"
                  >
                    <svg 
                      className="w-4 h-4 fill-current" 
                      viewBox="0 0 24 24" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.981 0 1.778-.775 1.778-1.729V1.73C24 .774 23.206 0 22.225 0z" />
                    </svg>
                  </a>
                )}
                
                {/* Member Image */}
                <div className="w-28 h-28 rounded-full overflow-hidden mb-6 border-4 border-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                  {member.image ? (
                    <div className="relative w-full h-full">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full bg-[#1E3A8A] flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-[#0f766e] text-sm font-bold mb-3">{member.role}</p>
                <p className="text-gray-500 text-sm mb-1">{member.experience} Experience</p>
                <p className="text-gray-600 text-xs leading-relaxed max-w-[200px]">
                  {member.expertise}
                </p>
              </div>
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
