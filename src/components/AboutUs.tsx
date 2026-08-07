import { 
  Sparkles, 
  Target, 
  ShieldCheck, 
  GraduationCap, 
  Globe2, 
  Award, 
  Users, 
  CheckCircle2, 
  ArrowRight,
  HeartHandshake,
  BookOpenCheck
} from 'lucide-react';
import { Section } from './Section';

export function AboutUs() {
  const coreValues = [
    {
      icon: Target,
      title: 'Student-First Integrity',
      desc: 'We offer completely unbiased, profile-tailored university options suited to your budget and career goals.',
      badge: 'Pillar 01',
    },
    {
      icon: ShieldCheck,
      title: '100% Transparent Process',
      desc: 'Honest admission eligibility assessments with no hidden charges or misleading university promises.',
      badge: 'Pillar 02',
    },
    {
      icon: GraduationCap,
      title: 'Top Tier Global Alumni',
      desc: 'Our counsellors are Ivy League & Russell Group alumni who have navigated the exact admission process.',
      badge: 'Pillar 03',
    },
    {
      icon: Globe2,
      title: 'End-to-End Support',
      desc: 'From IELTS prep, SOP crafting, and scholarship filing to visa approval & post-landing stay arrangements.',
      badge: 'Pillar 04',
    },
  ];

  const leadershipTeam = [
    {
      name: 'Dr. Rajesh Sharma',
      role: 'Founder & Managing Director',
      degree: 'Ph.D. Education (Harvard Alumnus)',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=faces',
      bio: 'Pioneered ethical overseas student counselling in India with over 18 years of higher education leadership.',
    },
    {
      name: 'Ananya Sen',
      role: 'Head of Global Admissions',
      degree: 'M.A. Oxford University, UK',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces',
      bio: 'Former admissions advisor who has personally evaluated over 12,000+ university SOPs and scholarship files.',
    },
    {
      name: 'Karan Malhotra',
      role: 'Chief Visa & Financial Aid Officer',
      degree: 'LL.M. International Law (NUS)',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=faces',
      bio: 'Expert in embassy visa compliance with a 99.4% student visa approval rate across US, UK, Canada & Europe.',
    },
  ];

  const milestones = [
    { year: '2010', title: 'Established Videsh Consultz', detail: 'Started with 1 office & 50 pioneer students.' },
    { year: '2015', title: '25+ Country Partnerships', detail: 'Onboarded 500+ top global partner universities.' },
    { year: '2020', title: '$30M+ Scholarships Secured', detail: 'Awarded merit grants & TA/RA assistantships.' },
    { year: '2026', title: '#1 Overseas Consultancy', detail: '50,000+ placed students with 99% visa success.' },
  ];

  return (
    <Section id="about" className="pt-24 sm:pt-28 pb-12 bg-white relative overflow-hidden">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#5825da]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#5825da]/10 border border-[#5825da]/20 px-3.5 py-1.5 rounded-full text-[#5825da] text-xs font-black tracking-widest uppercase">
            <Sparkles className="w-4 h-4 text-[#5825da]" />
            <span>ABOUT VIDESH CONSULTZ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Transforming Global Education Aspirations Into <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#5825da] via-[#6c3ce9] to-[#2563eb] bg-clip-text text-transparent">
              Real Overseas Success
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Since 2010, Videsh Consultz has guided over 50,000 students to secure admissions and full scholarships at top-ranked universities across the USA, Canada, UK, Germany, Australia, and 25+ countries.
          </p>
        </div>

        {/* HERO STORY CARD + STATS GRID */}
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-16">
          
          {/* Left Column: Image & Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 group">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop"
                alt="Students studying abroad with Videsh Consultz"
                className="w-full h-[400px] sm:h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
              
              {/* Overlay Text */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="bg-[#5825da] px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
                  15+ Years Excellence
                </span>
                <h3 className="text-xl sm:text-2xl font-black">
                  Guiding Students to the World's Premier Universities
                </h3>
                <p className="text-slate-200 text-xs sm:text-sm font-medium">
                  We demystify complex university applications, visa interviews, and financial grants.
                </p>
              </div>
            </div>

            {/* Floating Trust Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-4 sm:p-5 rounded-2xl border border-slate-150 shadow-xl hidden sm:flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-900 font-black text-sm">99% Visa Approval</p>
                <p className="text-slate-500 text-xs font-semibold">100% Honest Guidance</p>
              </div>
            </div>

          </div>

          {/* Right Column: Story Text & Core Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="text-[#5825da] text-xs font-black uppercase tracking-widest">
                OUR MISSION & VISION
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Empowering Students With Transparent & Ethical Overseas Counselling
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                At Videsh Consultz, we believe higher education is the single most powerful springboard for career advancement. Our dedicated counsellors provide personalized 1-on-1 mentorship to ensure every student finds their ideal course, country, and scholarship opportunity.
              </p>
            </div>

            {/* Checkmark Highlights */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <HeartHandshake className="w-5 h-5 text-[#5825da] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">Unbiased Career Mapping</span>
              </div>
              <div className="flex items-center gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <Award className="w-5 h-5 text-[#5825da] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">$50M+ Scholarship Grants</span>
              </div>
              <div className="flex items-center gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <BookOpenCheck className="w-5 h-5 text-[#5825da] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">Expert SOP & LOR Review</span>
              </div>
              <div className="flex items-center gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <Users className="w-5 h-5 text-[#5825da] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">1000+ Partner Universities</span>
              </div>
            </div>

            {/* Quick Stat Pill Bar */}
            <div className="grid grid-cols-4 gap-2 pt-4 border-t border-slate-100 text-center">
              <div className="p-2">
                <p className="text-lg sm:text-2xl font-black text-[#5825da]">50K+</p>
                <p className="text-[10px] sm:text-xs font-bold text-slate-500">Students</p>
              </div>
              <div className="p-2">
                <p className="text-lg sm:text-2xl font-black text-[#5825da]">25+</p>
                <p className="text-[10px] sm:text-xs font-bold text-slate-500">Countries</p>
              </div>
              <div className="p-2">
                <p className="text-lg sm:text-2xl font-black text-[#5825da]">$50M+</p>
                <p className="text-[10px] sm:text-xs font-bold text-slate-500">Scholarships</p>
              </div>
              <div className="p-2">
                <p className="text-lg sm:text-2xl font-black text-[#5825da]">99%</p>
                <p className="text-[10px] sm:text-xs font-bold text-slate-500">Visa Success</p>
              </div>
            </div>

          </div>

        </div>

        {/* CORE VALUES CARDS GRID */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-[#5825da] text-xs font-black uppercase tracking-widest">WHY VIDESH CONSULTZ</span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Our Foundational Pillars of Excellence
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50/70 hover:bg-white p-6 rounded-2xl border border-slate-150 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[#5825da]/10 text-[#5825da] flex items-center justify-center group-hover:bg-[#5825da] group-hover:text-white transition-all">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-slate-200/70 text-slate-600">
                        {val.badge}
                      </span>
                    </div>

                    <h4 className="text-lg font-black text-slate-900 tracking-tight group-hover:text-[#5825da] transition-colors">
                      {val.title}
                    </h4>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* LEADERSHIP TEAM SECTION */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-[#5825da] text-xs font-black uppercase tracking-widest">EXPERT LEADERSHIP</span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Meet Our Senior Education Advisors
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm">
              Led by alumni of top universities with decades of global admissions expertise.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadershipTeam.map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-slate-150 shadow-lg hover:shadow-xl transition-all group relative overflow-hidden flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-56 rounded-2xl object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div>
                    <span className="text-[11px] font-bold text-[#5825da] uppercase tracking-wider block mb-1">
                      {member.role}
                    </span>
                    <h4 className="text-xl font-black text-slate-900">{member.name}</h4>
                    <p className="text-slate-500 text-xs font-semibold mb-3">{member.degree}</p>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                      "{member.bio}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MILESTONE TIMELINE */}
        <div className="bg-gradient-to-r from-[#0e072b] to-[#1e1b4b] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#5825da]/30 blur-3xl rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto">
            <div className="text-center mb-10 space-y-2">
              <span className="text-purple-300 text-xs font-black uppercase tracking-widest">GROWTH MILESTONES</span>
              <h3 className="text-2xl sm:text-4xl font-black text-white">Our Journey of Excellence</h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {milestones.map((m, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15 hover:border-white/40 transition-all">
                  <span className="text-2xl sm:text-3xl font-black text-[#5825da] bg-white px-3 py-1 rounded-xl inline-block mb-3 shadow-md">
                    {m.year}
                  </span>
                  <h4 className="font-bold text-sm text-white mb-1">{m.title}</h4>
                  <p className="text-slate-300 text-xs">{m.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-left">
                <h4 className="font-extrabold text-lg text-white">Ready to Begin Your Study Abroad Chapter?</h4>
                <p className="text-slate-300 text-xs sm:text-sm">Book a 1-on-1 profile evaluation session with our senior counsellors.</p>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-white text-[#5825da] hover:bg-slate-100 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-lg hover:scale-105 shrink-0"
              >
                <span>Book Free Session</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </Section>
  );
}
