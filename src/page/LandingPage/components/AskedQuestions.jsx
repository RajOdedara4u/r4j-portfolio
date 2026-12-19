"use client";
import { useState } from "react";

const questions = [
  {
    q: "How long does it take to deliver a pre-built application or website?",
    a: "We usually complete the entire pre-built application or website development within 14 days, including deployment, testing, and final handover.",
  },
  {
    q: "Do you provide the complete source code after development?",
    a: "Yes, absolutely. Once the development is complete and the final payment is processed, we hand over the entire source code, along with all project files and credentials. The complete authority of the code remains yours.",
  },
  {
    q: "What's the difference between a pre-built and a custom development project?",
    a: "Our pre-built projects come with ready-made modules that can be quickly deployed and customized with your branding—perfect for fast launches. Custom development is built from scratch according to your unique requirements, giving you complete flexibility in design, functionality, and integrations.",
  },
  {
    q: "Do you provide maintenance and support after delivery?",
    a: "Yes, we provide 6 months of maintenance and support after project delivery. During this period, if there's any glitch, bug, or technical issue, our team will resolve it promptly at no extra cost.",
  },
  {
    q: "What technologies do you use for development?",
    a: "We use modern technologies like React JS, React Native, Node JS, and Next JS for frontend and backend, along with Figma for UI/UX design and Hostinger/AWS for hosting. This ensures high performance, scalability, and long-term reliability.",
  },
];

const FAQItem = ({ item, index, open, onToggle }) => (
  <div
    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
      open
        ? "border-[#a78bfa]/40 bg-white shadow-[0_8px_30px_rgba(167,139,250,0.12)]"
        : "border-[#f1f1f1] bg-[#fafafa] hover:border-[#e2e2e2] hover:bg-white"
    }`}
  >
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
    >
      <div className="flex items-center gap-3">
        <span className={`shrink-0 text-xs font-semibold w-6 h-6 rounded-lg flex items-center justify-center transition-colors duration-300 ${
          open ? "bg-[#a78bfa]/15 text-[#7c3aed]" : "bg-[#f3f4f6] text-[#9ca3af]"
        }`}>
          {index + 1}
        </span>
        <span className="text-[0.82rem] sm:text-[0.9rem] font-medium text-[#111827] leading-snug">
          {item.q}
        </span>
      </div>
      <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
        open ? "bg-[#a78bfa]/15 text-[#7c3aed] rotate-45" : "bg-[#f3f4f6] text-[#9ca3af]"
      }`}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      </span>
    </button>

    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
      <p className="px-5 pb-4 pt-3 text-[0.78rem] sm:text-[0.85rem] text-[#6b7280] leading-relaxed border-t border-[#f3f4f6]">
        {item.a}
      </p>
    </div>
  </div>
);

const AskedQuestions = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="relative max-w-[90%] mx-auto py-5 md:py-10 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="text-center px-4 mb-8">
          <h2 className="mt-1 text-[1.4rem] sm:text-[1.8rem] md:text-[2.2rem] font-black text-black leading-tight">
            Frequently Asked{" "}
            <span className="relative inline-block text-[var(--text-red)]">
              Questions
              <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 180 8" preserveAspectRatio="none" style={{ height: "7px" }}>
                <path d="M0,6 Q45,0 90,5 Q135,10 180,3" stroke="#a78bfa" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="mt-2 text-[0.75rem] sm:text-[0.85rem] md:text-[0.9rem] max-w-lg text-[var(--text-secondary)] mx-auto">
            Answers to the most common questions about timelines, ownership, and support.
          </p>
          <div className="mx-auto mt-5 mb-5 h-1 w-16 rounded-full bg-[#a78bfa]" />
        </div>

        <div className="space-y-3">
          {questions.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              index={index}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AskedQuestions;
