import { useState, type FormEvent } from 'react';
import { Send, CheckCircle, Award, CircleCheck, MessageCircle, User, Mail, Phone, ArrowRight } from 'lucide-react';
import { FAQ } from './FAQ';
import { allCountries } from '../data/siteData';
import { Section } from './Section';

export function ContactBanner({ showFAQ = true }: { showFAQ?: boolean }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', country: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', phone: '', country: '' });
  };

  return (
    <>
      {showFAQ && <FAQ />}
      <Section id="contact" className="py-10 bg-white">
        <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="bg-gradient-to-br from-[#300c8a] via-[#4518bc] to-[#5825da] rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 items-start relative z-10">
            {/* Left Text */}
            <div className="lg:col-span-4 space-y-6">
              <div className="inline-flex items-center bg-[#5825da]/10 text-white px-3 py-1 rounded-full text-sm font-bold uppercase tracking-widest">
                <ArrowRight className="w-4 h-4 mr-1" /> Take the First Step
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white">
                Build Your Global Future Today
              </h2>
              <p className="text-white text-base sm:text-lg leading-relaxed">
                Book a free counselling session and start your journey abroad.
              </p>
            </div>

            {/* Center Form */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-6 text-slate-900 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="font-extrabold text-slate-900 text-lg mb-6 text-center">Book Your Free Counselling Session</h3>
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-0 md:grid md:grid-cols-2 md:gap-4">
                {/* Name */}
                <div className="flex items-center border border-slate-200 rounded-xl px-3 py-2 focus-within:border-[#5825da] transition-colors">
                  <User className="w-5 h-5 text-slate-400 mr-2" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="flex-1 outline-none text-sm"
                    required
                  />
                </div>
                {/* Email */}
                <div className="flex items-center border border-slate-200 rounded-xl px-3 py-2 focus-within:border-[#5825da] transition-colors">
                  <Mail className="w-5 h-5 text-slate-400 mr-2" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="flex-1 outline-none text-sm"
                    required
                  />
                </div>
                {/* Phone */}
                <div className="flex items-center border border-slate-200 rounded-xl px-3 py-2 focus-within:border-[#5825da] transition-colors col-span-2">
                  <Phone className="w-5 h-5 text-slate-400 mr-2" />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    className="flex-1 outline-none text-sm"
                    required
                  />
                </div>
                {/* Country */}
                <div className="flex items-center border border-slate-200 rounded-xl px-3 py-2 focus-within:border-[#5825da] transition-colors">
                  <select
                    value={form.country}
                    onChange={e => setForm({ ...form, country: e.target.value })}
                    className="flex-1 outline-none text-sm text-slate-600 bg-transparent"
                    required
                  >
                    <option value="" disabled>Preferred Country</option>
                    {allCountries.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                {/* Submit */}
                <button
                  type="submit"
                  disabled={sent}
                  className="col-span-2 w-full bg-gradient-to-r from-[#5825da] to-[#4518bc] hover:from-[#461bc2] hover:to-[#300c8a] text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                >
                  {sent ? <><CheckCircle className="w-4 h-4" /> Thank You! We'll Contact You Soon</> : <><Send className="w-4 h-4" /> Book Free Session</>}
                </button>
              </form>
            </div>

            {/* Right Benefits */}
            <div className="lg:col-span-3 space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-purple-200" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Expert Guidance</h4>
                  <p className="text-purple-200 text-xs">15+ Years of Experience</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <CircleCheck className="w-5 h-5 text-purple-200" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">100% Free Counselling</h4>
                  <p className="text-purple-200 text-xs">No Hidden Charges</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-purple-200" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Quick Response</h4>
                  <p className="text-purple-200 text-xs">We'll Contact You Soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </Section>
    </>
  );
}
