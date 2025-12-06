import React, { useEffect, useRef } from 'react';
import { 
  Download,
  Mail,
  MapPin,
  Phone,
  Briefcase,
  GraduationCap,
  Award,
  Zap,
  ExternalLink,
  Linkedin,
  Github
} from 'lucide-react';
import { RESUME_DATA } from './constants';

// Component for sections that animate into view
const RevealSection: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add a small delay if requested
            setTimeout(() => {
              entry.target.classList.add('active');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
};

const BackgroundBlobs = () => (
  <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
    <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
    <div className="absolute top-0 -right-4 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
    <div className="absolute -bottom-32 left-20 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
  </div>
);

const App: React.FC = () => {
  const { personalInfo, education, internships, certifications, skills, awards } = RESUME_DATA;

  return (
    <div className="min-h-screen relative font-sans text-slate-800 pb-32">
      <BackgroundBlobs />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        
        {/* HERO HEADER */}
        <RevealSection className="mb-20 text-center lg:text-left">
          <div className="glass-card rounded-3xl p-8 lg:p-12 relative overflow-hidden group isolate">
            {/* Background Decoration - lowered z-index to prevent blocking clicks */}
            <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none z-0">
               <Zap className="w-64 h-64 text-indigo-500" />
            </div>
            
            <div className="relative z-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold tracking-wide mb-6 border border-indigo-100">
                Open to Opportunities
              </span>
              
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
                <span className="gradient-text">{personalInfo.name}</span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-slate-600 font-light max-w-2xl mb-10 leading-relaxed lg:mx-0 mx-auto">
                {personalInfo.role} based in <span className="font-medium text-slate-900">{personalInfo.location}</span>. 
                Bridging the gap between <span className="text-indigo-600 font-medium">Data</span> and <span className="text-pink-600 font-medium">People Operations</span>.
              </p>

              {/* Action Buttons - Increased z-index and added pointer-events-auto */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 relative z-20 pointer-events-auto">
                <a href={`mailto:${personalInfo.email}`} className="cursor-pointer flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-slate-900/20">
                  <Mail className="w-4 h-4" />
                  Contact Me
                </a>
                <a href={`tel:${personalInfo.phone}`} className="cursor-pointer flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-all hover:border-slate-300">
                  <Phone className="w-4 h-4" />
                  {personalInfo.phone}
                </a>
                {personalInfo.linkedin && (
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="cursor-pointer flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-200 text-blue-700 font-medium hover:bg-blue-50 transition-all hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/10">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Experience (Wider) */}
          <div className="lg:col-span-8 space-y-8">
            <RevealSection>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h2 className="font-display text-3xl font-bold text-slate-900">Experience</h2>
              </div>

              <div className="space-y-6">
                {internships.map((job, index) => (
                  <div key={index} className="glass-card rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-l-transparent hover:border-l-indigo-500">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                      <h3 className="text-2xl font-display font-bold text-slate-800">{job.role}</h3>
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wide">
                        {job.duration}
                      </span>
                    </div>
                    <div className="text-lg text-indigo-600 font-medium mb-4 flex items-center gap-2">
                      {job.company}
                    </div>
                    <ul className="space-y-3">
                      {job.description.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-600 leading-relaxed">
                          <span className="mt-2 w-1.5 h-1.5 bg-pink-400 rounded-full flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </RevealSection>

            <RevealSection delay={200}>
               <div className="flex items-center gap-3 mb-6 mt-12">
                <div className="p-2 bg-pink-100 rounded-lg text-pink-600">
                  <Award className="w-6 h-6" />
                </div>
                <h2 className="font-display text-3xl font-bold text-slate-900">Skills & Interests</h2>
              </div>
              
              <div className="glass-card rounded-2xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {skills.map((skillGroup, index) => (
                    <div key={index}>
                      <h3 className="font-display text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                        {skillGroup.category}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {skillGroup.items.map((skill, idx) => (
                          <span 
                            key={idx} 
                            className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 font-medium hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-default shadow-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealSection>
          </div>

          {/* RIGHT COLUMN: Education & Certs */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Education */}
            <RevealSection delay={100}>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h2 className="font-display text-3xl font-bold text-slate-900">Education</h2>
              </div>
              
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index} className="glass-card rounded-2xl p-6 relative group overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-emerald-100 to-transparent opacity-50 rounded-bl-full transition-transform group-hover:scale-150 duration-500"></div>
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 block">{edu.year}</span>
                    <h3 className="text-lg font-display font-bold text-slate-900 leading-tight mb-1">{edu.degree}</h3>
                    <p className="text-slate-500 text-sm mb-3">{edu.institution}</p>
                    {edu.score !== '-' && (
                      <div className="inline-block px-2 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded">
                        {edu.score}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </RevealSection>

            {/* Certifications */}
            <RevealSection delay={300}>
              <div className="flex items-center gap-3 mb-6 mt-8">
                <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                  <Award className="w-6 h-6" />
                </div>
                <h2 className="font-display text-3xl font-bold text-slate-900">Certifications</h2>
              </div>
              
              <div className="glass-card rounded-2xl p-6 space-y-6">
                {certifications.map((cert, index) => (
                  <div key={index} className="relative pl-4 border-l-2 border-slate-200 hover:border-orange-400 transition-colors">
                    <h3 className="font-bold text-slate-900 text-sm leading-snug">{cert.name}</h3>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-xs text-slate-500">{cert.provider}</p>
                      <span className="text-[10px] font-mono text-slate-400">{cert.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </RevealSection>

             {/* Awards */}
             <RevealSection delay={400}>
              <div className="glass-card rounded-2xl p-6 mt-8 bg-gradient-to-br from-indigo-900 to-slate-900 text-white border-none shadow-2xl">
                <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-400" /> 
                  Recognition
                </h2>
                <div className="space-y-4">
                  {awards.map((award, index) => (
                    <div key={index} className="border-b border-indigo-800/50 pb-3 last:border-0 last:pb-0">
                      <p className="font-medium text-sm text-indigo-50 leading-snug mb-1">{award.title}</p>
                      <p className="text-xs text-indigo-300 font-mono">{award.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealSection>

          </div>
        </div>

        <footer className="mt-24 text-center">
           <p className="text-slate-400 text-sm">Designed & Engineered with React + Tailwind</p>
        </footer>

      </main>
    </div>
  );
};

export default App;