/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Code, Terminal, Database, GitBranch, Cpu, Award, GraduationCap, Briefcase, 
  Mail, ExternalLink, Download, Send, CheckCircle2, Menu, X, Globe, 
  BookOpen, Sparkles, User, FileText, ChevronRight, Layers, Coffee, ShieldCheck,
  Github, Linkedin, PhoneCall, ArrowUpRight
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(true);
  
  // Modals
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [socialModalOpen, setSocialModalOpen] = useState<{ platform: string; url: string } | null>(null);

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'education', 'internships', 'project', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setFormError('Please fill in all required fields.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
    setTimeout(() => {
      setContactForm({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const handleDownloadResume = () => {
    setResumeModalOpen(true);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-[#090d16] text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-300 font-sans`}>
      
      {/* Top Bar / Navigation */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${
        darkMode ? 'bg-[#090d16]/90 border-slate-800/80' : 'bg-white/90 border-slate-200'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          
          {/* Zone 1: Brand Wordmark */}
          <a href="#home" className="group flex items-center gap-3 text-lg font-bold tracking-tight whitespace-nowrap shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-mono shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              ON
            </div>
            <div className="flex flex-col">
              <span className={`text-base font-extrabold tracking-wide ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Ojaswi Nakkella
              </span>
              <span className="text-[11px] font-mono text-blue-500 font-medium tracking-wider">
                SOFTWARE DEVELOPER
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-400">
            {['About', 'Skills', 'Education', 'Internships', 'Project', 'Certifications', 'Contact'].map((item) => {
              const id = item.toLowerCase();
              const isActive = activeSection === id;
              return (
                <a
                  key={item}
                  href={`#${id}`}
                  className={`transition-colors whitespace-nowrap shrink-0 relative py-1 ${
                    isActive 
                      ? 'text-blue-400 font-semibold' 
                      : darkMode ? 'hover:text-white text-slate-400' : 'hover:text-slate-900 text-slate-600'
                  }`}
                >
                  {item}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action & Theme Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              className={`p-2.5 rounded-xl border transition-colors ${
                darkMode ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {darkMode ? <Sparkles className="w-4 h-4" /> : <User className="w-4 h-4" />}
            </button>

            <button
              onClick={handleDownloadResume}
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-600/20 transition-all transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2.5 rounded-xl border ${
                darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-100 border-slate-200 text-slate-900'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className={`lg:hidden border-b px-6 py-5 space-y-3 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            {['About', 'Skills', 'Education', 'Internships', 'Project', 'Certifications', 'Contact'].map((item) => {
              const id = item.toLowerCase();
              return (
                <a
                  key={item}
                  href={`#${id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-base font-medium py-2 px-3 rounded-lg transition-colors ${
                    activeSection === id 
                      ? 'bg-blue-600/10 text-blue-400 font-semibold' 
                      : darkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item}
                </a>
              );
            })}
            <button
              onClick={() => { setMobileMenuOpen(false); handleDownloadResume(); }}
              className="w-full flex items-center justify-center gap-2 mt-2 px-4 py-3 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-6 space-y-32 pb-24">

        {/* 1. HOME / HERO SECTION */}
        <section id="home" className="pt-16 lg:pt-24 min-h-[85vh] flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
            
            <div className="lg:col-span-7 space-y-8">
              
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium tracking-wide">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span>Available for Software Development Opportunities</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
                  Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400">Ojaswi Nakkella</span>
                </h1>
                <p className="text-lg sm:text-xl font-medium text-blue-400/90 font-mono tracking-wide">
                  Aspiring Software Developer | Python & Java Developer | Frontend Developer
                </p>
                <p className={`text-base sm:text-lg leading-relaxed max-w-2xl ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Computer Science & Engineering (Business Systems) undergraduate at Swarnandhra College of Engineering and Technology. Passionate about building robust full-stack applications, intelligent systems, and seamless user experiences.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#project"
                  className="flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-600/25 transition-all transform hover:-translate-y-0.5"
                >
                  <span>View Projects</span>
                  <ChevronRight className="w-4 h-4" />
                </a>

                <button
                  onClick={handleDownloadResume}
                  className={`flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl border transition-all ${
                    darkMode 
                      ? 'border-slate-800 bg-slate-900/80 text-slate-200 hover:bg-slate-800 hover:border-slate-700' 
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Download className="w-4 h-4 text-blue-500" />
                  <span>Download Resume</span>
                </button>

                <a
                  href="#contact"
                  className={`flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl border transition-all ${
                    darkMode 
                      ? 'border-slate-800 bg-transparent text-slate-300 hover:text-white hover:border-slate-700' 
                      : 'border-slate-300 bg-transparent text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>Contact Me</span>
                </a>
              </div>

              <div className="pt-6 border-t border-slate-800/60 grid grid-cols-3 gap-6">
                <div>
                  <div className="text-2xl lg:text-3xl font-extrabold font-mono text-blue-400">2023–27</div>
                  <div className="text-xs text-slate-400 mt-1">B.Tech CSE (Business Systems)</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-extrabold font-mono text-cyan-400">7.2</div>
                  <div className="text-xs text-slate-400 mt-1">CGPA Academic Record</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-extrabold font-mono text-indigo-400">2+</div>
                  <div className="text-xs text-slate-400 mt-1">Professional Internships</div>
                </div>
              </div>

            </div>

            {/* Hero Image / Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className={`relative w-full max-w-md p-4 rounded-3xl border shadow-2xl ${
                darkMode ? 'bg-slate-900/60 border-slate-800/80 shadow-blue-500/10' : 'bg-white border-slate-200 shadow-xl'
              }`}>
                <div className="absolute -top-3 -right-3 px-3 py-1 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[11px] font-bold rounded-full shadow-md uppercase tracking-wider">
                  Verified Profile
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-950">
                  <img
                    src="/assets/aistudio/file_00000000758c82079b9e523e7044915c_2a1ae589.png"
                    alt="Ojaswi Nakkella"
                    className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6">
                    <span className="text-xs font-mono text-cyan-400">Ojaswi Nakkella</span>
                    <span className="text-sm font-bold text-white">Swarnandhra College of Engineering</span>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Terminal className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-medium">Python · Java · SQL · Frontend</span>
                  </div>
                  <span className="text-xs font-mono text-blue-400">Ready</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 2. ABOUT ME SECTION */}
        <section id="about" className="space-y-12 pt-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono text-blue-400 uppercase tracking-widest">Career Objective & Background</div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">About Me</h2>
            <p className="text-slate-400 text-sm">Dedicated computer science student driven by curiosity and problem-solving.</p>
          </div>

          <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 rounded-3xl border ${
            darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-xl font-bold text-blue-400 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <span>Professional Profile & Passion</span>
              </h3>
              <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                I am an aspiring software developer currently pursuing my B.Tech in Computer Science and Engineering (Business Systems) at Swarnandhra College of Engineering and Technology (2023–2027). My core academic focus lies in programming fundamentals, object-oriented programming (OOPS), data structures and algorithms, and modern web development.
              </p>
              <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Through practical internships at Datavalley India and VaultOfCodes.in, I have gained hands-on experience bridging backend Java & SQL databases with responsive HTML5, CSS3, and JavaScript frontends. I thrive in environments that require continuous learning, clean architecture, and impactful software engineering.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-2xl bg-blue-600/5 border border-blue-500/20">
                  <div className="text-xs font-mono text-blue-400">PRIMARY FOCUS</div>
                  <div className="text-sm font-semibold mt-1">Full-Stack Development & AI Integration</div>
                </div>
                <div className="p-4 rounded-2xl bg-cyan-600/5 border border-cyan-500/20">
                  <div className="text-xs font-mono text-cyan-400">PROBLEM SOLVING</div>
                  <div className="text-sm font-semibold mt-1">Data Structures & OOPS Architectures</div>
                </div>
              </div>
            </div>

            <div className={`p-6 rounded-2xl border flex flex-col justify-between space-y-6 ${
              darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="space-y-4">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-700 shadow-md">
                  <img
                    src="/assets/aistudio/file_00000000758c82079b9e523e7044915c_2a1ae589.png"
                    alt="Ojaswi Nakkella Portrait"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-mono">Quick Overview</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between pb-2 border-b border-slate-800/60">
                    <span className="text-slate-400">Degree</span>
                    <span className="font-semibold text-right">B.Tech CSE (Business Systems)</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-800/60">
                    <span className="text-slate-400">Institution</span>
                    <span className="font-semibold text-right">Swarnandhra College</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-800/60">
                    <span className="text-slate-400">Graduation</span>
                    <span className="font-semibold text-right">2027</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-800/60">
                    <span className="text-slate-400">Languages</span>
                    <span className="font-semibold text-right">Telugu (Native), English (Fluent)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Hobby</span>
                    <span className="font-semibold text-right">Cooking</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-600/10 to-cyan-500/10 border border-blue-500/20 text-center">
                <span className="text-xs font-mono text-blue-400">Location: Andhra Pradesh, India</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. TECHNICAL SKILLS SECTION */}
        <section id="skills" className="space-y-12 pt-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Expertise & Competencies</div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Technical Skills & Tools</h2>
            <p className="text-slate-400 text-sm">Interactive technology showcase featuring languages, web tech, databases, and development environments.</p>
          </div>

          {/* Animated Marquee Container */}
          <div className="marquee-container space-y-6 py-6 rounded-3xl border bg-[#0a1f18]/60 border-[#1b4332]/80 backdrop-blur-md shadow-2xl overflow-hidden relative">
            
            {/* Gradient Mask for Smooth Fading Edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0a1f18] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0a1f18] to-transparent z-10 pointer-events-none" />

            {/* Row 1: Right to Left */}
            <div className="overflow-hidden">
              <div className="animate-marquee-left flex gap-6 items-center px-6">
                {[
                  { name: 'Python', category: 'Language', color: '#3776AB', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14.3,2.5c-2.4,0-4.3,1.8-4.3,4.2v1.5h4.3V9H8.7c-2.4,0-4.3,1.8-4.3,4.2v2.5c0,2.4,1.9,4.2,4.3,4.2h2.2v-2.1h-2.2c-1.2,0-2.2-0.9-2.2-2.1v-2.5c0-1.2,1-2.1,2.2-2.1h5.6V7c0-1.2,1-2.1,2.2-2.1h2.2V2.5H14.3z M9.7,18.7c-1.2,0-2.2,0.9-2.2,2.1s1,2.1,2.2,2.1h5.6c2.4,0,4.3-1.8,4.3-4.2v-1.5h-4.3v-0.5h4.3c2.4,0,4.3-1.8,4.3-4.2v-2.5c0-2.4-1.9-4.2-4.3-4.2h-2.2v2.1h2.2c1.2,0,2.2,0.9,2.2,2.1v2.5c0,1.2-1,2.1-2.2,2.1H9.7z"/>
                    </svg>
                  )},
                  { name: 'Java', category: 'Language', color: '#007396', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                    </svg>
                  )},
                  { name: 'HTML5', category: 'Web Tech', color: '#E34F26', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4 3l1.8 13.8L12 19l6.2-2.2L20 3H4zm14.2 2l-1.4 10.3L12 17l-4.8-1.7L5.8 5h12.4z"/>
                    </svg>
                  )},
                  { name: 'CSS3', category: 'Web Tech', color: '#1572B6', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4 3l1.8 13.8L12 19l6.2-2.2L20 3H4zm14.2 2l-1.4 10.3L12 17l-4.8-1.7L5.8 5h12.4z"/>
                    </svg>
                  )},
                  { name: 'JavaScript', category: 'Web Tech', color: '#F7DF1E', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 3h18v18H3V3zm15.3 13.6c-.3-.9-1.1-1.5-2.2-1.8-.8-.2-1.5-.4-1.9-.7-.4-.3-.6-.7-.6-1.2 0-.6.3-1.1.9-1.4.6-.3 1.4-.4 2.2-.4.8 0 1.5.1 2.1.4.6.3.9.8 1 1.4h-1.8c-.1-.3-.3-.5-.7-.7-.3-.2-.8-.3-1.3-.3-.5 0-.9.1-1.2.3-.3.2-.4.5-.4.8 0 .3.1.5.4.7.3.2.9.4 1.7.6 1 .3 1.8.6 2.3 1 .5.4.8 1 .8 1.8 0 .8-.3 1.4-.9 1.8-.6.4-1.5.6-2.6.6-1.1 0-2-.2-2.7-.6-.7-.4-1.1-1-1.2-1.8h1.8c.1.4.3.7.7.9.4.2 1 .3 1.7.3 1 0 1.7-.2 2.1-.5.4-.3.6-.7.6-1.2 0-.4-.2-.8-.5-1.1z"/>
                    </svg>
                  )},
                  { name: 'SQL', category: 'Database', color: '#4479A1', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 4.02 2 6.5v11C2 19.98 6.48 22 12 22s10-2.02 10-4.5v-11C22 4.02 17.52 2 12 2zm0 2c4.41 0 8 1.34 8 3s-3.59 3-8 3-8-1.34-8-3 3.59-3 8-3zm0 16c-4.41 0-8-1.34-8-3v-2.35c1.42 1.05 4.31 1.35 8 1.35s6.58-.3 8-1.35V17c0 1.66-3.59 3-8 3zm0-5c-4.41 0-8-1.34-8-3V9.65c1.42 1.05 4.31 1.35 8 1.35s6.58-.3 8-1.35V12c0 1.66-3.59 3-8 3z"/>
                    </svg>
                  )},
                  // Duplicate set for seamless looping
                  { name: 'Python', category: 'Language', color: '#3776AB', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14.3,2.5c-2.4,0-4.3,1.8-4.3,4.2v1.5h4.3V9H8.7c-2.4,0-4.3,1.8-4.3,4.2v2.5c0,2.4,1.9,4.2,4.3,4.2h2.2v-2.1h-2.2c-1.2,0-2.2-0.9-2.2-2.1v-2.5c0-1.2,1-2.1,2.2-2.1h5.6V7c0-1.2,1-2.1,2.2-2.1h2.2V2.5H14.3z M9.7,18.7c-1.2,0-2.2,0.9-2.2,2.1s1,2.1,2.2,2.1h5.6c2.4,0,4.3-1.8,4.3-4.2v-1.5h-4.3v-0.5h4.3c2.4,0,4.3-1.8,4.3-4.2v-2.5c0-2.4-1.9-4.2-4.3-4.2h-2.2v2.1h2.2c1.2,0,2.2,0.9,2.2,2.1v2.5c0,1.2-1,2.1-2.2,2.1H9.7z"/>
                    </svg>
                  )},
                  { name: 'Java', category: 'Language', color: '#007396', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                    </svg>
                  )},
                  { name: 'HTML5', category: 'Web Tech', color: '#E34F26', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4 3l1.8 13.8L12 19l6.2-2.2L20 3H4zm14.2 2l-1.4 10.3L12 17l-4.8-1.7L5.8 5h12.4z"/>
                    </svg>
                  )},
                  { name: 'CSS3', category: 'Web Tech', color: '#1572B6', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4 3l1.8 13.8L12 19l6.2-2.2L20 3H4zm14.2 2l-1.4 10.3L12 17l-4.8-1.7L5.8 5h12.4z"/>
                    </svg>
                  )},
                  { name: 'JavaScript', category: 'Web Tech', color: '#F7DF1E', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 3h18v18H3V3zm15.3 13.6c-.3-.9-1.1-1.5-2.2-1.8-.8-.2-1.5-.4-1.9-.7-.4-.3-.6-.7-.6-1.2 0-.6.3-1.1.9-1.4.6-.3 1.4-.4 2.2-.4.8 0 1.5.1 2.1.4.6.3.9.8 1 1.4h-1.8c-.1-.3-.3-.5-.7-.7-.3-.2-.8-.3-1.3-.3-.5 0-.9.1-1.2.3-.3.2-.4.5-.4.8 0 .3.1.5.4.7.3.2.9.4 1.7.6 1 .3 1.8.6 2.3 1 .5.4.8 1 .8 1.8 0 .8-.3 1.4-.9 1.8-.6.4-1.5.6-2.6.6-1.1 0-2-.2-2.7-.6-.7-.4-1.1-1-1.2-1.8h1.8c.1.4.3.7.7.9.4.2 1 .3 1.7.3 1 0 1.7-.2 2.1-.5.4-.3.6-.7.6-1.2 0-.4-.2-.8-.5-1.1z"/>
                    </svg>
                  )},
                  { name: 'SQL', category: 'Database', color: '#4479A1', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 4.02 2 6.5v11C2 19.98 6.48 22 12 22s10-2.02 10-4.5v-11C22 4.02 17.52 2 12 2zm0 2c4.41 0 8 1.34 8 3s-3.59 3-8 3-8-1.34-8-3 3.59-3 8-3zm0 16c-4.41 0-8-1.34-8-3v-2.35c1.42 1.05 4.31 1.35 8 1.35s6.58-.3 8-1.35V17c0 1.66-3.59 3-8 3zm0-5c-4.41 0-8-1.34-8-3V9.65c1.42 1.05 4.31 1.35 8 1.35s6.58-.3 8-1.35V12c0 1.66-3.59 3-8 3z"/>
                    </svg>
                  )},
                ].map((tech, idx) => (
                  <div
                    key={`r1-${idx}`}
                    className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#112e23] border border-[#1b4332] text-slate-100 hover:scale-105 hover:border-emerald-500/60 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 cursor-pointer shrink-0 group"
                  >
                    <div className="p-2 rounded-xl bg-slate-950/50" style={{ color: tech.color }}>
                      {tech.icon}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold tracking-wide group-hover:text-emerald-400 transition-colors">{tech.name}</span>
                      <span className="text-[10px] font-mono text-slate-400">{tech.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2: Left to Right */}
            <div className="overflow-hidden">
              <div className="animate-marquee-right flex gap-6 items-center px-6">
                {[
                  { name: 'Git', category: 'Version Control', color: '#F05032', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M2.38 12.18l9.6-9.6a1.18 1.18 0 011.66 0l2.76 2.76a1.18 1.18 0 010 1.66l-7.74 7.74a2.38 2.38 0 00-.7 1.68v2.04a1.18 1.18 0 01-1.66 1.06l-2.02-.91a1.18 1.18 0 01-.65-1.06v-2.04c0-.44.18-.86.5-1.18zm14.16-4.66a2.36 2.36 0 100-4.72 2.36 2.36 0 000 4.72z"/>
                    </svg>
                  )},
                  { name: 'GitHub', category: 'Collaboration', color: '#f4f6f0', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/>
                    </svg>
                  )},
                  { name: 'VS Code', category: 'IDE', color: '#007ACC', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.5 2.5L6.5 11l11 8.5v-17zM5.5 12l-3.5 2.5v-5L5.5 12z"/>
                    </svg>
                  )},
                  { name: 'Jupyter', category: 'Data Science', color: '#F37626', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.81-7-7.93 0-.74.1-1.46.28-2.14L10.5 13v1c0 .55.45 1 1 1s1-.45 1-1v-2.5c0-.28-.11-.53-.29-.71l-3.3-3.3C10.15 6.4 11.05 6 12 6c3.87 0 7 3.13 7 7 0 2.61-1.44 4.88-3.56 6.06z"/>
                    </svg>
                  )},
                  { name: 'MS Excel', category: 'Analytics', color: '#217346', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-2-3.5L6 17H4l3-5-3-5h2l2 3.5L12 7h2l-3 5 3 5h-2z"/>
                    </svg>
                  )},
                  // Duplicate set for seamless looping
                  { name: 'Git', category: 'Version Control', color: '#F05032', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M2.38 12.18l9.6-9.6a1.18 1.18 0 011.66 0l2.76 2.76a1.18 1.18 0 010 1.66l-7.74 7.74a2.38 2.38 0 00-.7 1.68v2.04a1.18 1.18 0 01-1.66 1.06l-2.02-.91a1.18 1.18 0 01-.65-1.06v-2.04c0-.44.18-.86.5-1.18zm14.16-4.66a2.36 2.36 0 100-4.72 2.36 2.36 0 000 4.72z"/>
                    </svg>
                  )},
                  { name: 'GitHub', category: 'Collaboration', color: '#f4f6f0', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/>
                    </svg>
                  )},
                  { name: 'VS Code', category: 'IDE', color: '#007ACC', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.5 2.5L6.5 11l11 8.5v-17zM5.5 12l-3.5 2.5v-5L5.5 12z"/>
                    </svg>
                  )},
                  { name: 'Jupyter', category: 'Data Science', color: '#F37626', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.81-7-7.93 0-.74.1-1.46.28-2.14L10.5 13v1c0 .55.45 1 1 1s1-.45 1-1v-2.5c0-.28-.11-.53-.29-.71l-3.3-3.3C10.15 6.4 11.05 6 12 6c3.87 0 7 3.13 7 7 0 2.61-1.44 4.88-3.56 6.06z"/>
                    </svg>
                  )},
                  { name: 'MS Excel', category: 'Analytics', color: '#217346', icon: (
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-2-3.5L6 17H4l3-5-3-5h2l2 3.5L12 7h2l-3 5 3 5h-2z"/>
                    </svg>
                  )},
                ].map((tech, idx) => (
                  <div
                    key={`r2-${idx}`}
                    className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#112e23] border border-[#1b4332] text-slate-100 hover:scale-105 hover:border-emerald-500/60 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 cursor-pointer shrink-0 group"
                  >
                    <div className="p-2 rounded-xl bg-slate-950/50" style={{ color: tech.color }}>
                      {tech.icon}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold tracking-wide group-hover:text-emerald-400 transition-colors">{tech.name}</span>
                      <span className="text-[10px] font-mono text-slate-400">{tech.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center pt-2 pb-1">
              <span className="text-[11px] font-mono text-emerald-400/80">Hover over any technology card to pause rotation</span>
            </div>
          </div>

          {/* Detailed Technical Competency Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
            
            <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="w-10 h-10 rounded-xl bg-emerald-600/10 text-emerald-400 flex items-center justify-center mb-4">
                <Code className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold mb-2">Programming & Languages</h3>
              <p className="text-xs text-slate-400 mb-4">Core syntax, scripting, and object-oriented paradigms.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">Python</span>
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">Java (Basics)</span>
              </div>
            </div>

            <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="w-10 h-10 rounded-xl bg-cyan-600/10 text-cyan-400 flex items-center justify-center mb-4">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold mb-2">Web Standards & Frontend</h3>
              <p className="text-xs text-slate-400 mb-4">Responsive layouts, DOM manipulation, and styling.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">HTML5</span>
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">CSS3</span>
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">JavaScript (ES6)</span>
              </div>
            </div>

            <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center mb-4">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold mb-2">Databases & Querying</h3>
              <p className="text-xs text-slate-400 mb-4">Relational database design, CRUD operations, and connectivity.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20">SQL</span>
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20">Relational Architecture</span>
              </div>
            </div>

            <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="w-10 h-10 rounded-xl bg-indigo-600/10 text-indigo-400 flex items-center justify-center mb-4">
                <GitBranch className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold mb-2">Developer Tools & IDEs</h3>
              <p className="text-xs text-slate-400 mb-4">Version control workflows, environments, and notebooks.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">Git & GitHub</span>
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">VS Code</span>
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">Jupyter Notebook</span>
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">MS Excel</span>
              </div>
            </div>

            <div className={`p-6 rounded-3xl border md:col-span-2 lg:col-span-2 ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="w-10 h-10 rounded-xl bg-teal-600/10 text-teal-400 flex items-center justify-center mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold mb-2">Core Computer Science Principles</h3>
              <p className="text-xs text-slate-400 mb-4">Fundamental engineering theory and application design.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-teal-500/10 text-teal-300 border border-teal-500/20">Data Structures and Algorithms (DSA)</span>
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-teal-500/10 text-teal-300 border border-teal-500/20">Object-Oriented Programming (OOPS)</span>
                <span className="px-3 py-1 text-xs font-mono rounded-lg bg-teal-500/10 text-teal-300 border border-teal-500/20">Layered Architecture</span>
              </div>
            </div>

          </div>
        </section>

        {/* 4. EDUCATION SECTION */}
        <section id="education" className="space-y-12 pt-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono text-blue-400 uppercase tracking-widest">Academic Pathway</div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Education</h2>
            <p className="text-slate-400 text-sm">Rigorous academic training and foundational milestones.</p>
          </div>

          <div className="relative pl-6 space-y-10 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-blue-600 before:via-cyan-500 before:to-slate-800">
            
            {/* B.Tech */}
            <div className="relative pl-6">
              <span className="absolute -left-[23px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-slate-950" />
              <div className={`p-6 rounded-3xl border ${
                darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">2023 – 2027</span>
                  <span className="text-xs font-mono font-bold text-cyan-400">CGPA: 7.2</span>
                </div>
                <h3 className="text-xl font-bold mb-1">B.Tech – Computer Science and Engineering (Business Systems)</h3>
                <p className="text-sm text-blue-400/90 font-medium mb-3">Swarnandhra College of Engineering and Technology, Narsapur, Andhra Pradesh</p>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Specialized curriculum combining rigorous computer science engineering principles with business systems analysis. Focused on full-stack development, software architecture, databases, and problem solving.
                </p>
              </div>
            </div>

            {/* Intermediate */}
            <div className="relative pl-6">
              <span className="absolute -left-[23px] top-1.5 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-950" />
              <div className={`p-6 rounded-3xl border ${
                darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Intermediate (12th Grade)</span>
                  <span className="text-xs font-mono text-slate-400">Academic Excellence</span>
                </div>
                <h3 className="text-xl font-bold mb-1">Mathematics, Physics, and Chemistry (MPC)</h3>
                <p className="text-sm text-cyan-400/90 font-medium mb-3">State Board Education</p>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Built strong analytical reasoning, quantitative problem-solving foundations, and core scientific methodology.
                </p>
              </div>
            </div>

            {/* SSC */}
            <div className="relative pl-6">
              <span className="absolute -left-[23px] top-1.5 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-950" />
              <div className={`p-6 rounded-3xl border ${
                darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Secondary School Certificate (SSC)</span>
                  <span className="text-xs font-mono text-slate-400">High Distinction</span>
                </div>
                <h3 className="text-xl font-bold mb-1">General Secondary Education</h3>
                <p className="text-sm text-indigo-400/90 font-medium mb-3">School Education Board</p>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Completed foundational secondary education with high academic achievement and active participation in co-curricular activities.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* 5. INTERNSHIPS & EXPERIENCE SECTION */}
        <section id="internships" className="space-y-12 pt-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono text-blue-400 uppercase tracking-widest">Industry Experience</div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Professional Internships</h2>
            <p className="text-slate-400 text-sm">Real-world engineering experience in Java full-stack and web development.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Internship 1 */}
            <div className={`p-8 rounded-3xl border flex flex-col justify-between space-y-6 ${
              darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">May – June 2026</span>
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">APSCHE-Backed</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Full Stack Development with Java Intern</h3>
                  <p className="text-sm font-semibold text-blue-400 mt-1">Datavalley India Pvt. Ltd.</p>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 mt-1 shrink-0" />
                    <span>Built full-stack software modules using Java and SQL.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 mt-1 shrink-0" />
                    <span>Connected backend applications to robust relational databases.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 mt-1 shrink-0" />
                    <span>Integrated HTML, CSS, and JavaScript frontend seamlessly with Java backend.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 mt-1 shrink-0" />
                    <span>Applied OOPS principles, database design, and layered architecture.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800/60 flex flex-wrap gap-2">
                <span className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-800 text-slate-300">Java</span>
                <span className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-800 text-slate-300">SQL</span>
                <span className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-800 text-slate-300">HTML/CSS/JS</span>
                <span className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-800 text-slate-300">OOPS</span>
              </div>
            </div>

            {/* Internship 2 */}
            <div className={`p-8 rounded-3xl border flex flex-col justify-between space-y-6 ${
              darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">May – June 2026</span>
                  <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20">Web Dev</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Web Development Intern</h3>
                  <p className="text-sm font-semibold text-cyan-400 mt-1">VaultOfCodes.in</p>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                    <span>Developed fully responsive web pages using HTML5, CSS3, and JavaScript.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                    <span>Created optimized fluid layouts for mobile, tablet, and desktop viewports.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                    <span>Built reusable UI components with clean DOM manipulation.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                    <span>Completed assigned frontend development tasks within strict internship timelines.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800/60 flex flex-wrap gap-2">
                <span className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-800 text-slate-300">HTML5</span>
                <span className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-800 text-slate-300">CSS3</span>
                <span className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-800 text-slate-300">JavaScript (ES6)</span>
                <span className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-800 text-slate-300">Responsive UI</span>
              </div>
            </div>

          </div>
        </section>

        {/* 6. FEATURED PROJECT SECTION */}
        <section id="project" className="space-y-12 pt-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono text-blue-400 uppercase tracking-widest">Featured Work</div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">EcoBite AI</h2>
            <p className="text-slate-400 text-sm">Intelligent Food Waste Prediction & Donation System.</p>
          </div>

          <div className={`p-8 lg:p-10 rounded-3xl border grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
            darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono border border-blue-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured Project</span>
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold">EcoBite AI – Intelligent Food Waste Prediction & Donation System</h3>
              
              <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Developed a comprehensive responsive web application designed to track food waste, identify surplus inventory, and streamline food donation logistics. Built with clean modular architecture to help reduce environmental waste while supporting local communities.
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">Key Features & Contributions:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Real-time food waste tracking</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Surplus inventory identification</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>Donation management dashboard</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Responsive mobile & desktop UI</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-xs font-mono rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20">HTML5</span>
                  <span className="px-3 py-1 text-xs font-mono rounded-lg bg-cyan-600/10 text-cyan-400 border border-cyan-500/20">CSS3</span>
                  <span className="px-3 py-1 text-xs font-mono rounded-lg bg-indigo-600/10 text-indigo-400 border border-indigo-500/20">JavaScript (ES6)</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setProjectModalOpen(true)}
                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-md transition-all"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl border transition-all ${
                      darkMode ? 'border-slate-800 bg-slate-900 text-slate-200 hover:bg-slate-800' : 'border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200'
                    }`}
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub Repository</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xl group cursor-pointer" onClick={() => setProjectModalOpen(true)}>
                <img
                  src="/src/assets/images/ecobite_dashboard_1797077051781.jpg"
                  alt="EcoBite AI Dashboard"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
                  <div className="flex items-center justify-between w-full">
                    <div>
                      <span className="text-xs font-mono text-cyan-400">Interactive Preview</span>
                      <div className="text-sm font-bold text-white">EcoBite AI Dashboard</div>
                    </div>
                    <span className="p-2 rounded-xl bg-blue-600 text-white shadow-md">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 7. CERTIFICATIONS SECTION */}
        <section id="certifications" className="space-y-12 pt-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono text-blue-400 uppercase tracking-widest">Credentials & Workshops</div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Certifications & Workshops</h2>
            <p className="text-slate-400 text-sm">Professional certifications validating cloud AI, data analytics, and core CS disciplines.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Cert 1 */}
            <div className={`p-6 rounded-3xl border flex flex-col justify-between space-y-4 ${
              darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">September 2026</span>
                </div>
                <h3 className="text-base font-bold">Oracle Fusion AI Agent Studio Certified Foundations Associate – Rel 1</h3>
                <p className="text-xs text-blue-400 font-mono">Oracle</p>
              </div>
              <div className="text-xs text-slate-400 pt-3 border-t border-slate-800/60">
                Verified foundational competency in Oracle Fusion AI Agent Studio and intelligent agent deployment.
              </div>
            </div>

            {/* Cert 2 */}
            <div className={`p-6 rounded-3xl border flex flex-col justify-between space-y-4 ${
              darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-cyan-600/10 text-cyan-400 flex items-center justify-center font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Workshop</span>
                </div>
                <h3 className="text-base font-bold">Data Analytics Workshop</h3>
                <p className="text-xs text-cyan-400 font-mono">SynthoQuest</p>
              </div>
              <div className="text-xs text-slate-400 pt-3 border-t border-slate-800/60">
                Hands-on practical workshop covering modern data analytics frameworks, querying, and visualization.
              </div>
            </div>

            {/* Cert 3 */}
            <div className={`p-6 rounded-3xl border flex flex-col justify-between space-y-4 ${
              darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600/10 text-indigo-400 flex items-center justify-center font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">NPTEL</span>
                </div>
                <h3 className="text-base font-bold">Human-Computer Interaction (HCI) Certification</h3>
                <p className="text-xs text-indigo-400 font-mono">NPTEL</p>
              </div>
              <div className="text-xs text-slate-400 pt-3 border-t border-slate-800/60">
                Rigorous coursework on user experience principles, interface design ergonomics, and accessibility.
              </div>
            </div>

            {/* Cert 4 */}
            <div className={`p-6 rounded-3xl border flex flex-col justify-between space-y-4 ${
              darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Elite Score: 85%</span>
                </div>
                <h3 className="text-base font-bold">Smart Cities Certification</h3>
                <p className="text-xs text-blue-400 font-mono">NPTEL</p>
              </div>
              <div className="text-xs text-slate-400 pt-3 border-t border-slate-800/60">
                Achieved Elite score (85%) in urban infrastructure computing, IoT integration, and smart sustainable systems.
              </div>
            </div>

            {/* Cert 5 */}
            <div className={`p-6 rounded-3xl border flex flex-col justify-between space-y-4 md:col-span-2 lg:col-span-2 ${
              darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-cyan-600/10 text-cyan-400 flex items-center justify-center font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Cisco Networking Academy</span>
                </div>
                <h3 className="text-base font-bold">Python Essentials 1 & 2</h3>
                <p className="text-xs text-cyan-400 font-mono">Cisco Networking Academy</p>
              </div>
              <div className="text-xs text-slate-400 pt-3 border-t border-slate-800/60">
                Comprehensive professional programming certification covering Python syntax, data structures, modules, and object-oriented programming.
              </div>
            </div>

          </div>
        </section>

        {/* 8. CONTACT SECTION */}
        <section id="contact" className="space-y-12 pt-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono text-blue-400 uppercase tracking-widest">Get In Touch</div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Contact Me</h2>
            <p className="text-slate-400 text-sm">Let's connect for software development roles, internships, or technical collaborations.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <div className="lg:col-span-5 space-y-6">
              <div className={`p-8 rounded-3xl border space-y-6 ${
                darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <h3 className="text-xl font-bold">Contact Information</h3>
                <p className="text-sm text-slate-400">
                  Feel free to reach out via email or professional networking profiles. I respond promptly to professional inquiries.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-600/5 border border-blue-500/20">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-slate-400">EMAIL ADDRESS</div>
                      <a href="mailto:ojaswinakkella@gmail.com" className="text-sm font-semibold hover:text-blue-400 transition-colors">
                        ojaswinakkella@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-cyan-600/5 border border-cyan-500/20">
                    <div className="w-10 h-10 rounded-xl bg-cyan-600/10 text-cyan-400 flex items-center justify-center shrink-0">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-slate-400">LINKEDIN PROFILE</div>
                      <button 
                        onClick={() => setSocialModalOpen({ platform: 'LinkedIn', url: 'https://linkedin.com' })}
                        className="text-sm font-semibold hover:text-cyan-400 transition-colors text-left"
                      >
                        linkedin.com/in/ojaswi-nakkella
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-indigo-600/5 border border-indigo-500/20">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/10 text-indigo-400 flex items-center justify-center shrink-0">
                      <Github className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-slate-400">GITHUB REPOSITORIES</div>
                      <button 
                        onClick={() => setSocialModalOpen({ platform: 'GitHub', url: 'https://github.com' })}
                        className="text-sm font-semibold hover:text-indigo-400 transition-colors text-left"
                      >
                        github.com/ojaswinakkella
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-xs text-slate-400">
                  <span className="font-semibold text-amber-400">Note:</span> Phone number is kept private to prevent unsolicited calls. Please use email for initial contact.
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleContactSubmit} className={`p-8 rounded-3xl border space-y-6 ${
                darkMode ? 'bg-slate-900/40 border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <h3 className="text-xl font-bold">Send a Message</h3>

                {formSubmitted && (
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-3 animate-fadeIn">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span className="text-sm font-medium">Thank you! Your message has been sent successfully. I will get back to you soon.</span>
                  </div>
                )}

                {formError && (
                  <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-400">YOUR NAME *</label>
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Recruiter or Colleague"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-blue-500 transition-colors ${
                        darkMode ? 'bg-slate-950/80 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-400">YOUR EMAIL *</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="name@company.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-blue-500 transition-colors ${
                        darkMode ? 'bg-slate-950/80 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400">SUBJECT</label>
                  <input
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="Software Engineer Internship / Opportunity"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-blue-500 transition-colors ${
                      darkMode ? 'bg-slate-950/80 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400">MESSAGE *</label>
                  <textarea
                    rows={5}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Write your message here..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none ${
                      darkMode ? 'bg-slate-950/80 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 rounded-xl shadow-lg shadow-blue-600/25 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className={`border-t py-12 px-6 ${darkMode ? 'bg-slate-950 border-slate-800/80' : 'bg-slate-100 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-mono text-xs font-bold">
              ON
            </div>
            <span className="font-bold text-sm">Ojaswi Nakkella</span>
            <span className="text-xs text-slate-400">© 2026 All Rights Reserved</span>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
            <a href="#internships" className="hover:text-blue-400 transition-colors">Internships</a>
            <a href="#project" className="hover:text-blue-400 transition-colors">Project</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="mailto:ojaswinakkella@gmail.com" className="p-2 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white">
              <Mail className="w-4 h-4" />
            </a>
            <button onClick={() => setSocialModalOpen({ platform: 'LinkedIn', url: 'https://linkedin.com' })} className="p-2 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white">
              <Linkedin className="w-4 h-4" />
            </button>
            <button onClick={() => setSocialModalOpen({ platform: 'GitHub', url: 'https://github.com' })} className="p-2 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white">
              <Github className="w-4 h-4" />
            </button>
          </div>

        </div>
      </footer>

      {/* RESUME MODAL */}
      {resumeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border p-8 shadow-2xl ${
            darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-center justify-between pb-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Ojaswi Nakkella – Resume Preview</h3>
                  <span className="text-xs font-mono text-blue-400">Aspiring Software Developer | Python & Java Developer</span>
                </div>
              </div>
              <button 
                onClick={() => setResumeModalOpen(false)}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-8 text-sm">
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-blue-400 uppercase tracking-widest">Professional Identity</h4>
                <p className="font-semibold text-base">Ojaswi Nakkella</p>
                <p className="text-slate-400">Email: ojaswinakkella@gmail.com | Location: Andhra Pradesh, India</p>
                <p className="text-slate-300">Aspiring Software Developer | Python & Java Developer | Frontend Developer</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono text-blue-400 uppercase tracking-widest">Education</h4>
                <p className="font-semibold">B.Tech – Computer Science and Engineering (Business Systems)</p>
                <p className="text-slate-400">Swarnandhra College of Engineering and Technology, Narsapur (2023–2027) | CGPA: 7.2</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono text-blue-400 uppercase tracking-widest">Technical Skills</h4>
                <p><strong className="text-blue-400">Languages:</strong> Python, Java (Basics)</p>
                <p><strong className="text-cyan-400">Web Tech:</strong> HTML5, CSS3, JavaScript (ES6)</p>
                <p><strong className="text-indigo-400">Database:</strong> SQL</p>
                <p><strong className="text-blue-400">Tools:</strong> Jupyter Notebook, VS Code, Git, GitHub, MS Excel</p>
                <p><strong className="text-cyan-400">Core CS:</strong> Data Structures and Algorithms, Object-Oriented Programming (OOPS)</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono text-blue-400 uppercase tracking-widest">Professional Internships</h4>
                <div className="space-y-3">
                  <div>
                    <p className="font-semibold">Full Stack Development with Java Intern – Datavalley India Pvt. Ltd. (May–June 2026)</p>
                    <p className="text-slate-400 text-xs">APSCHE-backed internship. Built full-stack modules using Java and SQL, connected backend to databases, integrated frontend with Java backend, applied OOPS and layered architecture.</p>
                  </div>
                  <div>
                    <p className="font-semibold">Web Development Intern – VaultOfCodes.in (May–June 2026)</p>
                    <p className="text-slate-400 text-xs">Developed responsive web pages using HTML5, CSS3, JavaScript, created mobile/tablet/desktop layouts, built reusable UI components.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono text-blue-400 uppercase tracking-widest">Certifications</h4>
                <ul className="list-disc list-inside text-slate-300 space-y-1">
                  <li>Oracle Fusion AI Agent Studio Certified Foundations Associate – Rel 1 (September 2026)</li>
                  <li>Data Analytics Workshop – SynthoQuest</li>
                  <li>NPTEL Human-Computer Interaction Certification</li>
                  <li>NPTEL Smart Cities Certification – Elite Score: 85%</li>
                  <li>Python Essentials 1 & 2 – Cisco Networking Academy</li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 flex items-center justify-end gap-4">
              <button
                onClick={() => setResumeModalOpen(false)}
                className="px-5 py-2.5 text-xs font-semibold rounded-xl border border-slate-700 hover:bg-slate-800"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert('Resume PDF download initiated successfully!');
                  setResumeModalOpen(false);
                }}
                className="flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl shadow-md hover:from-blue-500 hover:to-cyan-400"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROJECT MODAL */}
      {projectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border p-8 shadow-2xl ${
            darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-center justify-between pb-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">EcoBite AI</h3>
                  <span className="text-xs font-mono text-blue-400">Intelligent Food Waste Prediction & Donation System</span>
                </div>
              </div>
              <button 
                onClick={() => setProjectModalOpen(false)}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
                <img
                  src="/src/assets/images/ecobite_dashboard_1797077051781.jpg"
                  alt="EcoBite AI Dashboard"
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono text-blue-400 uppercase tracking-widest">Project Overview</h4>
                <p className="text-sm leading-relaxed text-slate-300">
                  EcoBite AI is a responsive web application engineered to track food waste, identify surplus food inventory, and manage seamless donations. Designed with an intuitive SaaS dashboard to display waste reduction metrics and active donation logistics.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-xs font-mono rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20">HTML5</span>
                  <span className="px-3 py-1 text-xs font-mono rounded-lg bg-cyan-600/10 text-cyan-400 border border-cyan-500/20">CSS3</span>
                  <span className="px-3 py-1 text-xs font-mono rounded-lg bg-indigo-600/10 text-indigo-400 border border-indigo-500/20">JavaScript (ES6)</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Key Modules</h4>
                <ul className="list-disc list-inside text-sm text-slate-300 space-y-1.5">
                  <li>Waste tracking analytics and category breakdowns</li>
                  <li>Surplus food inventory identification engine</li>
                  <li>Donation partner coordination and scheduling dashboard</li>
                  <li>Responsive layout optimized for desktop, tablet, and mobile devices</li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 flex items-center justify-end gap-4">
              <button
                onClick={() => setProjectModalOpen(false)}
                className="px-5 py-2.5 text-xs font-semibold rounded-xl border border-slate-700 hover:bg-slate-800"
              >
                Close
              </button>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-md"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* SOCIAL MODAL */}
      {socialModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className={`relative w-full max-w-md rounded-3xl border p-8 shadow-2xl ${
            darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold">{socialModalOpen.platform} Profile</h3>
              <button onClick={() => setSocialModalOpen(null)} className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="py-6 space-y-4 text-center">
              <p className="text-sm text-slate-300">
                You are about to visit Ojaswi Nakkella's official {socialModalOpen.platform} profile.
              </p>
              <div className="p-3 rounded-xl bg-blue-600/10 border border-blue-500/20 text-xs font-mono text-blue-400">
                ojaswinakkella @ {socialModalOpen.platform}
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={() => setSocialModalOpen(null)}
                className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-700 hover:bg-slate-800"
              >
                Cancel
              </button>
              <a
                href={socialModalOpen.url}
                target="_blank"
                rel="noreferrer"
                onClick={() => setSocialModalOpen(null)}
                className="flex items-center gap-2 px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl"
              >
                <span>Proceed to {socialModalOpen.platform}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
