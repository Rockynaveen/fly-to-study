import { useState } from 'react';
import { Star, Plane, Sparkles } from 'lucide-react';
import { Section } from './Section';

export function Testimonials() {
  const testimonialsData = [
    {
      id: 1,
      name: 'Priya Sharma',
      uni: 'University of Toronto, Canada',
      course: 'M.Sc Data Science & AI',
      country: 'Canada 🇨🇦',
      badge: '✓ $12,000 Scholarship',
      text: 'Videsh Consultz guided me at every step of my journey. Today, I am studying at my dream university in Canada!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces',
      left: '22%',
      top: '38%',
    },
    {
      id: 2,
      name: 'Kavya Nair',
      uni: 'Northeastern University, USA',
      course: 'MS Computer Science',
      country: 'USA 🇺🇸',
      badge: '✓ TA Assistantship Granted',
      text: 'Navigating US university applications and I-20 documentation was so stress-free with Videsh Consultz. Highly recommend them!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=faces',
      left: '28%',
      top: '52%',
    },
    {
      id: 3,
      name: 'Siddharth Rao',
      uni: "King's College London, UK",
      course: 'M.Sc Finance & Investment',
      country: 'UK 🇬🇧',
      badge: '✓ £5,000 Merit Grant',
      text: 'From writing a compelling Statement of Purpose (SOP) to securing my CAS letter, their team managed everything with perfection.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces',
      left: '46%',
      top: '36%',
    },
    {
      id: 4,
      name: 'Rahul Verma',
      uni: 'TU Munich, Germany',
      course: 'M.Sc Automotive Engineering',
      country: 'Germany 🇩🇪',
      badge: '✓ 100% Tuition Waiver',
      text: 'Studying tuition-free in Germany sounded impossible until Videsh Consultz guided me through the entire APS & visa process smoothly!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=faces',
      left: '52%',
      top: '48%',
    },
    {
      id: 5,
      name: 'Ananya Patel',
      uni: 'University of Melbourne, Australia',
      course: 'Master of Business Analytics',
      country: 'Australia 🇦🇺',
      badge: '✓ Visa Approved in 3 Days',
      text: 'The mock visa interviews conducted by Videsh Consultz gave me huge confidence. My Australian visa was approved in just 3 days!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=faces',
      left: '82%',
      top: '68%',
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const current = testimonialsData[activeIdx];

  return (
    <Section id="testimonials" className="py-10 bg-white relative overflow-hidden">
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <p className="text-[#5825da] text-xs font-black tracking-widest uppercase flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>STUDENT REVIEWS ACROSS THE GLOBE</span>
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Hear From Our <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#5825da] via-[#6c3ce9] to-[#2563eb] bg-clip-text text-transparent">
              Successful Students
            </span>
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm max-w-xl mx-auto">
            Click on any student photo on the world map below to read their review and success story.
          </p>
        </div>

        {/* DOTTED WORLD MAP INTERACTIVE STAGE */}
        <div className="relative min-h-[480px] sm:min-h-[540px] w-full flex items-center justify-center my-2">
          
          {/* Purple Floating Airplane Outline on Left */}
          <div className="absolute left-4 sm:left-10 top-12 text-[#5825da] opacity-85 animate-float pointer-events-none z-10">
            <Plane className="w-10 h-10 sm:w-12 sm:h-12 -rotate-45" />
          </div>

          {/* ACCURATE PURPLE DOTTED WORLD MAP CONTINENTS BACKGROUND MASK */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-2 opacity-40">
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full max-w-5xl"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="purple-dot-matrix" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="2.5" cy="2.5" r="1.8" fill="#5825da" />
                </pattern>
                <mask id="world-map-continents">
                  <g fill="#ffffff">
                    {/* North America / Canada & USA */}
                    <path d="M120,60 C160,40 240,45 290,75 C310,105 320,145 280,180 C240,210 190,205 150,175 C110,145 95,100 120,60 Z" />
                    <path d="M220,170 C270,180 310,210 270,240 C230,250 190,225 180,200 Z" />
                    {/* South America */}
                    <path d="M250,250 C310,265 300,340 270,410 C240,450 210,430 220,360 C230,300 225,270 250,250 Z" />
                    {/* Europe */}
                    <path d="M460,75 C520,60 570,80 580,120 C560,155 500,165 460,150 C435,135 440,95 460,75 Z" />
                    <path d="M440,110 C455,100 465,115 450,125 Z" /> {/* UK Island */}
                    {/* Africa */}
                    <path d="M450,165 C540,155 580,210 570,280 C540,360 480,410 440,350 C420,300 425,220 450,165 Z" />
                    <path d="M575,300 C590,305 585,340 570,345 Z" /> {/* Madagascar */}
                    {/* Asia & Russia */}
                    <path d="M570,65 C700,35 840,45 910,95 C930,145 880,210 810,230 C740,240 680,215 620,185 C570,160 550,105 570,65 Z" />
                    <path d="M680,225 C720,230 740,270 710,290 C680,295 660,265 680,225 Z" /> {/* India Peninsular */}
                    <path d="M860,160 C880,165 870,215 850,220 Z" /> {/* Japan */}
                    {/* Australia & Oceania */}
                    <path d="M760,300 C840,285 890,320 895,370 C880,420 810,435 770,400 C740,365 745,325 760,300 Z" />
                    <path d="M895,385 C910,390 905,420 890,425 Z" /> {/* New Zealand */}
                  </g>
                </mask>
              </defs>
              <rect width="1000" height="500" fill="url(#purple-dot-matrix)" mask="url(#world-map-continents)" />
            </svg>
          </div>

          {/* ACTIVE STUDENT SPEECH BUBBLE CARD */}
          <div
            className="absolute z-30 transition-all duration-500 ease-out transform -translate-x-1/2 -translate-y-full mb-6 w-full max-w-sm sm:max-w-md px-4"
            style={{
              left: current.left,
              top: `calc(${current.top} - 18px)`,
            }}
          >
            <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-[#5825da] shadow-2xl relative text-left transition-all">
              
              {/* Pointer Arrow Tail pointing directly down to student photo */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[12px] border-t-[#5825da]" />
              <div className="absolute -bottom-[9px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white" />

              {/* Quote Text */}
              <p className="text-slate-800 text-xs sm:text-sm font-semibold leading-relaxed mb-3">
                "{current.text}"
              </p>

              {/* Star Rating & Badge */}
              <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-50 text-[#5825da] border border-purple-200">
                  {current.badge}
                </span>
              </div>

            </div>
          </div>

          {/* STUDENT PHOTO AVATARS POSITIONS ACROSS THE WORLD MAP */}
          <div className="absolute inset-0 max-w-5xl mx-auto">
            {testimonialsData.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveIdx(idx)}
                  className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 group z-20"
                  style={{ left: item.left, top: item.top }}
                >
                  <div className="flex flex-col items-center">
                    
                    {/* Round Photo Avatar Container */}
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`rounded-full object-cover transition-all duration-300 ${
                          isActive
                            ? 'w-14 h-14 sm:w-16 sm:h-16 border-4 border-[#5825da] ring-4 ring-[#5825da]/20 shadow-xl scale-110'
                            : 'w-10 h-10 sm:w-12 sm:h-12 border-2 border-white ring-2 ring-[#5825da]/50 shadow-md opacity-85 group-hover:opacity-100 group-hover:scale-110'
                        }`}
                      />

                      {/* Small Purple Indicator Dot */}
                      <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-[#5825da] border-2 border-white rounded-full shadow-xs" />
                    </div>

                    {/* Student Name & Subtitle below active avatar */}
                    {isActive && (
                      <div className="mt-2 text-center whitespace-nowrap animate-fade-in">
                        <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight">
                          {item.name}
                        </h4>
                        <p className="text-[#5825da] text-xs font-bold mt-0.5">
                          {item.country}
                        </p>
                      </div>
                    )}

                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </Section>
  );
}
