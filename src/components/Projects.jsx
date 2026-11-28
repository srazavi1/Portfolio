import { useState } from 'react';
import {
  FaGithub,
  FaExternalLinkAlt,
  FaHeartbeat,
  FaChartLine,
  FaEye,
  FaMicrochip,
  FaWater,
  FaFlask,
  FaPills,
  FaWaveSquare,
  FaTimes,
  FaLayerGroup,
  FaCogs,
  FaCheckCircle,
  FaArrowRight,
  FaShieldAlt,
} from 'react-icons/fa';

const projectData = [
  {
    id: 1,
    category: 'Signal & Predictive ML',
    domainTag: 'Clinical Signal Processing',
    title: 'BCG Bed-Based Health Monitoring',
    description:
      'Analyzed Ballistocardiogram (BCG) and PPG signals to extract and validate Heart Rate (HR) and Respiratory Rate (RR) against reference clinical data with automated analytics.',
    tech: ['Python', 'Pandas', 'SciPy', 'Matplotlib', 'Plotly', 'Signal Processing'],
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    icon: <FaHeartbeat />,
    github: '',
    live: '',
    caseStudy: {
      objective:
        'Enable contactless vital-sign monitoring from bed-mounted BCG sensors by isolating cardiac and respiratory micro-vibrations from raw mechanical sensor noise.',
      architecture: [
        'Preprocessed raw BCG and reference PPG waveforms using SciPy digital filtering and signal conditioning.',
        'Extracted beat-to-beat Heart Rate (HR) and Respiratory Rate (RR) peaks across continuous monitoring sessions.',
        'Automated statistical validation and comparative visualization against clinical reference monitors using Plotly and Matplotlib.',
      ],
      deployment: 'Healthcare Data & Signal Analytics Pipeline (Criterion Tech R&D)',
    },
  },
  {
    id: 2,
    category: 'Signal & Predictive ML',
    domainTag: 'Biomechanical Analytics',
    title: 'Foot Pressure & Gait Analysis',
    description:
      'Analyzed foot-pressure sensor data to visualize dynamic pressure distribution, center-of-pressure progression, and gait-related biomechanical patterns across foot regions.',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'Biomechanics'],
    image: '/projects/foot-pressure-heatmap.png',
    imageFit: 'object-contain bg-slate-950 p-2',
    icon: <FaChartLine />,
    github: '',
    live: '',
    caseStudy: {
      objective:
        'Transform multi-sensor plantar pressure arrays into intuitive biomechanical heatmaps and gait progression metrics for clinical podiatry evaluation.',
      architecture: [
        'Structured time-series pressure matrix logs in NumPy and Pandas for heel, midfoot, and forefoot zone segmentation.',
        'Computed dynamic Center-of-Pressure (CoP) trajectories across gait cycles.',
        'Generated interactive spatial heatmaps and analytical reports using Plotly and Matplotlib.',
      ],
      deployment: 'Biomechanical Sensor Analytics & Visualization Suite',
    },
  },
  {
    id: 3,
    category: 'Signal & Predictive ML',
    domainTag: 'Biomedical ML Regression',
    title: 'PPG Data Analysis & Glucose Prediction',
    description:
      'Applied statistical regression models on PPG pulse waveforms for patient-level feature extraction and non-invasive blood glucose estimation.',
    tech: ['Python', 'Pandas', 'Scikit-Learn', 'Matplotlib', 'Linear Regression', 'Biomedical Data'],
    image: '/projects/ppg-glucose-dashboard.jpg',
    imageFit: 'object-cover object-center',
    icon: <FaHeartbeat />,
    github: '',
    live: '',
    caseStudy: {
      objective:
        'Investigate non-invasive blood glucose estimation by modeling morphological and temporal features derived from optical PPG pulse waveforms.',
      architecture: [
        'Cleaned patient-level PPG signal recordings and engineered morphological waveform features (systolic/diastolic ratios, crest time, and pulse intervals).',
        'Trained and evaluated statistical regression pipelines in Scikit-Learn for glucose level estimation.',
        'Visualized residual diagnostics and feature correlations to validate patient-level prediction stability.',
      ],
      deployment: 'Statistical ML & Biomedical Estimation Pipeline',
    },
  },
  {
    id: 4,
    category: 'Computer Vision & Edge AI',
    domainTag: 'Multi-Task Deep Learning',
    title: 'Age & Gender Prediction Using ML',
    description:
      'Engineered a real-time multi-task computer vision pipeline using YOLOv8 and deep learning to accurately detect human faces and classify age group and gender.',
    tech: ['Python', 'YOLOv8', 'PyTorch', 'OpenCV', 'Google Colab', 'Deep Learning'],
    image: '/projects/age-gender-detection.jpg',
    imageFit: 'object-cover object-top',
    icon: <FaEye />,
    github: '',
    live: '',
    caseStudy: {
      objective:
        'Build an end-to-end multi-task vision pipeline capable of real-time face localization alongside demographic (age group and gender) inference.',
      architecture: [
        'Integrated YOLOv8 face detection with PyTorch deep learning classification heads for age group and gender prediction.',
        'Trained and fine-tuned models using GPU workflows on Google Colab.',
        'Built real-time OpenCV video inference overlay rendering bounding boxes and confidence labels.',
      ],
      deployment: 'Real-Time Computer Vision Inference Pipeline',
    },
  },
  {
    id: 5,
    category: 'Computer Vision & Edge AI',
    domainTag: 'Edge-AI Localization',
    title: 'GCS Measurement – Foot Sole Detection',
    description:
      'Built an ultra-low latency Edge-AI system deployed on Raspberry Pi 4 using ONNX-optimized YOLOv8-Nano for real-time foot sole localization and position alignment.',
    tech: ['YOLOv8-Nano', 'ONNX', 'OpenCV', 'Raspberry Pi 4', 'Edge AI'],
    image: '/projects/foot-sole-detection.jpg',
    imageFit: 'object-cover object-center',
    icon: <FaMicrochip />,
    github: '',
    live: '',
    caseStudy: {
      objective:
        'Achieve reliable, low-latency foot sole detection and alignment directly on resource-constrained edge hardware for automated GCS sizing workflows.',
      architecture: [
        'Trained a lightweight YOLOv8-Nano detector specifically on foot sole geometry and alignment views.',
        'Exported and quantized the inference graph to ONNX Runtime for CPU acceleration on Raspberry Pi 4.',
        'Integrated OpenCV geometric alignment checks to guide accurate positioning before measurement capture.',
      ],
      deployment: 'Raspberry Pi 4 Edge-AI Production Device',
    },
  },
  {
    id: 6,
    category: 'Computer Vision & Edge AI',
    domainTag: 'Clinical Vision Assessment',
    title: 'Skin Turgor – Water Retention System',
    description:
      'Developed an AI computer vision system to measure skin recovery time following pinch tests, quantitatively assessing skin turgor and patient hydration status.',
    tech: ['YOLOv8', 'Ultralytics', 'OpenCV', 'Python', 'Computer Vision'],
    image: '/projects/skin-turgor-pinch.jpg',
    imageFit: 'object-cover object-center',
    icon: <FaWater />,
    github: '',
    live: '',
    caseStudy: {
      objective:
        'Replace subjective manual skin-pinch hydration assessments with an objective, camera-tracked skin recoil timing system.',
      architecture: [
        'Trained Ultralytics YOLOv8 to detect the skin pinch event and track the elevated skin fold region across video frames.',
        'Implemented OpenCV frame-by-frame contour and state-transition tracking to measure exact recovery duration.',
        'Output standardized hydration / turgor assessment indicators for clinical screening.',
      ],
      deployment: 'Computer Vision Diagnostic Screening Prototype',
    },
  },
  {
    id: 7,
    category: 'Computer Vision & Edge AI',
    domainTag: 'Lab Automation & Edge AI',
    title: 'Microbiology Bacteria Classification',
    description:
      'Implemented a YOLOv8 and TensorFlow AI system on Raspberry Pi 4 to detect and classify bacterial colonies on culture plates in real-time with alert notifications.',
    tech: ['TensorFlow', 'YOLOv8', 'Raspberry Pi 4', 'OpenCV', 'Edge AI'],
    image:
      'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=600&q=80',
    icon: <FaFlask />,
    github: '',
    live: '',
    caseStudy: {
      objective:
        'Automate culture-plate colony detection and classification on compact edge hardware to speed up microbiology screening and trigger timely alerts.',
      architecture: [
        'Combined YOLOv8 colony localization with TensorFlow classification on petri-dish imagery.',
        'Optimized OpenCV imaging pipeline for consistent lighting and petri region extraction on Raspberry Pi 4.',
        'Configured automated threshold alerts when target colony classes are identified.',
      ],
      deployment: 'Edge-AI Lab Monitoring System (Raspberry Pi 4)',
    },
  },
  {
    id: 8,
    category: 'Computer Vision & Edge AI',
    domainTag: 'Vision + OCR Automation',
    title: 'Pharmacy Store Management System',
    description:
      'Developed an automated dual-camera verification system using YOLOv8 and PaddleOCR to detect medicine packaging and verify batch numbers, expiry dates, and labels.',
    tech: ['YOLOv8', 'OpenCV', 'PaddleOCR', 'PyTorch', 'PaddlePaddle', 'TheFuzz'],
    image:
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    icon: <FaPills />,
    github: '',
    live: '',
    caseStudy: {
      objective:
        'Prevent medication dispensing and inventory errors using automated dual-camera visual packaging detection and label OCR verification.',
      architecture: [
        'Synchronized dual OpenCV camera feeds with YOLOv8 object detection to isolate medicine strips, boxes, and printed label zones.',
        'Extracted batch IDs, expiry dates, and product names using PaddleOCR on PaddlePaddle/PyTorch.',
        'Applied fuzzy string matching (TheFuzz) against the pharmacy inventory database to validate label accuracy.',
      ],
      deployment: 'Automated Dual-Camera Pharmacy Verification Pipeline',
    },
  },
  {
    id: 9,
    category: 'Signal & Predictive ML',
    domainTag: 'Real-Time Contactless rPPG',
    title: 'Real-Time rPPG & Biomarker Monitoring',
    description:
      'Built a camera-based remote Photoplethysmography (rPPG) platform extracting HR, RR, HRV, and SQI from facial video in real-time with an interactive biomarker dashboard.',
    tech: ['Python', 'OpenCV', 'NumPy', 'SciPy', 'Open-rPPG', 'MediaPipe', 'Pandas', 'Matplotlib'],
    image: '/projects/face-mesh.gif',
    imageFit: 'object-contain bg-slate-950',
    icon: <FaWaveSquare />,
    github: '',
    live: '',
    caseStudy: {
      objective:
        'Measure physiological vitals contactlessly from standard webcam/facial video in real time while filtering motion artifacts and assessing Signal Quality Index (SQI).',
      architecture: [
        'Used MediaPipe Face Mesh and OpenCV to dynamically track facial skin Regions of Interest (ROIs).',
        'Extracted RGB temporal color variations via Open-rPPG algorithms and applied SciPy/NumPy bandpass signal processing.',
        'Computed HR, RR, Heart Rate Variability (HRV), and Signal Quality Index (SQI) streamed to a live analytical dashboard.',
      ],
      deployment: 'Real-Time Contactless Vital Monitoring Platform',
    },
  },
];

const categories = ['All', 'Signal & Predictive ML', 'Computer Vision & Edge AI'];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projectData
      : projectData.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative py-24 px-6 md:px-10 bg-[#070b14] text-white border-t border-slate-800/80 overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-[400px] h-[300px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-800/50 px-4 py-1.5 rounded-full inline-block mb-3 shadow-sm">
            Featured Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Production{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
              Case Studies
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-3 text-sm md:text-base leading-relaxed">
            Real-world healthcare AI, biomedical signal processing, Edge-AI computer
            vision, and data intelligence systems. Click any project to inspect its
            architecture.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => {
            const count =
              cat === 'All'
                ? projectData.length
                : projectData.filter((p) => p.category === cat).length;
            const isActive = activeCategory === cat;

            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300'
                }`}
              >
                {cat}{' '}
                <span
                  className={`ml-1.5 px-1.5 py-0.5 rounded-md text-[11px] font-mono ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative bg-slate-900/75 hover:bg-slate-900/95 rounded-2xl overflow-hidden border border-slate-800/90 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-cyan-500/10 flex flex-col backdrop-blur-sm cursor-pointer"
            >
              {/* Top Accent Line on Hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

              {/* Project Image & Badges */}
              <div className="relative w-full h-48 overflow-hidden bg-slate-950 flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full ${project.imageFit || 'object-cover'} opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-black/25" />

                {/* Floating Project Number & Domain Tag */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-slate-950/85 backdrop-blur-md text-cyan-400 text-xs font-mono font-semibold rounded-md border border-cyan-500/30 shadow-sm">
                    #{String(project.id).padStart(2, '0')}
                  </span>
                  <span className="px-2.5 py-1 bg-slate-950/85 backdrop-blur-md text-slate-200 text-[11px] font-medium rounded-md border border-slate-700/70">
                    {project.domainTag}
                  </span>
                </div>

                {/* Floating Category Icon */}
                <span className="absolute top-3 right-3 p-2 bg-slate-950/85 backdrop-blur-md text-cyan-400 text-xs rounded-md border border-slate-700/60 shadow-sm group-hover:border-cyan-500/40 group-hover:text-cyan-300 transition-colors">
                  {project.icon}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors duration-200 min-h-[3.25rem] flex items-center leading-snug mb-2.5">
                  {project.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Bottom Tech Badges & Action */}
                <div className="mt-auto space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-cyan-950/30 text-cyan-300 text-xs font-medium rounded-md border border-cyan-800/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3.5 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold">
                    <span className="text-cyan-400 group-hover:text-cyan-300 inline-flex items-center gap-1.5 transition-colors">
                      View Architecture &amp; Details{' '}
                      <FaArrowRight className="text-[11px] group-hover:translate-x-1 transition-transform" />
                    </span>

                    <div
                      className="flex items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-white transition-colors"
                          aria-label="Source Code"
                        >
                          <FaGithub />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 hover:text-cyan-300 transition-colors"
                          aria-label="Live Demo"
                        >
                          <FaExternalLinkAlt />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* --- CASE STUDY MODAL --- */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl text-left animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Banner Image */}
            <div className="relative h-56 w-full bg-slate-950 overflow-hidden">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className={`w-full h-full ${selectedProject.imageFit || 'object-cover'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-black/30" />

              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close Case Study"
                className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-950/85 text-slate-300 hover:text-rose-400 border border-slate-700 transition-colors cursor-pointer"
              >
                <FaTimes />
              </button>

              <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 bg-cyan-950/90 text-cyan-300 text-xs font-mono font-semibold rounded-md border border-cyan-500/40">
                  Case Study #{String(selectedProject.id).padStart(2, '0')}
                </span>
                <span className="px-2.5 py-1 bg-slate-950/85 text-slate-200 text-xs font-medium rounded-md border border-slate-700">
                  {selectedProject.domainTag}
                </span>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-white leading-snug">
                  {selectedProject.title}
                </h3>
                <p className="text-slate-300 text-sm md:text-base mt-2 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {/* Objective */}
              <div className="bg-slate-800/50 border border-slate-700/70 rounded-xl p-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-2 mb-2">
                  <FaLayerGroup /> Problem &amp; Objective
                </h4>
                <p className="text-slate-200 text-sm leading-relaxed">
                  {selectedProject.caseStudy.objective}
                </p>
              </div>

              {/* Engineering Pipeline */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-2 mb-3">
                  <FaCogs /> Pipeline &amp; Implementation
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.caseStudy.architecture.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                    >
                      <FaCheckCircle className="text-cyan-400 mt-1 shrink-0 text-xs" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-cyan-950/40 text-cyan-300 text-xs font-medium rounded-lg border border-cyan-800/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deployment Context Notice */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-2 text-slate-300 font-medium">
                  <FaShieldAlt className="text-emerald-400" />
                  {selectedProject.caseStudy.deployment}
                </span>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-colors cursor-pointer self-end sm:self-auto"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
