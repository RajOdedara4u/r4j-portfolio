"use client";
import Image from "next/image";

export default function AboutCard() {
  return (
    <div className="relative z-10 w-full mx-auto py-5 md:py-10">

      <div className="sm:hidden px-4" data-aos="fade-up" suppressHydrationWarning>
        <div className="relative w-full rounded-[2rem] bg-white border border-[#f0f0f0] shadow-[0_18px_60px_rgba(15,23,42,0.12)] overflow-hidden">
          <div className="relative h-80">
            <Image src="/me.jpg" alt="Raj Odedara" fill priority className="object-cover" />
          </div>
          <div className="border-t border-[#f0f0f0] bg-[#fafafa] px-5 py-3 flex items-center justify-between gap-0.5">
            <p className="text-sm font-bold text-[#0f172a]">Raj Odedara</p>
            <p className="text-[11px] text-[#94a3b8]">Full Stack Developer</p>
          </div>
          <div className="border-t border-[#f0f0f0] px-5 py-5 flex flex-col gap-3">
            <p className="text-[0.8rem] text-[#4a4a6a] leading-relaxed">
              Hello! 👋 I'm <span className="font-semibold text-[#6b9fff]">Raj Odedara</span> from Gujarat, India. I hold a Bachelor's degree in Computer Applications and have 1.5+ years of experience in web development.
            </p>
            <p className="text-[0.8rem] text-[#4a4a6a] leading-relaxed">
              I specialize in building modern web applications using <span className="font-semibold text-[#a78bfa]">MERN Stack, Next.js, NestJS</span> and other modern web tools.
            </p>
            <p className="text-[0.8rem] text-[#4a4a6a] leading-relaxed">
              My journey started with an internship building real-time apps, which led to a trainee role and then a full-time developer position. I'm passionate about learning new technologies and contributing to impactful projects. 🚀
            </p>
          </div>
        </div>
      </div>

      <div className="hidden sm:grid grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto px-6 lg:px-8">

        <div suppressHydrationWarning className="flex flex-col gap-5" data-aos="fade-right">
          <span className="inline-flex items-center text-xs font-semibold text-black/80 tracking-[0.2em] uppercase w-fit">
            About Me
          </span>
          <p className="text-sm text-[#4a4a6a] leading-relaxed">
            Hello! 👋 I'm <span className="font-semibold text-[#6b9fff]">Raj Odedara</span> from Gujarat, India. I hold a Bachelor's degree in Computer Applications and have 1.5+ years of experience in web development.
          </p>
          <p className="text-sm text-[#4a4a6a] leading-relaxed">
            I specialize in building modern web applications using <span className="font-semibold text-[#a78bfa]">MERN Stack, Next.js, NestJS</span> and other modern web tools.
          </p>
          <p className="text-sm text-[#4a4a6a] leading-relaxed">
            My journey started with an internship building real-time apps, which led to a trainee role and then a full-time developer position. I'm passionate about learning new technologies and contributing to impactful projects. 🚀
          </p>
        </div>

        <div suppressHydrationWarning className="relative flex items-center justify-center" data-aos="fade-left">
          <div className="absolute inset-0 blur-3xl opacity-50 bg-gradient-to-tr from-[#6b9fff]/10 via-[#a78bfa]/30 to-[#f472b6]/60" />
          <div className="relative w-full max-w-sm rounded-[2rem] bg-white border border-[#f0f0f0] shadow-[0_18px_60px_rgba(15,23,42,0.12)] overflow-hidden">
            <div className="relative h-96">
              <Image src="/me.jpg" alt="Raj Odedara" fill priority className="object-cover" />
            </div>
            <div className="border-t border-[#f0f0f0] bg-[#fafafa] px-5 py-3 flex items-center justify-between gap-0.5">
              <p className="text-sm font-bold text-[#0f172a]">Raj Odedara</p>
              <p className="text-[11px] text-[#94a3b8]">Full Stack Developer</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
