import {
  FaBriefcase,
  FaGraduationCap,
  FaCheckCircle,
  FaCode,
  FaBrain,
  FaEye,
  FaChartBar,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from 'react-icons/fa';
import {
  experienceData,
  skillCategories,
  educationData,
} from '../data/portfolioData';

const categoryIcons = {
  programming: <FaCode className="text-lg text-cyan-400" />,
  ml: <FaBrain className="text-lg text-blue-400" />,
  cv: <FaEye className="text-lg text-teal-400" />,
  bi: <FaChartBar className="text-lg text-indigo-400" />,
};

const ExperienceAndSkills = () => {
  return (
    <section
      id="experience"
      className="relative py-24 px-6 md:px-10 bg-[#090e1a] text-white border-t border-slate-800/80 overflow-hidden"
    >
      {/* Subtle Ambient Accent */}
      <div className="absolute top-0 right-1/4 w-[480px] h-[300px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-20">
        {/* --- EXPERIENCE & EDUCATION --- */}
        <div>
          <div className="text-center mb-14">
            <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-800/50 px-4 py-1.5 rounded-full inline-block mb-3">
              Career &amp; Academic Background
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Experience &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
                Education
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">
            {/* Experience Column (Spans 2 cols on desktop) */}
            <div className="lg:col-span-2 space-y-6">
              {experienceData.map((exp) => (
                <div
                  key={exp.role}
                  className="bg-slate-900/75 backdrop-blur-sm border border-slate-800/90 hover:border-cyan-500/40 rounded-2xl p-6 md:p-8 transition-all duration-300 shadow-lg"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800/80">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-cyan-950/50 border border-cyan-800/50 text-cyan-400 shrink-0">
                        <FaBriefcase className="text-xl" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl md:text-2xl font-bold text-white">
                            {exp.role}
                          </h3>
                          <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-700/50">
                            {exp.durationBadge}
                          </span>
                        </div>
                        <p className="text-cyan-400 font-medium text-sm md:text-base mt-1">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end text-xs text-slate-400 gap-1 font-mono shrink-0">
                      <span className="inline-flex items-center gap-1.5">
                        <FaCalendarAlt className="text-cyan-400" /> {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FaMapMarkerAlt className="text-blue-400" /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-slate-300 text-sm md:text-base leading-relaxed">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <FaCheckCircle className="text-cyan-400 text-sm mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Education Column */}
            <div className="space-y-6">
              {educationData.map((edu) => (
                <div
                  key={edu.degree}
                  className="bg-slate-900/75 backdrop-blur-sm border border-slate-800/90 hover:border-blue-500/40 rounded-2xl p-6 md:p-7 transition-all duration-300 shadow-lg flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="p-3 rounded-xl bg-blue-950/60 border border-blue-800/50 text-blue-400">
                        <FaGraduationCap className="text-xl" />
                      </div>
                      <span className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
                        Post Graduation
                      </span>
                    </div>

                    <h3 className="text-lg md:text-xl font-bold text-white leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">
                      Academic Score
                    </span>
                    <span className="px-3 py-1 bg-blue-950/70 text-blue-300 text-xs font-semibold rounded-full border border-blue-800/50">
                      {edu.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- TECHNICAL SKILLS MATRIX --- */}
        <div id="skills" className="scroll-mt-24">
          <div className="text-center mb-14">
            <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-800/50 px-4 py-1.5 rounded-full inline-block mb-3">
              Technical Capabilities
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Core{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
                Tech Stack
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto mt-3 text-sm md:text-base">
              Production-tested tools across statistical analysis, machine learning,
              computer vision, edge deployment, and business intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category) => (
              <div
                key={category.id}
                className="group bg-slate-900/75 backdrop-blur-sm border border-slate-800/90 hover:border-cyan-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-lg"
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-950/90 border border-slate-800 group-hover:border-cyan-500/40 transition-colors">
                      {categoryIcons[category.id]}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-400">
                        {category.badge}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 hover:border-cyan-500/50 text-slate-200 hover:text-cyan-300 text-xs sm:text-sm font-medium transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceAndSkills;
