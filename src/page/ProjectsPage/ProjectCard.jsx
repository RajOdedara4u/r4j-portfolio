"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/Icons/Icons";
import Image from "next/image";

const ProjectCard = ({ project, index }) => {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const techs = project.techonology.split(",").map((t) => t.trim()).filter(Boolean);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.09, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex flex-col rounded-2xl bg-white border border-[#f0f0f0] overflow-hidden cursor-pointer"
      style={{
        boxShadow: hovered ? "0 16px 40px rgba(0,0,0,0.09)" : "0 2px 10px rgba(0,0,0,0.05)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s",
      }}
    >
      <div className="relative h-48 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)",
          }}
        >
          <Image
            src={project.img}
            alt={project.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium text-white bg-black/40 backdrop-blur-sm border border-white/20">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
          Live
        </span>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-[15px] font-semibold text-[#0f172a] leading-snug mb-2">
          {project.name}
        </h3>

        <p className="text-[12px] text-[#64748b] leading-relaxed mb-3 flex-1">
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {techs.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-full text-[10px] font-medium text-[#7c3aed] bg-[#f5f3ff] border border-[#ede9fe]"
            >
              {tech}
            </span>
          ))}
          {techs.length > 4 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium text-[#94a3b8] bg-[#f8fafc] border border-[#e2e8f0]">
              +{techs.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 pt-3 border-t border-[#f1f5f9]">
          <a
            href={project.codeLink}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium text-[#475569] bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#a78bfa]/50 hover:text-[#7c3aed] transition-all duration-200"
          >
            <GitHubIcon />
            Code
          </a>

          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium text-white bg-[#0f172a] hover:bg-[#7c3aed] transition-all duration-200 ml-auto"
          >
            <ArrowUpRight size={12} strokeWidth={2} />
            Live
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
