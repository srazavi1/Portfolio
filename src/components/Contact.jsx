import { useState } from 'react';
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaTimes,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaMapMarkerAlt,
  FaBriefcase,
  FaDownload,
} from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOpenModal = () => {
    setStatusMessage(null);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMessage(null);

    // --- EMAILJS CONFIGURATION ---
    const serviceID = 'service_y7is9h7';
    const templateID = 'template_j3takea';
    const publicKey = 'ZSUEGaZM0onOy-Xzl';

    const senderName = formData.name;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    };

    emailjs
      .send(serviceID, templateID, templateParams, publicKey)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setStatusMessage({
          type: 'success',
          text: `Thank you, ${senderName}! Your message has been sent successfully. I will get back to you soon.`,
        });
        setFormData({ name: '', email: '', message: '' });
        setIsSending(false);
        setTimeout(() => {
          setIsModalOpen(false);
          setStatusMessage(null);
        }, 3000);
      })
      .catch((err) => {
        console.log('FAILED...', err);
        setStatusMessage({
          type: 'error',
          text: 'Failed to send message. Please try again or reach out directly on LinkedIn.',
        });
        setIsSending(false);
      });
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-6 md:px-10 bg-[#070b14] text-white border-t border-slate-800/80 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-blue-950/30 border border-slate-800 rounded-3xl p-8 md:p-14 text-center shadow-2xl backdrop-blur-md">
          <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 bg-cyan-950/50 border border-cyan-800/50 px-4 py-1.5 rounded-full inline-block mb-4">
            Recruiter &amp; Collaboration Gateway
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Let&apos;s Build{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
              Something Impactful
            </span>
          </h2>

          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Looking for a Data Analyst or Machine Learning Engineer skilled in
            Python, SQL, Power BI, and Computer Vision? Let&apos;s connect.
          </p>

          {/* Recruiter Quick-Info Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300">
              <FaBriefcase className="text-cyan-400" /> Data Analyst / ML / AI Roles
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300">
              <FaMapMarkerAlt className="text-blue-400" /> Lucknow, India (Open to Relocate / Remote)
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={handleOpenModal}
              className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 rounded-xl font-bold text-base md:text-lg transition-all shadow-lg shadow-cyan-500/20 hover:-translate-y-0.5 cursor-pointer"
            >
              <FaEnvelope /> Send Message
            </button>

            <a
              href="https://www.linkedin.com/in/syed-suhail-raza-50a4a9365/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full sm:w-auto px-7 py-4 bg-[#0A66C2] hover:bg-[#08529e] rounded-xl font-bold text-base md:text-lg transition-all shadow-lg hover:-translate-y-0.5"
            >
              <FaLinkedin /> LinkedIn
            </a>

            <a
              href="https://github.com/srazavi1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full sm:w-auto px-7 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl font-bold text-base md:text-lg transition-all shadow-lg hover:-translate-y-0.5"
            >
              <FaGithub /> GitHub
            </a>

            <a
              href="/resume.pdf"
              download="Syed_Suhail_Raza_Resume.pdf"
              className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-4 bg-slate-950/80 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-slate-200 hover:text-cyan-300 rounded-xl font-semibold text-base transition-all hover:-translate-y-0.5"
            >
              <FaDownload className="text-sm" /> Resume
            </a>
          </div>
        </div>
      </div>

      {/* --- CONTACT MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl relative overflow-hidden text-left animate-modal-in">
            <div className="bg-slate-800/60 p-5 border-b border-slate-700 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                <FaPaperPlane className="text-cyan-400" /> Send Message
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                aria-label="Close Contact Modal"
                className="text-slate-400 hover:text-rose-400 transition-colors text-xl cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {statusMessage && (
                <div
                  className={`p-4 rounded-xl text-sm flex items-start gap-3 border ${
                    statusMessage.type === 'success'
                      ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                      : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
                  }`}
                >
                  {statusMessage.type === 'success' ? (
                    <FaCheckCircle className="text-lg shrink-0 text-emerald-400 mt-0.5" />
                  ) : (
                    <FaExclamationCircle className="text-lg shrink-0 text-rose-400 mt-0.5" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 resize-none"
                  placeholder="Share role details, project scope, or interview scheduling..."
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className={`w-full font-bold py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 mt-2 cursor-pointer ${
                  isSending
                    ? 'bg-slate-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-cyan-500/20'
                }`}
              >
                {isSending ? (
                  'Sending...'
                ) : (
                  <>
                    <FaPaperPlane /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;
