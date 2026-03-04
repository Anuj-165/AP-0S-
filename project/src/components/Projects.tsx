import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X, ExternalLink, Activity, Github } from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" ref={ref} className="py-20 px-4 relative">
      
      <div className="absolute inset-0 bg-gradient-to-b from-[#111827] via-[#0B0F19] to-[#111827]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(34,211,238,0.1),transparent_50%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Command Modules
          </h2>

          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-indigo-600 mx-auto mb-12"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </motion.div>

        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:border-indigo-400/50 transition-all duration-300 group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ y: -5, boxShadow: '0 0 30px rgba(99,102,241,0.3)' }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="p-6">
                
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-100 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Activity className="w-4 h-4 text-green-400" />
                    <span className="text-xs text-green-400">
                      {project.status}
                    </span>
                  </div>
                </div>

                
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs bg-indigo-600/30 text-cyan-300 rounded border border-indigo-400/30"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-2 py-1 text-xs bg-white/10 text-gray-400 rounded">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>

                
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-400 to-indigo-600"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: '100%' } : {}}
                    transition={{
                      duration: 1,
                      delay: 0.5 + index * 0.1,
                    }}
                  />
                </div>

                {/* Button */}
                <button className="mt-4 w-full py-2 bg-gradient-to-r from-indigo-600/50 to-cyan-600/50 hover:from-indigo-600 hover:to-cyan-600 text-white rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                  View Architecture
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      
      <AnimatePresence>
        {selectedProject && (
          <>
            
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            />

           
            <motion.div
              className="fixed right-0 top-0 h-full w-full md:w-[600px] bg-[#111827] border-l border-white/10 z-50 overflow-y-auto"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="p-8">
                
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-100 mb-2">
                      {selectedProject.title}
                    </h2>
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-green-400">
                        {selectedProject.status}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6 text-gray-400" />
                  </button>
                </div>

                <div className="space-y-6">
                  
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-400 mb-3">
                      Overview
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {selectedProject.details}
                    </p>
                  </div>

                  
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-400 mb-3">
                      Technology Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-2 bg-indigo-600/30 text-cyan-300 rounded-lg border border-indigo-400/30 text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-400 mb-3">
                      Key Features
                    </h3>
                    <ul className="space-y-3">
                      {selectedProject.features.map((feature, index) => (
                        <motion.li
                          key={index}
                          className="flex items-start gap-3 text-gray-300"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  
                  {(selectedProject.links?.live ||
                    selectedProject.links?.github) && (
                    <div className="pt-6 border-t border-white/10">
                      <h3 className="text-lg font-semibold text-cyan-400 mb-4">
                        Project Links
                      </h3>

                      <div className="flex flex-wrap gap-3">
                        {selectedProject.links?.live && (
                          <a
                            href={selectedProject.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:opacity-90 transition"
                          >
                            Live Demo
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}

                        {selectedProject.links?.github && (
                          <a
                            href={selectedProject.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-white/10 border border-white/20 text-gray-200 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-white/20 transition"
                          >
                            GitHub
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;