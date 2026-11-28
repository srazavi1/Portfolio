import { useState } from 'react';
import {
  FaDownload,
  FaEye,
  FaTimes,
  FaBriefcase,
  FaGraduationCap,
  FaCode,
  FaCheckCircle,
  FaUserAlt,
  FaArrowRight,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import {
  professionalSummary,
  highlightStats,
  experienceData,
  skillCategories,
  educationData,
} from '../data/portfolioData';

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center bg-[#070b14] text-white px-6 md:px-10 pt-28 pb-16 overflow-hidden"
    >
      {/* Subtle Grid & Ambient Lighting */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-[480px] h-[480px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[420px] h-[420px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        {/* Main Split Layout */}
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-10">
          {/* Left Side: Executive Intro */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            {/* Availability Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-medium shadow-sm backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              Open to Data Analyst, ML &amp; AI Engineering Roles
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold tracking-tight leading-[1.1]">
                Hi, I&apos;m{' '}
                <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-300">
                  Syed Suhail Raza
                </span>
              </h1>

              <h2 className="text-lg md:text-xl text-slate-200 font-semibold max-w-2xl leading-relaxed">
                Data Analyst @{' '}
                <span className="text-cyan-400">Criterion Tech</span> &bull; M.Sc. in
                Statistics &amp; Mathematics
              </h2>
            </div>

            {/* Concise Core Stack Pills */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 max-w-2xl">
              {[
                'Python & SQL',
                'Power BI & Excel',
                'Statistical Modeling',
                'YOLOv8 & Edge-AI',
                'Healthcare Analytics',
              ].map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 rounded-md bg-slate-900/90 border border-slate-700/80 text-slate-300 text-xs font-mono"
                >
                  {badge}
                </span>
              ))}
            </div>

            <p className="text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed">
              I transform complex clinical, biometric, and operational datasets into
              production-ready AI pipelines, interactive Power BI dashboards, and
              high-precision statistical solutions.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="/resume.pdf"
                download="Syed_Suhail_Raza_Resume.pdf"
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 rounded-xl font-semibold text-white transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5"
              >
                <FaDownload /> Download CV
              </a>
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/60 hover:text-cyan-300 rounded-xl font-semibold transition-all cursor-pointer hover:-translate-y-0.5"
              >
                <FaEye className="text-lg" /> View Resume
              </button>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-cyan-400 transition-colors px-2 py-2"
              >
                Explore Work <FaArrowRight className="text-xs" />
              </a>
            </div>
          </div>

          {/* Right Side: High-Profile Portrait Container */}
          <div className="flex-shrink-0 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Outer Ambient Aura */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600 via-cyan-400 to-teal-400 rounded-full blur-lg opacity-25 group-hover:opacity-45 transition duration-500" />

              {/* Framed Portrait */}
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-[340px] lg:h-[340px] rounded-full p-1 bg-gradient-to-tr from-blue-500/70 via-cyan-400/60 to-slate-700 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-950">
                  <img
                    src="/syed-suhail-raza-portfolio.jpg"
                    alt="Syed Suhail Raza - Data Analyst"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = '/syed-suhail-raza-portfolio.png';
                    }}
                  />
                </div>
              </div>

              {/* Floating Credential Badge (Bottom Left) */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-2 -left-4 bg-slate-900/95 backdrop-blur-md border border-slate-700/80 px-4 py-2 rounded-xl shadow-xl">
                <FaBriefcase className="text-cyan-400 text-sm" />
                <div className="text-left">
                  <p className="text-xs font-bold text-white leading-none">
                    2+ Years Exp.
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Criterion Tech
                  </p>
                </div>
              </div>

              {/* Floating Location Badge (Top Right) */}
              <div className="hidden sm:flex items-center gap-2 absolute top-4 -right-4 bg-slate-900/95 backdrop-blur-md border border-slate-700/80 px-3.5 py-1.5 rounded-xl shadow-xl">
                <FaMapMarkerAlt className="text-blue-400 text-xs" />
                <span className="text-xs font-semibold text-slate-200">
                  Lucknow, IN
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Executive Impact Metrics Strip */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {highlightStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 hover:border-cyan-500/40 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5"
            >
              <p className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-white mt-1">{stat.label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{stat.subtext}</p>
            </div>
          ))}
        </div>
      </div>

      {/* --- RESUME MODAL (POPUP) --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-2xl text-left flex flex-col animate-modal-in">
            {/* Modal Header */}
            <div className="sticky top-0 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 p-5 md:p-6 flex justify-between items-center z-10 gap-4">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white">
                  Syed Suhail Raza &mdash;{' '}
                  <span className="text-cyan-400">Resume</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Data Analyst &amp; Machine Learning Engineer
                </p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/resume.pdf"
                  download="Syed_Suhail_Raza_Resume.pdf"
                  className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  <FaDownload /> Download PDF
                </a>
                <button
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close Resume Modal"
                  className="text-slate-400 hover:text-rose-400 transition-colors text-2xl p-1 cursor-pointer"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-10 space-y-9">
              {/* Professional Summary */}
              <div className="bg-gradient-to-r from-blue-950/40 via-slate-800/50 to-slate-800/30 p-5 rounded-xl border border-blue-900/40">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-2 font-mono">
                  <FaUserAlt className="text-xs" /> Professional Summary
                </h4>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  {professionalSummary}
                </p>
              </div>

              {/* Experience Section */}
              <div>
                <h4 className="flex items-center gap-3 text-xl md:text-2xl font-bold text-slate-100 border-b border-slate-800 pb-3 mb-6">
                  <FaBriefcase className="text-cyan-400" /> Experience
                </h4>
                <div className="space-y-8">
                  {experienceData.map((exp) => (
                    <div
                      key={exp.role}
                      className="relative pl-6 border-l-2 border-cyan-500"
                    >
                      <div className="absolute w-3.5 h-3.5 bg-cyan-400 rounded-full -left-[8px] top-1.5 ring-4 ring-slate-900" />
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                        <h5 className="text-xl font-bold text-white">
                          {exp.role}{' '}
                          <span className="text-cyan-300 text-xs font-semibold ml-2 bg-cyan-950/70 border border-cyan-800/60 px-2.5 py-0.5 rounded-full inline-block">
                            {exp.durationBadge}
                          </span>
                        </h5>
                        <span className="text-slate-400 text-xs sm:text-sm font-medium">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-cyan-400/90 text-sm font-medium mb-3">
                        {exp.company}
                      </p>
                      <ul className="space-y-2.5 text-slate-300 text-sm md:text-base">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <FaCheckCircle className="text-cyan-400 text-sm mt-1 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills Section */}
              <div>
                <h4 className="flex items-center gap-3 text-xl md:text-2xl font-bold text-slate-100 border-b border-slate-800 pb-3 mb-6">
                  <FaCode className="text-cyan-400" /> Technical Skills
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {skillCategories.map((category) => (
                    <div
                      key={category.id}
                      className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60 hover:border-cyan-500/50 transition-colors"
                    >
                      <span className="text-xs uppercase font-mono tracking-wider text-cyan-400 font-semibold block mb-1.5">
                        {category.title}
                      </span>
                      <p className="text-slate-200 text-sm font-medium leading-relaxed">
                        {category.items.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education Section */}
              <div>
                <h4 className="flex items-center gap-3 text-xl md:text-2xl font-bold text-slate-100 border-b border-slate-800 pb-3 mb-6">
                  <FaGraduationCap className="text-cyan-400" /> Education
                </h4>
                {educationData.map((edu) => (
                  <div
                    key={edu.degree}
                    className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/70 hover:border-cyan-500/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <h5 className="text-lg font-bold text-white">{edu.degree}</h5>
                      <p className="text-slate-400 text-sm mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="self-start sm:self-center px-3 py-1 bg-cyan-950/70 text-cyan-300 text-xs font-semibold rounded-full border border-cyan-800/50 whitespace-nowrap">
                      {edu.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
