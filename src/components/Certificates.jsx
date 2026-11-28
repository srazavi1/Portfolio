import {
  FaCertificate,
  FaExternalLinkAlt,
  FaLinkedin,
  FaServer,
  FaBuilding,
  FaAward,
} from 'react-icons/fa';

const mainCertificates = [
  {
    id: 1,
    title: 'Java & Python Programming Mastery',
    issuer: 'Udemy',
    date: 'March 2025',
    description:
      "Ready to elevate your programming skills and unlock new career opportunities? Welcome to 'Java & Python Programming Mastery: Learn to Code Like a Pro,' the ultimate Udemy course designed to turn you into a proficient coder in two of the most influential programming languages: Java and Python.",
    link: 'https://ude.my/UC-20cf1e2b-4064-480f-98e9-8b21b65af6a6',
    icon: <FaServer className="text-2xl" />,
  },
  {
    id: 2,
    title: 'Generative AI Essentials',
    issuer: 'TCS ION',
    date: 'April 2024',
    description:
      'This course provides a comprehensive overview of generative AI, covering its principles, applications, and ethical considerations. Learn how to leverage generative models for creative tasks and problem-solving.',
    link: 'https://drive.google.com/file/d/1-GUnn9cfSXU51VGQf8PtXwrIEZU5WyEL/view?usp=drive_link',
    icon: <FaLinkedin className="text-2xl" />,
  },
  {
    id: 3,
    title: 'AI and Cybersecurity Awareness',
    issuer: 'TCS ION',
    date: 'April 2026',
    description:
      'This course provides a comprehensive overview of the intersection between artificial intelligence (AI) and cybersecurity. Learn how AI technologies are used to enhance cybersecurity measures and protect against evolving threats.',
    link: 'https://drive.google.com/file/d/1vHb4ebS7VWISAVXlZRepCTPVatdlaeng/view?usp=drive_link',
    icon: <FaBuilding className="text-2xl" />,
  },
];

const otherCertificates = [
  {
    id: 4,
    title: "NIELIT 'O' Level",
    issuer: 'NIELIT (Govt. of India)',
    date: '2022',
  },
];

const Certificates = () => {
  return (
    <section
      id="certificates"
      className="relative py-24 px-6 md:px-10 bg-[#090e1a] text-white border-t border-slate-800/80 overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/4 w-[420px] h-[280px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-800/50 px-4 py-1.5 rounded-full inline-block mb-3">
            Verified Credentials
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Certifications &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
              Licenses
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-3 text-sm md:text-base">
            Industry-recognized training and government-accredited qualifications in
            programming, Generative AI, and cybersecurity.
          </p>
        </div>

        {/* Main Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mainCertificates.map((cert) => (
            <div
              key={cert.id}
              className="group relative bg-slate-900/75 hover:bg-slate-900/95 p-6 rounded-2xl border border-slate-800/90 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/10 flex flex-col backdrop-blur-sm"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="p-3 rounded-xl bg-cyan-950/50 border border-cyan-800/40 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                  {cert.icon}
                </div>
                <span className="px-2.5 py-1 bg-slate-950/90 text-slate-300 text-xs font-mono rounded-md border border-slate-800">
                  {cert.date}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors leading-snug">
                {cert.title}
              </h3>
              <p className="text-xs text-slate-400 mt-1.5 font-medium">
                Issued by:{' '}
                <span className="text-cyan-300 font-semibold">{cert.issuer}</span>
              </p>

              <p className="text-slate-300 text-sm mt-3 leading-relaxed flex-grow">
                {cert.description}
              </p>

              {cert.link && cert.link !== '#' && (
                <div className="pt-4 mt-5 border-t border-slate-800/80">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    Verify Credential <FaExternalLinkAlt className="text-[11px]" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Certifications */}
        <div>
          <h3 className="text-lg md:text-xl font-bold text-slate-200 mb-5 flex items-center gap-2.5">
            <FaAward className="text-cyan-400" /> Additional Qualifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {otherCertificates.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center justify-between bg-slate-900/70 p-5 rounded-xl border border-slate-800 hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-lg bg-blue-950/60 border border-blue-800/40 text-blue-400">
                    <FaCertificate className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">{cert.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{cert.issuer}</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-cyan-300 bg-cyan-950/50 border border-cyan-800/40 px-3 py-1 rounded-full">
                  {cert.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
