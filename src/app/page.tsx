import Link from 'next/link'

import {
  ArrowRight,
  CheckCircle,
  Users,
  Award,
  Cpu,
  HeartHandshake,
  Briefcase,
  Laptop,
  GraduationCap,
  Rocket,
  Building,
  Building2,
  Heart,
  FileText,
  Calculator,
  ShieldCheck,
  Star
} from 'lucide-react'
import { Button } from '@/components/ui'
import { APP_CONFIG, PRICING_PLANS, TESTIMONIALS, TARGET_AUDIENCE } from '@/lib/constants'


const iconMap: Record<string, React.ElementType> = {
  Briefcase,
  Laptop,
  GraduationCap,
  Rocket,
  Building,
  Building2,
  Heart,
  Users,
  Cpu,
  ShieldCheck,
  Calculator,
}


export default function HomePage() {
  return (
    <div className="flex flex-col gap-24 md:gap-32">

      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-[#1E3A8A] via-[#1E40AF] to-[#3B82F6] text-white overflow-hidden flex justify-center">

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        {/* True viewport-centered content */}
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="relative left-1/2 -translate-x-1/2 w-full max-w-4xl text-center flex flex-col items-center gap-11">
            <>
              <div className="maring-allign h-0.001"></div>
            </>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium">
                Trusted by 10,000+ Happy Clients
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Empower Your <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-300">
                Financial Future </span><br className="hidden md:block" />
              with Expert Tax Solutions
            </h1>

            <p className="text-lg md:text-xl text-blue-100 max-w-2xl leading-relaxed -mt-2">

              Seamless tax compliance powered by AI and expertise. All-in-one platform for
              ITR filing, GST, TDS, CFO, and business structuring services.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-4">

              {/* Explore Services – outline style */}
              <Link
                href="/services/itr-filing"
                className="
    inline-flex items-center justify-center gap-2
    min-w-[180px] h-11
    px-7
    bg-white text-[#1E3A8A] font-bold text-base
    leading-none
    border-2 border-[#1E3A8A]
    rounded-full
    hover:bg-blue-50
    transition-colors
    whitespace-nowrap
  "
              >
                Explore Services
                <ArrowRight className="w-5 h-5 text-[#1E3A8A]" />
              </Link>


              {/* Talk to Expert – green gradient primary */}
              <Link
                href="/contact"
                className="
      inline-flex items-center justify-center
      min-w-[180px] h-11
      px-7
      bg-linear-to-r from-[#10B981] to-[#059669]
      text-white font-bold text-base
      leading-none
      rounded-full
      whitespace-nowrap
      transition-all
      hover:shadow-lg hover:-translate-y-0.5
    "
              >
                Talk to Expert
              </Link>

            </div>


          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/*stat your tax filing */}
      {/* Start your tax filing */}
      <section className="py-24 md:py-48 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.15)]">
        <>
          <div className="maring-allign h-5"></div>
        </>
        <div className="container mx-auto px-6 max-w-6xl 
                  flex flex-col items-center">

          {/* Heading + paragraph */}
          <div className="flex flex-col items-center justify-center gap-2 mt-4 mb-4 text-center" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '10px', marginTop: '15px', marginBottom: '15px' }}>
            <h2 className="text-2xl md:text-4xl lg:text-5xl 
                     font-bold text-gray-700 leading-tight
                     mb-8">
              Start Your <span className="text-[#1E3A8A]">Tax Filing</span> Journey
            </h2>

            <p className="text-lg text-gray-600 font-medium 
                    mt-6 mb-12">
              Choose your preferred filing method
            </p>
          </div>

          {/* Cards grid */}
          <div className="grid md:grid-cols-2 
                    gap-x-16 gap-y-20 
                    w-full px-2 md:px-6">
            {/*CARD 1*/}
            {/* CARD 1 - Smaller Version */}
            <div className="bg-linear-to-br from-blue-50 to-indigo-50 
                rounded-2xl border border-blue-100
                pt-12 pb-20 px-8 
                flex flex-col items-center gap-2 text-center
                mt-6 mb-6
                hover:shadow-xl transition-all duration-300">

              <div className="h-16 mt-6 mb-6 flex items-center justify-center">
                <div className="w-12 h-12 bg-[#1E3A8A] rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-4">
                File ITR with eTaxMentor
              </h3>

              <p className="text-gray-600 leading-snug mb-6 text-sm grow">
                Get your ITR filed by expert CAs with secure, accurate, and personalized support for maximum savings.
              </p>

              <Link
                href="/services/itr-filing"
                className="
    inline-flex items-center justify-center gap-2
    min-w-[290px] h-7 px-8
    bg-gradient-to-br from-blue-900 to-blue-500
    !text-white text-base
    leading-none border-2 border-[#1E3A8A]
    rounded-full
    hover:opacity-30
    transition-all
    whitespace-nowrap
    mt-auto
    mb-4
  "
              >
                File with an Expert
                <ArrowRight className="w-5 h-5 text-white" />
              </Link>
              <div>
                <p></p>
              </div>

            </div>

            {/* Card 2 */}
            <div className="bg-linear-to-br from-green-50 to-emerald-50 
                rounded-2xl border border-green-100
                pt-12 pb-20 px-8 
                flex flex-col items-center gap-2 text-center
                mt-6 mb-6
                hover:shadow-xl transition-all duration-300">

              <div className="h-16 mt-6 mb-6 flex items-center justify-center">
                <div className="w-12 h-12 bg-[#10B981] rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Access Form 16 Easily
              </h3>

              <p className="text-gray-600 leading-snug mb-6 text-sm grow">
                Quick and simple access to Salary (Form 16) and Non-Salary (Form 16A) TDS certificates with
                <br className="hidden md:block" />
                step-by-step guidance - all online.
              </p>

              <Link
                href="/dashboard/itr/new"
                className="
    inline-flex items-center justify-center gap-2
    min-w-[290px] h-7 px-8
    bg-gradient-to-br from-blue-900 to-blue-600
    !text-white text-base
    leading-none border-2 border-[#1E3A8A]
    rounded-full
    hover:opacity-30
    transition-all
    whitespace-nowrap
    mt-auto
    mb-4
  "
              >
                Download Form 16 Now
                <ArrowRight className="w-5 h-5 text-white" />
              </Link>
              <div>
                <p></p>
              </div>

            </div>

            {/* Card 3 */}
            <div className="bg-linear-to-br from-yellow-50 to-amber-50 
                rounded-2xl border border-yellow-100
                pt-12 pb-20 px-8 
                flex flex-col items-center gap-2 text-center
                mt-6 mb-6
                hover:shadow-xl transition-all duration-300">

              <div className="h-16 mt-6 mb-6 flex items-center justify-center">
                <div className="w-12 h-12 bg-[#F59E0B] rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-4">
                GST Filing
              </h3>

              <p className="text-gray-600 leading-snug mb-6 text-sm grow">
                Simplify GST compliance with step-by-step guidance and accurate
                <br className="hidden md:block" /> filing for your business.
              </p>

              <Link
                href="/services/gst-filing"
                className="
    inline-flex items-center justify-center gap-2
    min-w-[290px] h-7 px-8
    bg-gradient-to-br from-blue-900 to-blue-600
    !text-white text-base
    leading-none border-2 border-[#1E3A8A]
    rounded-full
    hover:opacity-30
    transition-all
    whitespace-nowrap
    mt-auto
    mb-4
  "
              >
                File GST Now
                <ArrowRight className="w-5 h-5 text-white" />
              </Link>
              <div>
                <p></p>
              </div>

            </div>

            {/* Card 4 */}
            <div className="bg-linear-to-br from-purple-50 to-violet-50 
                rounded-2xl border border-purple-100
                pt-12 pb-20 px-8 
                flex flex-col items-center gap-2 text-center
                mt-6 mb-6
                hover:shadow-xl transition-all duration-300">

              <div className="h-16 mt-6 mb-6 flex items-center justify-center">
                <div className="w-12 h-12 bg-[#7C3AED] rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Mutual Fund Resources
              </h3>

              <p className="text-gray-600 leading-snug mb-6 text-sm grow">
                Learn everything about mutual funds - types, investment strategies, and key concepts like NAV
                <br className="hidden md:block" /> guided supportand AMFI - all in one place.
              </p>

              <Link
                href="/services/epfo-uan"
                className="
    inline-flex items-center justify-center gap-2
    min-w-[290px] h-7 px-8
    bg-gradient-to-br from-blue-900 to-blue-600
    !text-white text-base
    leading-none border-2 border-[#1E3A8A]
    rounded-full
    hover:opacity-30
    transition-all
    whitespace-nowrap
    mt-auto
    mb-4
  "
              >
                Explore Now
                <ArrowRight className="w-5 h-5 text-white" />
              </Link>
              <div>
                <p></p>
              </div>

            </div>


          </div>

        </div>
        <>
          <div className="maring-allign h-10"></div>
        </>
      </section>


      {/* Why Choose Us */}
      <section className="py-24 md:py-40 bg-gray-50">
        <>
          <div className="maring-allign h-10"></div>
        </>
        <div className="container mx-auto px-4 max-w-5xl text-center flex flex-col items-center gap-8">


          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-[#1E3A8A]">eTaxMentor</span>
            </h2>
            <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto mt-16">
              Experience Excellence in Tax Services with over 24 years of expertise
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 w-full">



            <div className="
  flex flex-col items-center justify-center
  text-center
  h-full
  p-8
  bg-white
  rounded-2xl
  border border-gray-100
  shadow-sm
  hover:shadow-md
  transition-all duration-300
">

              <>
                <div className="maring-allign h-3"></div>
              </>
              <div className="
    w-16 h-16
    bg-blue-50
    rounded-xl
    flex items-center justify-center
    mb-4
  ">
                <Users className="w-8 h-8 text-[#1E3A8A]" />
              </div>

              <div className="text-4xl font-bold text-[#1E3A8A] leading-tight mb-1">
                {APP_CONFIG.stats.clients}
              </div>

              <div className="text-gray-600 font-medium">
                Happy Clients
              </div>
              <>
                <div className="maring-allign h-3"></div>
              </>
            </div>



            <div className="
  flex flex-col items-center justify-center
  text-center
  h-full
  p-8
  bg-white
  rounded-2xl
  border border-gray-100
  shadow-sm
  hover:shadow-md
  transition-all duration-300
">
              <>
                <div className="maring-allign h-3"></div>
              </>

              <div className="
    w-16 h-16
    bg-green-50
    rounded-xl
    flex items-center justify-center
    mb-4
  ">
                <Award className="w-8 h-8 text-[#10B981]" />
              </div>

              <div className="text-4xl font-bold text-[#10B981] leading-tight mb-1">
                {APP_CONFIG.stats.yearsExperience}
              </div>

              <div className="text-gray-600 font-medium">
                Years of Expertise
              </div>

              <>
                <div className="maring-allign h-3"></div>
              </>
            </div>




            <div className="
  flex flex-col items-center justify-center
  text-center
  h-full
  p-8
  bg-white
  rounded-2xl
  border border-gray-100
  shadow-sm
  hover:shadow-md
  transition-all duration-300
">
              <>
                <div className="maring-allign h-3"></div>
              </>

              <div className="
    w-16 h-16
    bg-purple-50
    rounded-xl
    flex items-center justify-center
    mb-4
  ">
                <Cpu className="w-8 h-8 text-purple-600" />
              </div>

              <div className="text-4xl font-bold text-purple-600 leading-tight mb-1">
                AI
              </div>

              <div className="text-gray-600 font-medium">
                Powered Solutions
              </div>

              <>
                <div className="maring-allign h-3"></div>
              </>
            </div>




            <div className="
  flex flex-col items-center justify-center
  text-center
  h-full
  p-8
  bg-white
  rounded-2xl
  border border-gray-100
  shadow-sm
  hover:shadow-md
  transition-all duration-300
">
              <>
                <div className="maring-allign h-3"></div>
              </>

              <div className="
    w-16 h-16
    bg-orange-50
    rounded-xl
    flex items-center justify-center
    mb-4
  ">
                <HeartHandshake className="w-8 h-8 text-orange-500" />
              </div>

              <div className="text-4xl font-bold text-orange-500 leading-tight mb-1">
                End-to-End
              </div>

              <div className="text-gray-600 font-medium">
                Support
              </div>

              <>
                <div className="maring-allign h-3"></div>
              </>
            </div>


          </div>

          <div className="text-center">
            <Link href="/about">
              <Button size="lg" variant="outline" className="font-semiboldb w-100 h-10">
                Discover the eTaxMentor Advantage
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
        <>
          <div className="maring-allign h-10"></div>
        </>
      </section>





      {/* Who We Serve */}
      {/* Who We Serve */}
      <section className="py-24 md:py-48 bg-linear-to-br from-blue-50 to-indigo-50 overflow-hidden">
        <>
          <div className="maring-allign h-10"></div>
        </>
        <div className="relative left-1/2 -translate-x-1/2 w-full max-w-5xl text-center flex flex-col items-center gap-9 px-4">

          {/* Heading */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Who We <span className="text-[#1E3A8A]">Serve</span>
            </h2>
            <>
              <div className="maring-allign h-3"></div>
            </>
            <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto">
              From salaried individuals and gig workers to fast-growing startups, NGOs, and large enterprises
            </p>
          </div>

          {/* Animated Audience Tags */}
          <div className="relative w-full overflow-hidden">
            <div className="flex gap-4 animate-marquee whitespace-nowrap">
              {TARGET_AUDIENCE.concat(TARGET_AUDIENCE).map((item, index) => {
                const Icon = iconMap[item.icon] || Briefcase
                return (
                  <div
                    key={index}
                    className="flex items-center justify-center gap-4 min-w-[160px] min-h-[40px] px-6 py-4 bg-white hover:bg-blue-50 rounded-full border border-gray-200 hover:border-blue-200 transition-all cursor-pointer group font-medium shadow-sm inline-flex"
                  >
                    <Icon className="w-6 h-6 text-gray-500 group-hover:text-[#1E3A8A] transition-colors" />
                    <span className="text-gray-800 group-hover:text-[#1E3A8A] transition-colors text-lg font-semibold">
                      {item.title}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

        </div>
        <>
          <div className="maring-allign h-10"></div>
        </>
      </section>






      {/* Services */}
      <section className="py-24 md:py-40 bg-linear-to-br from-slate-50 to-blue-50 border-y border-blue-100 shadow-sm">
        <>
          <div className="maring-allign h-10"></div>
        </>
        <div className="relative left-1/2 -translate-x-1/2 w-full max-w-6xl text-center flex flex-col items-center gap-10 px-4">

          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-[#1E3A8A]">Services</span>
            </h2>
            <>
              <div className="maring-allign h-3"></div>
            </>
            <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto">
              From Tax Filing to CFO Advisory - We&apos;ve Got You Covered
            </p>
          </div>

          {/* Services Grid */}
          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {[
              { icon: Calculator, title: 'ITR Filing', desc: 'Income tax returns filed by expert CAs', href: '/services/itr-filing' },
              { icon: FileText, title: 'GST Services', desc: 'GST registration, filing & compliance', href: '/services/gst' },
              { icon: ShieldCheck, title: 'Tax Advisory', desc: 'Expert tax planning and consultation', href: '/services' },
              { icon: Briefcase, title: 'CFO Services', desc: 'On-demand CFOs for finance management', href: '/services' },
              { icon: Building2, title: 'Business Setup', desc: 'Company incorporation & structuring', href: '/services' },
              { icon: Award, title: 'Compliance', desc: 'ROC filings & statutory compliance', href: '/services' },
            ].map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="
        bg-white rounded-2xl
        p-10
        border border-blue-100
        shadow-sm hover:shadow-xl
        transition-all duration-300
        hover:-translate-y-2
        group block
      "
              >
                {/* CENTERING CONTAINER */}
                <div className="flex flex-col items-center text-center gap-3">

                  <>
                    <div className="maring-allign h-3"></div>
                  </>
                  {/* ICON */}
                  <div className="
          w-16 h-16
          bg-blue-100
          rounded-xl
          flex items-center justify-center
          mb-6
          group-hover:scale-110
          transition-transform
        ">
                    <service.icon className="w-8 h-8 text-[#1E3A8A]" />
                  </div>

                  {/* HEADING */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {service.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-gray-600 leading-relaxed">
                    {service.desc}
                  </p>
                  <>
                    <div className="maring-allign h-3"></div>
                  </>
                </div>
              </Link>
            ))}
          </div>


          {/* CTA Button */}
          <div className="text-center ">
            <Link href="/services">
              <Button size="lg" variant="primary" className="font-semibold w-100 h-10">
                Explore All Services
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>

        </div>
        <>
          <div className="maring-allign h-10"></div>
        </>
      </section>




      {/* Pricing */}
      <section className="py-24 md:py-48 bg-gray-50 shadow-[0_10px_40px_rgba(0,0,0,0.15)]">
        <>
          <div className="maring-allign h-10"></div>
        </>
        <div className="relative left-1/2 -translate-x-1/2 w-full max-w-7xl text-center flex flex-col items-center gap-14 px-4">

          {/* Heading */}
          <div className="text-center mb-16">

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-10">
              Transparent <span className="text-[#1E3A8A]">Pricing</span> Plans
            </h2>
            <>
              <div className="maring-allign h-3"></div>
            </>
            <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto">
              Choose the plan that fits your needs
            </p>
          </div>

          {/* Pricing Grid */}
          {/* Pricing Grid */}
          {/* Pricing Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 w-full">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-white rounded-2xl border-2
        ${plan.popular ? 'border-[#1E3A8A] shadow-xl' : 'border-gray-100'}
        hover:shadow-lg transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#1E3A8A] text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    Most Popular
                  </div>
                )}

                {/* CARD PADDING */}
                <div className="p-8 h-full flex flex-col space-y-6">
                  <>
                    <div className="maring-allign h-5"></div>
                  </>
                  {/* CENTERED HEADER */}
                  <h3 className="text-lg font-bold text-gray-900 text-center mb-6">
                    {plan.name}
                  </h3>

                  {/* INNER CONTENT (THIS IS THE KEY FIX) */}
                  <div className="px-2 flex flex-col flex-grow">

                    {/* PRICE */}
                    <div className="mb-6">
                      {plan.originalPrice && (
                        <span className="text-gray-400 line-through text-sm block mb-1">
                          ₹{plan.originalPrice}
                        </span>
                      )}
                      <span className="text-4xl font-bold text-[#1E3A8A]">
                        {plan.price ? `₹${plan.price}` : 'Custom'}
                      </span>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                      {plan.description}
                    </p>

                    {/* FEATURES */}

                    <ul className="space-y-5 mb-8">
                      {plan.features.slice(0, 5).map((feature, idx) => (

                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-3" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* BUTTON */}
                    <div className="mt-auto px-2">
                      <>
                        <div className="maring-allign h-5"></div>
                      </>
                      <Link href="/pricing">
                        <Button
                          variant={plan.popular ? 'primary' : 'outline'}
                          className="w-full font-semibold h-10 w-50"
                        >
                          Get Started
                        </Button>
                      </Link>
                      <>
                        <div className="maring-allign h-10"></div>
                      </>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>





          {/* CTA */}
          <div className="text-center">
            <Link href="/pricing" className="text-[#1E3A8A] font-semibold hover:underline text-lg ">
              See Detailed Pricing Plans →
            </Link>
          </div>
        </div>
        <>
          <div className="maring-allign h-10"></div>
        </>
      </section>



      {/* Testimonials */}
      <section className="py-24 md:py-48 bg-gray-50 shadow-[0_10px_40px_rgba(0,0,0,0.15)]">
        <>
          <div className="maring-allign h-10"></div>
        </>

        <div className="relative left-1/2 -translate-x-1/2 w-full max-w-6xl text-center flex flex-col items-center gap-16 px-4">

          {/* Heading */}
          <div className="text-center mb-16 mt-16">
            <div className="mt-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Hear From Our <span className="text-[#1E3A8A]">Clients</span>
              </h2>
            </div>
          </div>

          {/* Animated Testimonials */}
          <div className="relative w-full overflow-hidden">


            <div className="flex gap-10 animate-marquee">


              {TESTIMONIALS.concat(TESTIMONIALS).slice(0, 12).map((testimonial, idx) => (
                <div
                  key={idx}
                  className="min-w-[390px] bg-white rounded-2xl p-7 pl-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
                >
                  <>
                    <div className="maring-allign h-3"></div>
                  </>
                  <div className="">

                    <div className="flex items-center gap-2 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-yellow-400 fill-yellow-400"
                        />
                      ))}
                    </div>

                    <>
                      <div className="maring-allign h-3"></div>
                    </>

                    <p className="text-gray-600 mb-5 italic leading-relaxed">
                      &quot;{testimonial.text}&quot;
                    </p>

                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 bg-[#1E3A8A] rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {testimonial.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {testimonial.source}
                        </div>
                      </div>
                    </div>

                    <>
                      <div className="maring-allign h-4"></div>
                    </>
                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* CTA Button */}
          <div className="text-center">
            <a
              href="https://www.google.com/search?q=etaxmentor"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" variant="outline" className="font-semibold">
                Read All Reviews
                <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
          </div>

        </div>

        <>
          <div className="maring-allign h-10"></div>
        </>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-48 bg-linear-to-br from-[#1E3A8A] to-[#3B82F6] text-white">
        <>
          <div className="maring-allign h-10"></div>
        </>
        <div className="relative left-1/2 -translate-x-1/2 w-full max-w-4xl flex flex-col items-center gap-12 px-4 text-center">

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Need Help with Your Income Tax Filing?
          </h2>

          <p className="text-lg md:text-xl text-blue-100 max-w-2xl leading-relaxed font-medium">
            Avoid Penalties. Maximize Deductions. File Your ITR Accurately with eTaxMentor&apos;s Trusted CAs.
            100% Compliant and Stress-Free.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full">

            <Link href="/contact" className="inline-flex">
              <Button
                size="xl"
                variant="secondary"
                className="
        min-w-[180px]
        h-11
        px-7
        rounded-full
        font-bold
        leading-none
        whitespace-nowrap
        transition-all
        hover:shadow-lg
        hover:-translate-y-0.5
      "
              >
                Contact Us Today
                <ArrowRight className="w-6 h-5 ml-1" />
              </Button>
            </Link>

            <Link href="/services/itr-filing" className="inline-flex">
              <Button
                size="xl"
                variant="outline"
                className="
        min-w-[180px]
        h-11
        px-7
        rounded-full
        font-bold
        leading-none
        whitespace-nowrap
        transition-all
        hover:shadow-lg
        hover:-translate-y-0.5
      "
              >
                Start Filing Now
              </Button>
            </Link>

          </div>

        </div>
        <>
          <div className="maring-allign h-10"></div>
        </>
      </section>



      {/* Newsletter */}

      <section className="py-24 md:py-48 bg-gray-50 shadow-[0_10px_40px_rgba(0,0,0,0.15)]">

        <div className="relative left-1/2 -translate-x-1/2 w-full max-w-3xl flex flex-col items-center gap-6 px-4 text-center"> {/* gap-12 for vertical spacing */}

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Stay Updated with eTaxMentor
          </h2>

          <p className="text-gray-600 text-lg font-medium mb-8">
            Subscribe for the latest tax news, tips, and compliance alerts directly in your inbox
          </p>

          <form className="flex flex-col sm:flex-row gap-4 w-full">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-5 py-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] text-base"
            />
            <Button type="submit" size="lg" variant="primary" className="sm:min-w-48 font-semibold">
              Subscribe Now
            </Button>
          </form>

        </div>
        <>
          <div className="maring-allign h-10"></div>
        </>
      </section>

    </div>
  )
}
