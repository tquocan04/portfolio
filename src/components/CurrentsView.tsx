import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Eye, Shield, Cpu, Activity, X } from 'lucide-react';
import { Project } from '../types';

export default function CurrentsView() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'backend-architecture',
      number: '01',
      category: 'BACKEND SYSTEMS', // Sửa từ DISTRIBUTED BACKEND thành BACKEND SYSTEMS
      title: 'ASP.NET Core Architecture',
      description: 'Architecting robust Web APIs, designing normalized SQL Server schemas with strict relationship constraints, and implementing clean data access via the Repository Pattern. Focused on system reliability, endpoint optimization, and secure token-based authentication.',
      linkText: 'Extract Stack Details',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAby-m1bbCiAW7rE7FvaknY96IoXdQH73VCkMlx24gM5oPmjTHqfPJB-oQdDDOWZlPU0FSaDEzNYXCd6JyOEXA4cuuCxDl2UW3fO1kdPdnkO6LRcjpdlji1W2oKfR_4Et7pK6s4Zd5jKszw8tf359G7LQQqVoBRzAU0ql9qlvwIoFz347xakDd0WBnlAWTFPejB9kgfrq5Rm76m_oycamgXYAYsAY7syXlgpQyBHY-MCDXe2iG29pGFbDMLZXFnxT0m0JaaQ0ZUVmTc',
      imageAlt: 'Backend system architecture visualization',
      dataAlt: 'Core Stack: C#, ASP.NET Core Web API, Entity Framework Core, SQL Server, PostgreSQL, Redis Caching, JWT Authentication, Google OAuth 2.0.'
    },
    {
      id: 'ai-agent-engineering',
      number: '02',
      category: 'AI AGENT DEVELOPMENT',
      title: 'AI Agents',
      description: 'Engineering intelligent multi-step AI agent workflows using LangChain tool-calling. Implementing semantic vector search with PGVector and Elasticsearch for advanced data retrieval, and formatting predictable responses via structured JSON schemas.',
      linkText: 'Decode AI Pipeline',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtvUGrejVX5YlSTym7qaNz7Tsof0Sv31f_B7TQJux6vjT_pin9F2w9yoAgEekyyv5m1jI36AzXWyNfPNjT1_Lsivuc3uNJK3L7iql6jeWLJaqnvx56KciefSFLJrzQs5uXOahLfhsv_733UuGssB7WhDerti9J6CHW3_kmf34Wmaly8Qu4zrpbAx0MRg6olYaMrvDH0f-2I8AtCia-oq4wAUYcvC_fB5bTwatUg4NvrWoKTRMOa41AwXPDYIPmlnpAw_9wn4rqDErn',
      imageAlt: 'Neural node connections matrix',
      dataAlt: 'AI Stack: LangChain, OpenAI API, Google Gemini API, PGVector (PostgreSQL), Vector Embeddings.'
    },
    {
      id: 'infrastructure-devops',
      number: '03',
      category: 'DEPLOYMENT / INFRASTRUCTURE',
      title: 'Containerized Deployment',
      description: 'Containerizing full-stack web applications and AI components using Docker and Docker Compose. Managing production environments on cloud instances via secure Nginx reverse proxies and configuring remote object storage for media management.',
      linkText: 'Inspect Infrastructure',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvYj1p7H-cYFmPwDOmCkTPp3IH5cOJ27GKW-a6R8en5ul1_z58LajanvjJ_y-vn3kp2GN6KLR4879zQ8tNwZJmhFY3Nv5ZWhwsWSDBx1zlcmcQIeaztog9odP_4_1WLZVd8nzx8II-z61unBksQAuOIwAvgRvlEQ8xuI4L9rQ7agHF4rr0isG2zbPFpZ20b1m0yVFJuO5KX6aCk4Xh8__pfC80DtPM8lLrmmRk2wOiH9Zl1nQqKaNpOV0x1g3otwYkkYa-3-WOqFIR',
      imageAlt: 'Docker container nodes setup',
      dataAlt: 'Ops Stack: Docker, Nginx, Amazon Lightsail, AWS S3, Git/GitHub.'
    }
  ];

  return (
    <div id="currents-view-root" className="relative w-full">
      <div className="deep-gradient min-h-screen pt-32 pb-24 px-6 md:px-16 lg:px-24">
        {/* Hero Header */}
        <header className="max-w-4xl mb-32 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-none"
          >
            Technical <span className="text-[#6698b2] glow-accent">Currents</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#6698b2] text-sm md:text-base max-w-2xl leading-relaxed tracking-wide font-normal font-sans"
          >
            Deep dive into my operational framework. This data registry lists the fundamental technical matrix, architecture rules, and engineering stacks used to build reliable and smart software ecosystems.
          </motion.p>
        </header>

        {/* Project Grid: Asymmetric & Floating */}
        <div className="space-y-48 lg:space-y-64 relative z-10 max-w-7xl mx-auto">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <section
                key={project.id}
                className={`flex flex-col ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } items-center gap-12 lg:gap-24`}
              >
                {/* Image Container */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8 }}
                  onClick={() => setSelectedProject(project)}
                  className="w-full lg:w-3/5 group cursor-zoom-in"
                >
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#002e3f] shadow-2xl border border-white/5 transition-transform duration-500 hover:scale-[1.01]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      data-alt={project.dataAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 select-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001631]/85 via-[#001823]/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                    
                    {/* Hover indicator */}
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-full text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                </motion.div>

                {/* Project Info */}
                <motion.div
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-full lg:w-2/5 flex flex-col items-start"
                >
                  <span className="text-[#6698b2] font-mono text-xs tracking-[0.3em] mb-4 glow-accent uppercase font-semibold">
                    {project.number} // {project.category}
                  </span>
                  <h2 className="text-white text-3xl md:text-4xl font-extrabold mb-6 tracking-tight">
                    {project.title}
                  </h2>
                  <p className="text-[#6698b2]/90 text-sm md:text-base leading-relaxed mb-8 max-w-md">
                    {project.description}
                  </p>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center gap-2 text-white/95 font-bold tracking-wider text-sm uppercase group transition-transform hover:translate-x-1 outline-none"
                  >
                    {project.linkText}
                    <ArrowRight className="w-4 h-4 text-[#9bcde9] group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </motion.div>
              </section>
            );
          })}
        </div>

        {/* Environmental ambient particles styling */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-cyan-500/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-[30%] right-[15%] w-96 h-96 bg-blue-900/10 rounded-full blur-[150px]" />
          <div className="absolute top-[50%] right-[10%] w-32 h-32 bg-teal-800/5 rounded-full blur-[80px]" />
        </div>
      </div>

      {/* Project Details Modal Panel (Interactive Custom Component) */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-[#000c14]/90 backdrop-blur-md cursor-zoom-out"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-4xl bg-[#001823] border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 md:p-8 flex flex-col gap-8">
                {/* Header title */}
                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                  <div>
                    <span className="text-[#9bcde9] text-xs font-mono tracking-widest uppercase">
                      {selectedProject.number} // {selectedProject.category}
                    </span>
                    <h3 className="text-white text-2xl md:text-3xl font-black mt-1">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-3 bg-white/5 hover:bg-white/15 hover:text-white rounded-full text-white/75 transition-colors absolute top-4 right-4 md:static"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Big Image Representation */}
                <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-[#000c14] border border-white/5">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Summary / Description */}
                  <div className="md:col-span-2 space-y-4">
                    <h4 className="text-white font-bold text-xs uppercase tracking-widest">
                      {/* OVERVIEW & MISSION */}
                    </h4>
                    <p className="text-[#6598b2] text-sm md:text-base leading-relaxed">
                      {selectedProject.description}
                    </p>
                    <p className="text-[#6598b2]/80 text-xs italic font-serif mt-2">
                      &ldquo;{selectedProject.dataAlt}&rdquo;
                    </p>
                  </div>

                  {/* Technical Extraction Details Card */}
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                    <h4 className="text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[#9bcde9]" />
                      METRICS SHEET
                    </h4>
                    
                    <div className="space-y-3 font-mono text-xs">
                      {selectedProject.id === 'backend-architecture' && (
                        <>
                          <div>
                            <span className="text-[#6598b2] block text-[10px] uppercase">PRIMARY LANGUAGE</span>
                            <span className="text-[#c1e8ff] font-medium">C# (.NET Core)</span>
                          </div>
                          <div>
                            <span className="text-[#6598b2] block text-[10px] uppercase">ORM COMPILER</span>
                            <span className="text-[#c1e8ff] font-medium">EF Core Migrations</span>
                          </div>
                        </>
                      )}

                      {selectedProject.id === 'ai-agent-engineering' && (
                        <>
                          <div>
                            <span className="text-[#6598b2] block text-[10px] uppercase">ORCHESTRATION</span>
                            <span className="text-[#c1e8ff] font-medium">LangChain Framework</span>
                          </div>
                          <div>
                            <span className="text-[#6598b2] block text-[10px] uppercase">RETRIEVAL PARADIGM</span>
                            <span className="text-[#c1e8ff] font-medium">Vector Semantic Search</span>
                          </div>
                          <div>
                            <span className="text-[#6598b2] block text-[10px] uppercase">RESPONSE STRUCTURE</span>
                            <span className="text-[#c1e8ff] font-medium">Strict JSON Formatting</span>
                          </div>
                        </>
                      )}

                      {selectedProject.id === 'infrastructure-devops' && (
                        <>
                          <div>
                            <span className="text-[#6598b2] block text-[10px] uppercase">CONTAINER DESCRIPTOR</span>
                            <span className="text-[#c1e8ff] font-medium">Docker Compose</span>
                          </div>
                          <div>
                            <span className="text-[#6598b2] block text-[10px] uppercase">PROXY / SERVER</span>
                            <span className="text-[#c1e8ff] font-medium">Nginx Reverse Proxy</span>
                          </div>
                          <div>
                            <span className="text-[#6598b2] block text-[10px] uppercase">CLOUD REPOSITORY</span>
                            <span className="text-[#c1e8ff] font-medium">AWS S3 Infrastructure</span>
                          </div>
                        </>
                      )}

                      {/* <div>
                        <span className="text-[#6598b2] block text-[10px] uppercase">DENSE INDEX</span>
                        <span className="text-[#c1e8ff] font-medium">STRUCTURAL 4.1</span>
                      </div> */}
                      <div>
                        <span className="text-[#6598b2] block text-[10px] uppercase">TELEMETRY STATUS</span>
                        <span className="text-emerald-400 font-medium flex items-center gap-1.5 mt-0.5">
                          <Activity className="w-3.5 h-3.5 animate-pulse" /> FULLY INTEGRATED
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
