import { FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-10 px-6 md:px-10 bg-[#050811] border-t border-slate-800/80 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <a href="#home" className="text-lg font-bold font-mono text-white">
            <span className="text-cyan-400">&lt;</span>SUHAIL
            <span className="text-cyan-400">/&gt;</span>
          </a>
          <p className="text-xs text-slate-500">
            Data Analyst &bull; AI / ML &bull; Healthcare Analytics
          </p>
        </div>

        {/* Quick Links */}
        <ul className="flex flex-wrap justify-center gap-6 text-xs font-medium text-slate-400">
          <li>
            <a href="#home" className="hover:text-cyan-400 transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">
              Experience
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">
              Projects
            </a>
          </li>
          <li>
            <a href="#certificates" className="hover:text-cyan-400 transition-colors">
              Certifications
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">
              Contact
            </a>
          </li>
        </ul>

        {/* Copyright & Social */}
        <div className="flex items-center gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Syed Suhail Raza
          </p>
          <a
            href="https://www.linkedin.com/in/syed-suhail-raza-50a4a9365/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 hover:text-blue-400 text-lg transition-colors"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/srazavi1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-400 hover:text-white text-lg transition-colors"
          >
            <FaGithub />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
