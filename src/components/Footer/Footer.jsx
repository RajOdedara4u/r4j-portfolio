"use client";
import { CallIcon, EmailIcon, GitHubIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "../Icons/Icons";

const Footer = () => {
  return (
    <footer className="flex justify-center px-4 py-10 bg-white">
      <div className="bg-black rounded-[3rem] px-12 py-8 sm:py-14 w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-12 justify-items-center text-center">
          <div>
            <h4 className="mb-5 text-sm font-bold tracking-[0.18em]    text-white">Resources</h4>
            <ul className="space-y-3 text-[#9ca3af] text-sm">
              <li>
                <a href="https://github.com/RajOdedara4u" className="hover:text-white transition-colors inline-flex items-center gap-2">
                  <span className="shrink-0"><GitHubIcon /></span><span>GitHub</span>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/raj-maher" className="hover:text-white transition-colors inline-flex items-center gap-2">
                  <span className="shrink-0"><LinkedinIcon /></span><span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>

 <div>
            <h4 className="mb-5 text-sm font-bold tracking-[0.18em] text-white">Contact</h4>
            <ul className="space-y-3 text-[#9ca3af] text-sm">
              <li>
                <a href="tel:+917069439842" className="hover:text-white transition-colors inline-flex items-center gap-2">
                  <span className="shrink-0"><CallIcon /></span><span>+91 706 943 9842</span>
                </a>
              </li>
              <li>
                <a href="mailto:odedararaj4u@gmail.com" className="hover:text-white transition-colors inline-flex items-center gap-2">
                  <span className="shrink-0"><EmailIcon /></span><span>odedararaj4u@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-bold tracking-[0.18em]    text-white">Social</h4>
            <ul className="space-y-3 text-[#9ca3af] text-sm">
              <li>
                <a href="https://www.youtube.com/@Raj_odedara4u" className="hover:text-white transition-colors inline-flex items-center gap-2">
                  <span className="shrink-0"><YoutubeIcon /></span><span>YouTube</span>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/pixel2profit_4u/" className="hover:text-white transition-colors inline-flex items-center gap-2">
                  <span className="shrink-0"><InstagramIcon /></span><span>Instagram</span>
                </a>
              </li>
            </ul>
          </div>

                 </div>
      </div>
    </footer>
  );
};

export default Footer;
