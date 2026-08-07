import { useState } from 'react';
import { Target, ShieldCheck, GraduationCap, Globe2, Play, Sparkles, Trophy, Star, X } from 'lucide-react';
import { Section } from './Section';

export function WhyChooseUsBanner() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <Section className="py-10 bg-[#f8f9fe]">
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        
        <div className="relative rounded-3xl bg-gradient-to-br from-[#0c0728] via-[#160d3c] to-[#1f104d] p-8 lg:p-14 text-white shadow-2xl overflow-hidden border border-purple-900/30">
          
          {/* Ambient Glowing Background Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#5825da]/30 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-pink-500/20 rounded-full blur-[90px] pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-400/30 px-3.5 py-1.5 rounded-full text-purple-200 text-xs font-black tracking-widest uppercase backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-purple-300" />
                <span>WHY CHOOSE VIDESH CONSULTZ</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight text-white">
                Your Global Education Success is Our{' '}
                <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Uncompromising Commitment
                </span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal max-w-xl">
                We combine Ivy League mentor guidance with 100% transparent admission assessments and verified 99.4% embassy visa success.
              </p>

              {/* 4 Feature Highlights Grid */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                
                <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-start gap-3.5 hover:border-purple-400/40 hover:bg-white/10 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-[#5825da] text-white flex items-center justify-center shrink-0 shadow-lg shadow-[#5825da]/30">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white">Student-First Integrity</h4>
                    <p className="text-slate-300 text-xs mt-0.5">Unbiased profile-tailored university options</p>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-start gap-3.5 hover:border-blue-400/40 hover:bg-white/10 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/30">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white">100% Transparent Process</h4>
                    <p className="text-slate-300 text-xs mt-0.5">Honest audits with zero hidden fees</p>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-start gap-3.5 hover:border-amber-400/40 hover:bg-white/10 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/30">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white">Top Tier Global Alumni</h4>
                    <p className="text-slate-300 text-xs mt-0.5">Ivy League & Russell Group mentors</p>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-start gap-3.5 hover:border-emerald-400/40 hover:bg-white/10 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-emerald-600/30">
                    <Globe2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white">End-to-End Support</h4>
                    <p className="text-slate-300 text-xs mt-0.5">Pre-prep, IELTS, visa to post-landing</p>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Column - Interactive Media Card with Functional Video Modal */}
            <div className="lg:col-span-5 relative">
              <div 
                onClick={() => setIsVideoOpen(true)}
                className="relative rounded-3xl overflow-hidden border-2 border-purple-500/30 shadow-2xl group cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop"
                  alt="Student Counselling Session at Videsh Consultz"
                  className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/30 transition-colors flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white text-[#5825da] flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                    <Play className="w-7 h-7 fill-[#5825da] translate-x-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3.5 rounded-2xl text-slate-900 flex items-center justify-between shadow-lg">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center font-black">
                      <Trophy className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900">50,000+ Placements</p>
                      <p className="text-[10px] text-slate-500 font-semibold">$50M+ Scholarships Secured</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-amber-500 text-xs font-extrabold bg-amber-50 px-2 py-1 rounded-md border border-amber-200">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>4.9/5</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* WORKING VIDEO LIGHTBOX MODAL */}
        {isVideoOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="relative max-w-4xl w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20">
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-10 text-white bg-slate-900/80 hover:bg-slate-900 p-2 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
              <iframe
                src="https://www.youtube.com/embed/5qap5aO4i9A?autoplay=1"
                title="Videsh Consultz Student Journey Video"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

      </div>
    </Section>
  );
}
