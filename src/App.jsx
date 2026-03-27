import React from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Code2,
  Database,
  Layout,
  Terminal,
  Award,
  Briefcase,
  GraduationCap
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-teal-500/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-slate-950/80 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
            AH.
          </span>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#about" className="hover:text-teal-400 transition-colors">About</a>
            <a href="#experience" className="hover:text-teal-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-teal-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-teal-400 transition-colors">Skills</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[20%] left-[20%] w-96 h-96 bg-teal-500/10 rounded-full blur-[128px]"></div>
          <div className="absolute bottom-[20%] right-[20%] w-96 h-96 bg-blue-600/10 rounded-full blur-[128px]"></div>
        </div>
        
        <div className="max-w-6xl mx-auto z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
                Hi, I'm <br />
                <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
                  Aryan Hande
                </span>
              </h1>
              <p className="text-xl text-slate-400 leading-relaxed mb-8 max-w-lg">
                Motivated Computer Science student with a strong foundation in Java and Web Development. Seeking to apply my skills to solve real-world problems and grow in the Tech industry.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-12">
                <a href="mailto:rnhande13@gmail.com" className="flex items-center gap-2 bg-white text-slate-950 px-6 py-3 rounded-full font-medium hover:bg-slate-200 transition-all">
                  <Mail size={18} />
                  Contact Me
                </a>
                <a href="https://linkedin.com/in/aryan-hande/?skipRedirect=true" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-full font-medium hover:bg-white/20 transition-all border border-white/5">
                  <svg xmlns="http://www.w3.org/2007/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  LinkedIn
                </a>
              </div>

              <div className="flex flex-col gap-3 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-teal-400"/> 08788235269
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-teal-400"/> Raghuji Nagar
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-teal-400"/> Born 13-05-2003
                </div>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative hidden md:block"
          >
            <div className="aspect-square rounded-full border border-white/10 flex items-center justify-center p-8 bg-gradient-to-tr from-teal-500/5 to-blue-500/5">
               <div className="w-full h-full rounded-full border border-white/5 bg-slate-900/50 backdrop-blur-3xl flex items-center justify-center shadow-2xl relative overflow-hidden">
                  <Code2 size={120} className="text-teal-400/20 absolute -top-10 -right-10 rotate-12" />
                  <Database size={100} className="text-blue-500/20 absolute bottom-10 left-10 -rotate-12" />
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 relative border-t border-white/5 bg-slate-900/20">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-12">
              <Briefcase className="text-teal-400" size={28} />
              <h2 className="text-3xl md:text-4xl font-bold text-white">Professional Experience</h2>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="group relative pl-8 md:pl-0">
              <div className="md:grid md:grid-cols-4 md:gap-8 items-start relative">
                {/* Timeline line */}
                <div className="absolute left-0 w-px h-full bg-slate-800 md:left-[23.5%] md:translate-x-3 hidden md:block"></div>
                <div className="absolute left-0 w-px h-full bg-slate-800 md:hidden ml-[11px]"></div>
                
                <div className="mb-4 md:mb-0 text-slate-400 text-sm md:text-right pt-1 font-mono md:col-span-1 relative">
                  <div className="absolute -left-10 md:left-auto md:-right-5 w-3 h-3 rounded-full bg-teal-400 shadow-[0_0_15px_rgba(45,212,191,0.5)] top-[6px] ring-4 ring-slate-950"></div>
                  01/2025 - 02/2025
                </div>
                <div className="md:col-span-3 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.07] transition-colors relative z-10 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
                  <h3 className="text-xl font-bold text-white mb-1">Machine Learning Intern</h3>
                  <div className="text-teal-400 font-medium mb-4">Tech Saksham</div>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    Designed a machine learning-based project to predict disease outbreaks using historical epidemiological and environmental datasets. The project focused on feature engineering, model selection, and data preprocessing to achieve accurate outbreak predictions. Implemented predictive algorithms and visualized results on an interactive dashboard to track emerging health patterns. This project demonstrated my ability to leverage data science for impactful public health solutions.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 relative border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-16">
              <Layout className="text-blue-500" size={28} />
              <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Projects</h2>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            <FadeIn delay={0.2}>
              <div className="group h-full flex flex-col bg-gradient-to-br from-slate-900 to-slate-900 border border-white/10 rounded-3xl overflow-hidden hover:border-teal-500/30 transition-all hover:shadow-[0_0_40px_rgba(45,212,191,0.1)]">
                <div className="p-8 flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-teal-500/10 text-teal-400 rounded-xl">
                      <Terminal size={24} />
                    </div>
                    <span className="text-sm font-mono text-slate-500">2025 - 2026</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-teal-400 transition-colors">Airline Reservation System</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    A full-stack web application designed to automate and simplify flight booking and airline management. Users can register, search available flights, and book tickets online. The backend handles business logic through secure REST APIs.
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-8">
                    Administrators can manage airports, airplanes, flight schedules, ticket pricing, and monitor bookings.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {['React JS', 'Spring Boot', 'MySQL', 'REST API'].map(tech => (
                      <span key={tech} className="text-xs font-medium px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="group h-full flex flex-col bg-gradient-to-br from-slate-900 to-slate-900 border border-white/10 rounded-3xl overflow-hidden hover:border-blue-500/30 transition-all hover:shadow-[0_0_40px_rgba(59,130,246,0.1)]">
                <div className="p-8 flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
                      <Database size={24} />
                    </div>
                    <span className="text-sm font-mono text-slate-500">2025</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">Disease Outbreak Prediction</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-8">
                    Predicts potential disease outbreaks by analyzing historical health records and environmental factors (temperature, humidity, population density) using machine learning techniques like Logistic Regression, Random Forest, or SVM.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {['Machine Learning', 'Data Preprocessing', 'Python', 'Random Forest', 'SVM'].map(tech => (
                      <span key={tech} className="text-xs font-medium px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Skills & Education Section */}
      <section id="skills" className="py-24 px-6 relative border-t border-white/5 bg-slate-900/20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          
          {/* Skills */}
          <div>
            <FadeIn>
              <div className="flex items-center gap-3 mb-10">
                <Code2 className="text-teal-400" size={28} />
                <h2 className="text-3xl font-bold text-white">Technical Skills</h2>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="flex flex-wrap gap-3">
                {['JAVA', 'C++', 'SpringBoot', 'React.js', 'MySQL', 'C# / .NET', 'JavaScript'].map((skill, index) => (
                  <div key={skill} className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl hover:bg-white/10 hover:border-teal-400/30 transition-all cursor-default">
                    <span className="text-white font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-16">
                <div className="flex items-center gap-3 mb-8">
                  <Award className="text-blue-400" size={28} />
                  <h2 className="text-2xl font-bold text-white">Certificates</h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-5 rounded-2xl">
                    <div className="w-2 h-2 rounded-full bg-teal-400"></div>
                    <span className="text-white">Google AI Essentials</span>
                  </div>
                  <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-5 rounded-2xl">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-white">IBM Introduction to Data Analytics</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Education */}
          <div>
            <FadeIn>
              <div className="flex items-center gap-3 mb-10">
                <GraduationCap className="text-blue-500" size={28} />
                <h2 className="text-3xl font-bold text-white">Education</h2>
              </div>
            </FadeIn>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              
              {[
                {
                  degree: "Post Graduation Diploma In Advance Computing",
                  school: "Institute for Advanced Computing & Software Development",
                  year: "2025 - 2026",
                  score: "75.83%"
                },
                {
                  degree: "Bachelor Of Technology",
                  school: "Karmaveer Dadasaheb Kannamwar Engineering College",
                  year: "2021 - 2025",
                  score: "74.9%"
                },
                {
                  degree: "Higher Secondary Certificate",
                  school: "Adarsh Mahavidyalaya",
                  year: "2019 - 2021",
                  score: "92.33%"
                },
                {
                  degree: "Secondary School Certificate",
                  school: "Sunrise English School",
                  year: "2018 - 2019",
                  score: "82.8%"
                }
              ].map((edu, i) => (
                <FadeIn key={i} delay={0.2 + i * 0.1}>
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group md:mx-auto">
                    <div className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-900 border-2 border-slate-700 group-hover:border-teal-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors"></div>
                    
                    <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-2rem)] bg-white/5 hover:bg-white/[0.07] border border-white/10 p-6 rounded-2xl transition-all">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                        <h4 className="font-bold text-white text-lg">{edu.degree}</h4>
                        <span className="text-xs font-mono text-teal-400 whitespace-nowrap bg-teal-400/10 px-2 py-1 rounded">{edu.year}</span>
                      </div>
                      <div className="text-slate-400 text-sm mb-3">{edu.school}</div>
                      <div className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        Score: {edu.score}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Footer Section */}
      <footer className="py-12 px-6 border-t border-white/10 flex flex-col items-center justify-center gap-6">
        <div className="text-slate-400 flex items-center justify-center gap-1.5 text-sm">
          Designed & Built by <span className="text-white font-medium ml-1">Aryan Hande</span>
        </div>
        <div className="flex gap-4">
          <a href="https://linkedin.com/in/aryan-hande/?skipRedirect=true" className="text-slate-500 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2007/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="mailto:rnhande13@gmail.com" className="text-slate-500 hover:text-white transition-colors">
            <Mail size={20} />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
