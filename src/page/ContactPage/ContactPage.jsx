"use client";
import { WhatsAppIcon, LinkedinIcon, InstagramIcon } from "@/components/Icons/Icons";

const perks = ["Reply within 24hrs", "Free consultation", "Clear timelines"];

export default function ContactPage() {
  return (
    <section className="min-h-screen w-full flex items-center justify-center pt-28 pb-20 px-4 sm:px-6">
      <div className="w-full max-w-lg flex flex-col items-center text-center gap-8">

        <div className="flex flex-col gap-3">
          <h1 className="text-[2rem] sm:text-[2.6rem] font-black text-[#0f172a] leading-[1.1] tracking-tight">
            Let's build something<br />
          </h1>
          <p className="text-[0.85rem] sm:text-[0.9rem] text-[#64748b] leading-relaxed max-w-sm mx-auto">
            Have a project in mind? Drop me a message on WhatsApp and let's talk.
          </p>
        </div>


        <a
          href="https://wa.me/917069439842"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-semibold text-white bg-[#22c55e] hover:bg-[#16a34a] shadow-[0_8px_30px_rgba(34,197,94,0.35)] hover:shadow-[0_12px_40px_rgba(34,197,94,0.45)] hover:-translate-y-0.5 transition-all duration-300"
        >
          <WhatsAppIcon />
          Chat on WhatsApp
        </a>

        <div className="flex items-center gap-4 w-full max-w-xs">
          <div className="flex-1 h-px bg-[#f1f5f9]" />
          <span className="text-xs text-[#cbd5e1] font-medium">or connect</span>
          <div className="flex-1 h-px bg-[#f1f5f9]" />
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://www.linkedin.com/in/raj-maher"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-[#475569] bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#6b9fff]/50 hover:text-[#6b9fff] transition-all duration-200"
          >
            <LinkedinIcon /> LinkedIn
          </a>
          <a
            href="https://www.instagram.com/pixel2profit_4u"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-[#475569] bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#f472b6]/50 hover:text-[#f472b6] transition-all duration-200"
          >
            <InstagramIcon /> Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
