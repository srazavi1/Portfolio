import { useState } from 'react';
import { FaLinkedin, FaGithub, FaBars, FaTimes, FaEnvelope } from 'react-icons/fa';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certificates' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed w-full top-0 z-50 py-3.5 px-6 md:px-10 text-white bg-[#070b14]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/20">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        
        {/* Brand Code-Style Logo */}
        <a
          href="#home"
          className="text-xl md:text-2xl font-bold tracking-wide cursor-pointer flex items-center gap-1 font-mono group shrink-0"
        >
          <span className="text-cyan-400 text-2xl md:text-3xl transition-transform duration-300 group-hover:-translate-x-1">&lt;</span>
          <span className="text-white group-hover:text-cyan-300 transition-colors duration-300">SUHAIL</span>
          <span className="text-cyan-400 text-2xl md:text-3xl transition-transform duration-300 group-hover:translate-x-1">/&gt;</span>
        </a>
        
        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center space-x-8 text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-cyan-400 transition-colors duration-200 py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-cyan-400 hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Social Icons & CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/syed-suhail-raza-50a4a9365/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="text-slate-400 hover:text-blue-400 text-xl transition-transform hover:scale-110"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/srazavi1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="text-slate-400 hover:text-white text-xl transition-transform hover:scale-110"
          >
            <FaGithub />
          </a>
          <a
            href="#contact"
            className="ml-2 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-md shadow-cyan-500/20 transition-all hover:-translate-y-0.5"
          >
            <FaEnvelope className="text-xs" /> Hire Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          aria-label="Toggle Navigation Menu"
          className="lg:hidden text-slate-300 hover:text-white text-2xl focus:outline-none z-50 cursor-pointer"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div 
        className={`lg:hidden fixed inset-0 w-full h-screen bg-[#070b14]/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-8 transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
      >
        <ul className="flex flex-col items-center space-y-6 text-2xl font-semibold text-slate-200">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMenu}
                className="hover:text-cyan-400 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={closeMenu}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-lg font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
            >
              <FaEnvelope className="text-sm" /> Hire Me
            </a>
          </li>
        </ul>
        
        <div className="flex space-x-8 pt-6 border-t border-slate-800 w-48 justify-center">
          <a
            href="https://www.linkedin.com/in/syed-suhail-raza-50a4a9365/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="text-slate-400 hover:text-blue-400 text-3xl"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/srazavi1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="text-slate-400 hover:text-white text-3xl"
          >
            <FaGithub />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
