import { useState } from 'react';
import {
  Sparkles,
  Target,
  ShieldCheck,
  GraduationCap,
  Globe2,
  ArrowRight,
  ChevronRight,
  Home,
  Star,
  Trophy,
  Calendar,
  Users,
  Check,
  Rocket
} from 'lucide-react';
import { UniversityPartners } from './UniversityPartners';
import { ContactBanner } from './ContactBanner';

interface AboutUsPageProps {
  onNavigateHome: () => void;
}

export function AboutUsPage({ onNavigateHome }: AboutUsPageProps) {
  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState(4);

  const leadershipTeam = [
    {
      name: 'Dr. Rajesh Sharma',
      role: 'Founder & Managing Director',
      degree: 'Ph.D. Education (Harvard Alumnus)',
      badge: 'HARVARD ALUMNUS 🇺🇸',
      badgeColor: 'bg-purple-100 text-[#5825da] border-purple-200',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=600&fit=crop&crop=faces',
      bio: 'Pioneered ethical overseas student counselling in India with over 18 years of higher education leadership and Ivy League mentorship.',
      stats: [
        { label: 'Experience', value: '18+ Yrs' },
        { label: 'Mentored', value: '15,000+' },
        { label: 'Focus', value: 'Global Strategy' }
      ]
    },
    {
      name: 'Ananya Sen',
      role: 'Head of Global Admissions',
      degree: 'M.A. Oxford University, UK',
      badge: 'OXFORD GRADUATE 🇬🇧',
      badgeColor: 'bg-blue-100 text-blue-700 border-blue-200',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop&crop=faces',
      bio: 'Former admissions advisor who has personally evaluated over 12,000+ university SOPs, LOR files, and merit scholarship grants.',
      stats: [
        { label: 'SOPs Audited', value: '12,000+' },
        { label: 'Merit Aid', value: '$25M+' },
        { label: 'Focus', value: 'SOP & Aid' }
      ]
    },
    {
      name: 'Karan Malhotra',
      role: 'Chief Visa & Financial Officer',
      degree: 'LL.M. International Law (NUS)',
      badge: 'NUS LAW SCHOLAR 🇸🇬',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=600&fit=crop&crop=faces',
      bio: 'Expert in embassy visa compliance and international immigration law with an industry-leading 99.4% student visa approval rate.',
      stats: [
        { label: 'Visa Rate', value: '99.4%' },
        { label: 'Audits Done', value: '8,000+' },
        { label: 'Focus', value: 'Embassy Visa' }
      ]
    },
  ];

  const milestones = [
    {
      year: '2010',
      step: '01',
      title: 'Foundation & First 50 Pioneers',
      detail: 'Established Videsh Consultz in New Delhi with a mission for transparent, ethical overseas guidance.',
      stat: '50 Pioneer Students',
      badgeColor: 'bg-purple-100 text-[#5825da]'
    },
    {
      year: '2015',
      step: '02',
      title: '25+ Global Partnerships',
      detail: 'Onboarded 500+ top-tier universities across USA, UK, Canada, Australia & Europe.',
      stat: '500+ Partner Unis',
      badgeColor: 'bg-blue-100 text-blue-700'
    },
    {
      year: '2020',
      step: '03',
      title: '$30M+ Scholarship Desk',
      detail: 'Pioneered dedicated Ivy League SOP mentorship, securing over $30M in tuition fee grants & assistantships.',
      stat: '$30M+ Grants Secured',
      badgeColor: 'bg-amber-100 text-amber-800'
    },
    {
      year: '2023',
      step: '04',
      title: '99.4% Visa Accuracy',
      detail: 'Achieved industry-leading 99.4% student visa approval rate with 0% hidden refusal risks.',
      stat: '99.4% Visa Clearances',
      badgeColor: 'bg-emerald-100 text-emerald-800'
    },
    {
      year: '2026',
      step: '05',
      title: '#1 Overseas Consultancy',
      detail: 'Crossed 50,000+ placed alumni with 1,000+ direct partner university tie-ups worldwide.',
      stat: '50,000+ Placements',
      badgeColor: 'bg-purple-600 text-white'
    },
  ];

  return (
    <div className="pt-24 pb-12 bg-[#f8f9fe] min-h-screen">

      {/* BREADCRUMBS NAVIGATION BAR */}
      <div className="bg-white/90 backdrop-blur-md border-b border-slate-200/60 sticky top-20 z-40 py-3.5 mb-8">
        <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-1 hover:text-[#5825da] transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[#5825da] font-extrabold">About Us</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs font-bold text-slate-600">
            <span className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              99.4% Visa Success Rate
            </span>
            <span className="text-slate-300">|</span>
            <span>Est. 2010</span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 space-y-4">

        {/* OPEN HERO SHOWCASE */}
        <div className="py-10 grid lg:grid-cols-12 gap-12 items-center">

          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#5825da]/10 border border-[#5825da]/20 px-4 py-1.5 rounded-full text-[#5825da] text-xs font-black tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#5825da]" />
              <span>ABOUT VIDESH CONSULTZ • EST. 2010</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-slate-900">
              Transforming Ambition Into{' '}
              <span className="bg-gradient-to-r from-[#5825da] via-[#7c3aed] to-pink-500 bg-clip-text text-transparent">
                Global Success
              </span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium max-w-2xl">
              Since 2010, Videsh Consultz has guided over <strong className="text-slate-900 font-bold">50,000+ students</strong> to secure admissions, full scholarships, and student visas across top institutions in USA, UK, Canada, Germany, Australia, and 25+ countries.
            </p>

            {/* Founder Quote Block (Open Inline) */}
            <div className="border-l-4 border-[#5825da] pl-4 py-2 my-2 space-y-1">
              <p className="text-slate-700 text-xs sm:text-sm font-medium italic leading-relaxed">
                "Every student possesses unique academic potential. Our mission is to eliminate application friction, guarantee transparency, and guide them to their dream global institution."
              </p>
              <p className="text-xs font-black text-[#5825da]">
                — Dr. Rajesh Sharma <span className="text-slate-400 font-medium">(Founder & Harvard Alumnus)</span>
              </p>
            </div>

            {/* CTAs & Trust Rating */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                onClick={onNavigateHome}
                className="inline-flex items-center justify-center gap-2 bg-[#5825da] hover:bg-[#471cb7] text-white px-7 py-3.5 rounded-2xl font-black text-sm transition-all duration-300 shadow-lg shadow-[#5825da]/25 hover:shadow-xl hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Mentorship</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-2xl border border-slate-200/80 shadow-xs">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="text-xs font-black text-slate-900">4.9/5</span>
                <span className="text-slate-400 text-xs font-semibold">(12,500+ Verified Reviews)</span>
              </div>
            </div>

          </div>

          {/* Right Hero Visual (Open Floating Image & Metrics) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 group">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop"
                alt="Students studying abroad with Videsh Consultz"
                className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-bold text-slate-200">Official Admissions Partner</p>
                <p className="text-base font-black text-white">1,000+ Direct Global University Alliances</p>
              </div>
            </div>

            {/* Floating Metric Pill 1 */}
            <div className="absolute -top-4 -left-4 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#5825da] flex items-center justify-center font-black">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-black text-slate-900">50,000+</p>
                <p className="text-[10px] text-slate-500 font-bold">Placed Alumni</p>
              </div>
            </div>

            {/* Floating Metric Pill 2 */}
            <div className="absolute -bottom-4 -right-4 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-black">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-black text-slate-900">99.4%</p>
                <p className="text-[10px] text-slate-500 font-bold">Visa Approvals</p>
              </div>
            </div>

          </div>

        </div>

        {/* WHY VIDESH CONSULTZ SECTION */}
        <div className="py-10 space-y-10">

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#5825da]/10 border border-[#5825da]/20 px-4 py-1.5 rounded-full text-[#5825da] text-xs font-black tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#5825da]" />
              <span>WHY VIDESH CONSULTZ</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Our Foundational Pillars of Excellence
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
              We combine Ivy League mentorship with 100% transparent admission processes so you can study abroad with complete confidence.
            </p>
          </div>

          {/* 4 OPEN PILLAR CARDS */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Pillar 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#5825da] flex items-center justify-center font-black group-hover:bg-[#5825da] group-hover:text-white transition-colors">
                    <Target className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-purple-50 text-[#5825da]">
                    Pillar 01
                  </span>
                </div>

                <div>
                  <span className="text-xs font-bold text-[#5825da] block mb-1">100% UNBIASED</span>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-[#5825da] transition-colors">
                    Student-First Integrity
                  </h3>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed">
                  We offer completely unbiased, profile-tailored university options suited to your exact academic profile and career goals.
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Profile-first program selection</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Budget & scholarship alignment</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Zero forced commercial push</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                    Pillar 02
                  </span>
                </div>

                <div>
                  <span className="text-xs font-bold text-blue-600 block mb-1">NO HIDDEN CHARGES</span>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                    100% Transparent Process
                  </h3>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed">
                  Honest admission feasibility assessments with complete visibility into every application step, document filing, and fee structure.
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Transparent eligibility audit</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Live portal application tracking</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Zero surprise commission fees</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-black group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800">
                    Pillar 03
                  </span>
                </div>

                <div>
                  <span className="text-xs font-bold text-amber-600 block mb-1">GLOBAL ALUMNI</span>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-amber-600 transition-colors">
                    Top Tier Global Alumni
                  </h3>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed">
                  Our counsellors are Ivy League & Russell Group graduates who have navigated the exact admission process and personally mentor your file.
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>1-on-1 SOP & LOR essay polish</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Insider admissions strategies</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Access to global alumni network</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Globe2 className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800">
                    Pillar 04
                  </span>
                </div>

                <div>
                  <span className="text-xs font-bold text-emerald-600 block mb-1">END-TO-END</span>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-600 transition-colors">
                    End-to-End Support
                  </h3>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed">
                  From test prep (IELTS/GRE) & scholarship filing to 99.4% visa approval guarantee and post-arrival housing arrangements.
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>IELTS/GRE & TA/RA assistantship</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>99.4% Embassy visa prep</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Housing & post-arrival stay support</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>

        </div>

        {/* EXPERT LEADERSHIP SECTION */}
        <div className="py-10 space-y-10">

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#5825da]/10 border border-[#5825da]/20 px-4 py-1.5 rounded-full text-[#5825da] text-xs font-black tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#5825da]" />
              <span>EXPERT LEADERSHIP</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Guided By Global Admissions Leaders
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
              Our senior leadership consists of former university admissions advisors, Ivy League Ph.Ds, and international law scholars.
            </p>
          </div>

          {/* 3 LEADERSHIP CARDS (OPEN & CLEAN) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadershipTeam.map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">

                  {/* Photo & Badge */}
                  <div className="relative rounded-xl overflow-hidden shadow-xs">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${member.badgeColor}`}>
                        {member.badge}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[#5825da] uppercase tracking-wider block">
                      {member.role}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 group-hover:text-[#5825da] transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-slate-500 text-xs font-bold">{member.degree}</p>
                    <p className="text-slate-600 text-xs leading-relaxed pt-1 italic">
                      "{member.bio}"
                    </p>
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center">
                    {member.stats.map((st, sIdx) => (
                      <div key={sIdx} className="bg-slate-50 p-2 rounded-lg">
                        <p className="text-xs font-black text-[#5825da]">{st.value}</p>
                        <p className="text-[9px] font-bold text-slate-500">{st.label}</p>
                      </div>
                    ))}
                  </div>

                </div>

                {/* CTA Button */}
                <a
                  href="#contact"
                  onClick={onNavigateHome}
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-[#5825da] text-white py-2.5 rounded-xl font-extrabold text-xs transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 text-purple-300" />
                  <span>Request Mentorship With {member.name.split(' ')[0]}</span>
                </a>
              </div>
            ))}
          </div>

        </div>

        {/* 15-YEAR MILESTONES */}
        <div className="py-10 space-y-10">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#5825da]/10 border border-[#5825da]/20 px-4 py-1.5 rounded-full text-[#5825da] text-xs font-bold tracking-widest uppercase">
              <Rocket className="w-3.5 h-3.5 text-[#5825da]" />
              <span>15-YEAR MILESTONES & ROADMAP</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              Our 15-Year Growth Journey
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
              Click any era phase below to explore our milestones from pioneer founding to becoming India's #1 overseas education consultancy.
            </p>
          </div>

          {/* SPLIT OPEN TIMELINE MATRIX */}
          <div className="grid lg:grid-cols-12 gap-8 items-stretch pt-2">

            {/* Left: Era Phase Selector */}
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                SELECT ERA PHASE:
              </div>

              {milestones.map((m, idx) => {
                const isActive = activeMilestoneIndex === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveMilestoneIndex(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${isActive
                        ? 'bg-[#5825da] text-white border-[#5825da] shadow-md'
                        : 'bg-white hover:bg-purple-50/50 text-slate-800 border-slate-200/80'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${isActive ? 'bg-white text-[#5825da]' : 'bg-slate-100 text-slate-800'
                        }`}>
                        {m.year}
                      </span>

                      <div>
                        <span className={`text-[10px] font-medium uppercase tracking-wider block ${isActive ? 'text-purple-200' : 'text-slate-500'
                          }`}>
                          Phase {m.step}
                        </span>
                        <h3 className={`text-xs font-semibold ${isActive ? 'text-white' : 'text-slate-800 group-hover:text-[#5825da]'
                          }`}>
                          {m.title}
                        </h3>
                      </div>
                    </div>

                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-300'
                      }`} />
                  </button>
                );
              })}
            </div>

            {/* Right: Open Spotlight Detail Display */}
            <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-6">

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#5825da] uppercase tracking-widest bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
                    ERA SPOTLIGHT • {milestones[activeMilestoneIndex].year}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Phase {milestones[activeMilestoneIndex].step} of 05
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {milestones[activeMilestoneIndex].title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {milestones[activeMilestoneIndex].detail}
                </p>

                {/* Stat Pill */}
                <div className="bg-purple-50/80 p-4 rounded-xl border border-purple-100">
                  <span className="text-[10px] font-bold text-[#5825da] uppercase tracking-widest block mb-1">
                    KEY ERA ACHIEVED METRIC
                  </span>
                  <p className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-500" />
                    <span>{milestones[activeMilestoneIndex].stat}</span>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-500" /> 100% Verified Growth Record
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#5825da]" /> 99.4% Visa Success
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* UNIVERSITY PARTNERS SECTION EMBEDDED */}
        <UniversityPartners />

        {/* CONTACT BANNER EMBEDDED */}
        <ContactBanner showFAQ={false} />

      </div>
    </div>
  );
}
