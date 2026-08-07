import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Define the FAQ items (10-15 as per user preference)
const faqItems = [
  {
    question: 'What services do you provide for international students?',
    answer: 'We offer end‑to‑end guidance for university selection, scholarship filing, visa assistance, and pre‑departure preparations.'
  },
  {
    question: 'How long does the visa application process take?',
    answer: 'Typically, the visa process takes 4‑6 weeks, but it can vary depending on the destination country and individual circumstances.'
  },
  {
    question: 'Do you provide scholarship assistance?',
    answer: 'Yes, we help identify and apply for scholarships, grants, and financial aid opportunities tailored to your profile.'
  },
  {
    question: 'Can you help me choose the right university?',
    answer: 'Our expert counsellors assess your academic background, career goals, and budget to recommend the best fit universities worldwide.'
  },
  {
    question: 'What is the cost of your consultancy services?',
    answer: 'Our pricing is transparent and varies based on the services you require – contact us for a personalized quote.'
  },
  {
    question: 'Do you offer post‑arrival support?',
    answer: 'Absolutely – we provide assistance with accommodation, bank accounts, insurance, and orientation services once you arrive.'
  },
  {
    question: 'How can I book a free counselling session?',
    answer: 'Simply click the "Book Free Counselling" button on the homepage or fill out the contact form and we will schedule a session.'
  },
  {
    question: 'What languages do your counsellors speak?',
    answer: 'Our team is fluent in English, Hindi, Tamil, Bengali, and several other regional languages.'
  },
  {
    question: 'Do you provide assistance for visa rejections?',
    answer: 'Yes, we analyze the rejection reasons and guide you through a re‑application strategy to improve success chances.'
  },
  {
    question: 'Is there a success guarantee?',
    answer: 'While we cannot guarantee admission, we boast a 99% visa success rate and a high university acceptance rate.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-16 font-inter bg-[#f8f9fe]">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12">
        <h2 className="text-3xl font-extrabold text-center text-[#5825da] mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-lg rounded-xl border border-[#5825da]/30 overflow-hidden"
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full text-left p-4 flex justify-between items-center text-[#5825da] font-medium"
              >
                <span>{item.question}</span>
                <span>{openIndex === idx ? '-' : '+'}</span>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="px-4 pb-4 text-[#5825da] text-sm"
                  >
                    {item.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
