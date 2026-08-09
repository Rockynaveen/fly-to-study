import {
  ArrowRight,
  Globe,
  Building2,
  Shield,
  Clock,
  Plane,
} from "lucide-react";
import { motion } from "framer-motion";
import { CountUp } from "./CountUp";
import { Hero3DCardShowcase } from "./3d/Hero3DCardShowcase";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f0ebff] min-h-screen flex items-center pt-24 sm:pt-28 pb-6">
      {/* Full 100vh Height Right Artwork */}
      <motion.div 
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute top-12 right-0 bottom-0 w-full lg:w-[62%] pointer-events-none flex items-end justify-end overflow-hidden"
      >
        <img
          src="/hero-image.png"
          alt="Global Education Endless Opportunities"
          className="h-full w-full object-cover object-right-bottom"
        />
        {/* Horizontal gradient overlay blending only the extreme left edge */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f0ebff] via-[#f0ebff]/10 to-transparent" />
      </motion.div>

      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-6 items-center">

          {/* LEFT CONTENT COLUMN (6 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-3 py-1"
          >

            {/* Pill Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#5825da]/10 border border-[#5825da]/20 px-3.5 py-1.5 rounded-full text-[#5825da] text-xs font-bold tracking-wide uppercase"
            >
              <Plane className="w-3.5 h-3.5 -rotate-12" />
              <span>India's #1 Overseas Education Partner</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.15] tracking-tight"
            >
              Fly To Study <br />
              <span className="bg-gradient-to-r from-[#5825da] via-[#6c3ce9] to-[#4319b8] bg-clip-text text-transparent">
                Dream • Learn • Achieve
              </span>
            </motion.h1>

            {/* Paragraph */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl font-normal"
            >
              Your gateway to top international universities. We offer personalized counselling, 100% visa assistance, scholarship guidance & end-to-end support for your dream education abroad.
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#5825da] hover:bg-[#461bc2] text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all hover:scale-105 shadow-md hover:shadow-lg"
              >
                <span>Book Free Counselling</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#destinations"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm px-6 py-3.5 rounded-xl border border-slate-200 transition-all hover:scale-105 shadow-xs"
              >
                <span>Explore Countries</span>
              </a>
            </motion.div>

            {/* Bottom 4-Column Quick Stats Row */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200/80"
            >
              <div className="flex items-center gap-2.5 group hover:-translate-y-0.5 transition-transform">
                <div className="w-9 h-9 rounded-xl bg-[#5825da]/10 flex items-center justify-center shrink-0 group-hover:bg-[#5825da] transition-colors">
                  <Globe className="w-4 h-4 text-[#5825da] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight tracking-tight">
                    <CountUp end={25} suffix="+" duration={1800} />
                  </p>
                  <p className="text-slate-500 text-[11px] font-medium">Countries</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 group hover:-translate-y-0.5 transition-transform">
                <div className="w-9 h-9 rounded-xl bg-[#5825da]/10 flex items-center justify-center shrink-0 group-hover:bg-[#5825da] transition-colors">
                  <Building2 className="w-4 h-4 text-[#5825da] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight tracking-tight">
                    <CountUp end={1000} suffix="+" duration={2000} />
                  </p>
                  <p className="text-slate-500 text-[11px] font-medium">Universities</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 group hover:-translate-y-0.5 transition-transform">
                <div className="w-9 h-9 rounded-xl bg-[#5825da]/10 flex items-center justify-center shrink-0 group-hover:bg-[#5825da] transition-colors">
                  <Shield className="w-4 h-4 text-[#5825da] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight tracking-tight">
                    <CountUp end={10000} suffix="+" duration={2200} /> Visas
                  </p>
                  <p className="text-slate-500 text-[11px] font-medium">99% Success Rate</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 group hover:-translate-y-0.5 transition-transform">
                <div className="w-9 h-9 rounded-xl bg-[#5825da]/10 flex items-center justify-center shrink-0 group-hover:bg-[#5825da] transition-colors">
                  <Clock className="w-4 h-4 text-[#5825da] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight tracking-tight">
                    <CountUp end={15} suffix="+" duration={1800} /> Yrs
                  </p>
                  <p className="text-slate-500 text-[11px] font-medium">Excellence</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

            {/* RIGHT 3D CARD SHOWCASE COLUMN (6 cols) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative z-20 flex items-center justify-center min-h-[440px]"
            >
              <Hero3DCardShowcase />
            </motion.div>

          </div>
        </div>
      </section>
    );
}