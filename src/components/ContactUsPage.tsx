import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Home,
  ChevronRight,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { allCountries } from '../data/siteData';
import { FAQ } from './FAQ';

// Zod Schema Definition (Shadcn UI Pattern)
const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Full name must be at least 2 characters' }),
  phone: z.string().min(10, { message: 'Phone number must be at least 10 digits' }),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  country: z.string().optional(),
  message: z.string().min(5, { message: 'Message must be at least 5 characters long' }),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

interface ContactUsPageProps {
  onNavigateHome: () => void;
}

export function ContactUsPage({ onNavigateHome }: ContactUsPageProps) {
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      country: '',
      message: ''
    }
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulate API submission
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmittedData(data);
    setTimeout(() => {
      reset();
      setSubmittedData(null);
    }, 6000);
  };

  return (
    <div className="pt-24 pb-16 bg-[#f8f9fe] min-h-screen">
      
      {/* BREADCRUMBS BAR */}
      <div className="bg-white/90 backdrop-blur-md border-b border-slate-200/60 sticky top-20 z-40 py-3.5 mb-8">
        <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <button 
              onClick={onNavigateHome} 
              className="flex items-center gap-1 hover:text-[#5825da] transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[#5825da] font-extrabold">Contact Us</span>
          </div>

          <span className="text-xs font-bold text-slate-500">
            Mon - Sat: 9:00 AM - 7:00 PM IST
          </span>
        </div>
      </div>

      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">

        {/* PAGE HEADER */}
        <div className="max-w-2xl mb-10 space-y-2">
          <span className="text-[#5825da] text-xs font-bold uppercase tracking-widest">GET IN TOUCH</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Contact Our Admissions Team
          </h1>
          <p className="text-slate-600 text-sm font-medium">
            Have questions about study abroad options, scholarships, or visa guidance? Send us a message and we'll get back to you shortly.
          </p>
        </div>

        {/* CLEAN 2-COLUMN LAYOUT */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: DIRECT CONTACT DETAILS */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-7">
              
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#5825da] flex items-center justify-center font-bold shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Phone / WhatsApp</h4>
                  <p className="text-base sm:text-lg font-bold text-slate-900">+91 98765 43210</p>
                  <p className="text-sm text-slate-500 font-semibold">+91 98765 43211</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 pt-5 border-t border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Email Us</h4>
                  <p className="text-base font-bold text-slate-900">info@videshconsultz.com</p>
                  <p className="text-sm text-slate-500 font-semibold">admissions@videshconsultz.com</p>
                </div>
              </div>

              {/* Office Address */}
              <div className="flex items-start gap-4 pt-5 border-t border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Headquarters</h4>
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">
                    Suite 504, Horizon Executive Towers, Connaught Place, New Delhi - 110001, India
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4 pt-5 border-t border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Working Hours</h4>
                  <p className="text-sm font-semibold text-slate-800">Monday – Saturday: 9:00 AM – 7:00 PM IST</p>
                  <p className="text-xs text-slate-500 font-medium">Sunday: Closed</p>
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT: SHADCN UI STYLE FORM WITH SOFTENED WEIGHTS */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-md">
          {/* FAQ Section */}
          
            
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Send Us A Message</h3>

            {submittedData ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4 animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">Message Sent Successfully!</h4>
                  <p className="text-sm text-slate-600 font-medium mt-1">
                    Thank you, <span className="font-bold text-slate-900">{submittedData.name}</span>! Our admissions desk will call you back shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-800">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      {...register('name')}
                      className={`w-full px-4 py-3.5 bg-slate-50 border rounded-2xl text-sm sm:text-base text-slate-900 font-medium focus:outline-none transition-all ${
                        errors.name 
                          ? 'border-red-500 focus:border-red-500 bg-red-50/20 text-red-900' 
                          : 'border-slate-200 focus:border-[#5825da] focus:bg-white focus:ring-2 focus:ring-[#5825da]/20'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs font-semibold text-red-500 flex items-center gap-1.5 pt-0.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Field */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-800">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      {...register('phone')}
                      className={`w-full px-4 py-3.5 bg-slate-50 border rounded-2xl text-sm sm:text-base text-slate-900 font-medium focus:outline-none transition-all ${
                        errors.phone 
                          ? 'border-red-500 focus:border-red-500 bg-red-50/20 text-red-900' 
                          : 'border-slate-200 focus:border-[#5825da] focus:bg-white focus:ring-2 focus:ring-[#5825da]/20'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs font-semibold text-red-500 flex items-center gap-1.5 pt-0.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone.message}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Email Field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-800">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="rahul@example.com"
                      {...register('email')}
                      className={`w-full px-4 py-3.5 bg-slate-50 border rounded-2xl text-sm sm:text-base text-slate-900 font-medium focus:outline-none transition-all ${
                        errors.email 
                          ? 'border-red-500 focus:border-red-500 bg-red-50/20 text-red-900' 
                          : 'border-slate-200 focus:border-[#5825da] focus:bg-white focus:ring-2 focus:ring-[#5825da]/20'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs font-semibold text-red-500 flex items-center gap-1.5 pt-0.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Target Country Field */}
                  <div className="space-y-2">
                    <label htmlFor="country" className="block text-sm font-semibold text-slate-800">
                      Target Country (Optional)
                    </label>
                    <select
                      id="country"
                      {...register('country')}
                      className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm sm:text-base text-slate-900 font-medium focus:outline-none focus:border-[#5825da] focus:bg-white focus:ring-2 focus:ring-[#5825da]/20 transition-all"
                    >
                      <option value="">Select Destination...</option>
                      {allCountries.map((c, i) => (
                        <option key={i} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message Field */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-800">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="How can we help you with your overseas education goals?"
                    {...register('message')}
                    className={`w-full px-4 py-3.5 bg-slate-50 border rounded-2xl text-sm sm:text-base text-slate-900 font-medium focus:outline-none transition-all ${
                      errors.message 
                        ? 'border-red-500 focus:border-red-500 bg-red-50/20 text-red-900' 
                        : 'border-slate-200 focus:border-[#5825da] focus:bg-white focus:ring-2 focus:ring-[#5825da]/20'
                    }`}
                  ></textarea>
                  {errors.message && (
                    <p className="text-xs font-semibold text-red-500 flex items-center gap-1.5 pt-0.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#5825da] hover:bg-[#481ec2] disabled:opacity-70 text-white rounded-2xl font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
